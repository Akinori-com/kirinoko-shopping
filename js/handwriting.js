/**
 * 純粋JS ひらがな手書き文字認識エンジン
 * フォント描画ベースの距離場・重なりマッチングにより、書き順や画数の違いに強く、
 * 支援学校の児童の自由な筆跡でも候補を提示できる方式。
 */
(function () {
  const TARGET_CHARS = [
    "あ", "い", "う", "え", "お",
    "か", "き", "く", "け", "こ",
    "さ", "し", "す", "せ", "そ",
    "た", "ち", "つ", "て", "と",
    "な", "に", "ぬ", "ね", "の",
    "は", "ひ", "ふ", "へ", "ほ",
    "ま", "み", "む", "め", "も",
    "や", "ゆ", "よ",
    "ら", "り", "る", "れ", "ろ",
    "わ", "を", "ん", "ー"
  ];

  const SIZE = 32;
  let templates = null;

  function blurMap(grid, w, h, radius) {
    const out = new Float32Array(w * h);
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        let maxVal = 0;
        for (let dy = -radius; dy <= radius; dy++) {
          for (let dx = -radius; dx <= radius; dx++) {
            const nx = x + dx;
            const ny = y + dy;
            if (nx >= 0 && nx < w && ny >= 0 && ny < h) {
              const dist = Math.hypot(dx, dy);
              if (dist <= radius + 0.5) {
                const weight = Math.max(0, 1 - dist / (radius + 1.2));
                const v = grid[ny * w + nx] * weight;
                if (v > maxVal) maxVal = v;
              }
            }
          }
        }
        out[y * w + x] = maxVal;
      }
    }
    return out;
  }

  function rasterizeAndNormalize(drawFn, strokeCountHint) {
    const rawSize = 128;
    const rawCanvas = document.createElement("canvas");
    rawCanvas.width = rawSize;
    rawCanvas.height = rawSize;
    const rctx = rawCanvas.getContext("2d", { willReadFrequently: true });
    rctx.fillStyle = "#ffffff";
    rctx.fillRect(0, 0, rawSize, rawSize);
    drawFn(rctx, rawSize);

    const img = rctx.getImageData(0, 0, rawSize, rawSize).data;
    let minX = rawSize, minY = rawSize, maxX = -1, maxY = -1;
    for (let y = 0; y < rawSize; y++) {
      for (let x = 0; x < rawSize; x++) {
        const lum = img[(y * rawSize + x) * 4];
        if (lum < 210) {
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
        }
      }
    }
    if (maxX < minX || maxY < minY) return null;

    const bw = Math.max(1, maxX - minX + 1);
    const bh = Math.max(1, maxY - minY + 1);
    const aspect = bw / (bw + bh);

    // 32x32へ余白2pxを持たせて正規化
    const normCanvas = document.createElement("canvas");
    normCanvas.width = SIZE;
    normCanvas.height = SIZE;
    const nctx = normCanvas.getContext("2d", { willReadFrequently: true });
    nctx.fillStyle = "#ffffff";
    nctx.fillRect(0, 0, SIZE, SIZE);

    const targetBox = SIZE - 6;
    const scale = Math.min(targetBox / bw, targetBox / bh);
    const dw = bw * scale;
    const dh = bh * scale;
    const dx = (SIZE - dw) / 2;
    const dy = (SIZE - dh) / 2;
    nctx.drawImage(rawCanvas, minX, minY, bw, bh, dx, dy, dw, dh);

    const nimg = nctx.getImageData(0, 0, SIZE, SIZE).data;
    const sharp = new Float32Array(SIZE * SIZE);
    let inkSum = 0;
    for (let i = 0; i < SIZE * SIZE; i++) {
      const v = Math.max(0, (240 - nimg[i * 4]) / 240);
      sharp[i] = v > 0.15 ? 1 : 0;
      inkSum += sharp[i];
    }
    const soft = blurMap(sharp, SIZE, SIZE, 2);
    return { sharp, soft, inkSum, aspect, strokeCountHint };
  }

  function buildTemplates() {
    if (templates) return templates;
    templates = [];
    const fonts = [
      '700 84px "UD Digi Kyokasho N-B", "UD Digi Kyokasho NK-B", "Yu Mincho", "Hiragino Mincho ProN", serif',
      '600 82px "BIZ UDPGothic", "Meiryo", "Hiragino Kaku Gothic ProN", sans-serif'
    ];
    for (const ch of TARGET_CHARS) {
      for (const font of fonts) {
        const feat = rasterizeAndNormalize((ctx, s) => {
          ctx.fillStyle = "#000000";
          ctx.font = font;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(ch, s / 2, s / 2 + 4);
        }, 0);
        if (feat) {
          templates.push({ ch, feat });
        }
      }
    }
    return templates;
  }

  function recognizeFromStrokes(strokes, canvasW, canvasH) {
    if (!strokes || strokes.length === 0) return [];
    const tpls = buildTemplates();

    const userFeat = rasterizeAndNormalize((ctx, s) => {
      const sx = s / canvasW;
      const sy = s / canvasH;
      ctx.strokeStyle = "#000000";
      ctx.lineWidth = 6.5;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      for (const stroke of strokes) {
        if (stroke.length === 0) continue;
        ctx.beginPath();
        ctx.moveTo(stroke[0].x * sx, stroke[0].y * sy);
        if (stroke.length === 1) {
          ctx.lineTo(stroke[0].x * sx + 0.5, stroke[0].y * sy + 0.5);
        } else {
          for (let i = 1; i < stroke.length; i++) {
            ctx.lineTo(stroke[i].x * sx, stroke[i].y * sy);
          }
        }
        ctx.stroke();
      }
    }, strokes.length);

    if (!userFeat || userFeat.inkSum < 4) return [];

    const bestByChar = new Map();
    for (const tpl of tpls) {
      const tf = tpl.feat;
      // 双方向のソフト一致率（ユーザー線がテンプレートにどれだけ乗っているか＋テンプレート線がユーザー線にどれだけ乗っているか）
      let uOnT = 0;
      let tOnU = 0;
      for (let i = 0; i < SIZE * SIZE; i++) {
        if (userFeat.sharp[i] > 0) uOnT += tf.soft[i];
        if (tf.sharp[i] > 0) tOnU += userFeat.soft[i];
      }
      const prec = uOnT / Math.max(1, userFeat.inkSum);
      const rec = tOnU / Math.max(1, tf.inkSum);
      const f1 = (prec + rec) > 0 ? (2 * prec * rec) / (prec + rec) : 0;

      // アスペクト比の差（例：「ー」と「し」などの区別を補強）
      const aspectDiff = Math.abs(userFeat.aspect - tf.aspect);
      const score = f1 - aspectDiff * 0.28;

      const prev = bestByChar.get(tpl.ch);
      if (prev === undefined || score > prev) {
        bestByChar.set(tpl.ch, score);
      }
    }

    return Array.from(bestByChar.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map((entry) => entry[0]);
  }

  window.HiraganaHandwriting = {
    recognize: recognizeFromStrokes
  };
})();
