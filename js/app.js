(function () {
  const { groups, items } = window.CATALOG_DATA;
  const MAX_BUDGET = (window.APP_CONFIG && window.APP_CONFIG.MAX_BUDGET) || 500;

  const state = {
    currentScreen: "page-1",
    currentGroupId: null,
    currentPageNo: 1,
    currentItemId: null,
    lastEditedItemId: null,
    draftQty: 1,
    cart: new Map(), // itemId -> qty (insertion order preserved)
    isSubmitting: false
  };

  // DOM helpers
  const $ = (id) => document.getElementById(id);
  const screens = Array.from(document.querySelectorAll(".screen"));

  function showScreen(pageId) {
    state.currentScreen = pageId;
    screens.forEach((s) => s.classList.toggle("active", s.id === pageId));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function getGroup(groupId) {
    return groups.find((g) => g.id === groupId);
  }

  function getItem(itemId) {
    return items.find((it) => it.id === itemId);
  }

  function calcCartTotals() {
    let totalAmount = 0;
    let totalQty = 0;
    state.cart.forEach((qty, itemId) => {
      const it = getItem(itemId);
      if (it && qty > 0) {
        totalAmount += it.price * qty;
        totalQty += qty;
      }
    });
    return { totalAmount, totalQty };
  }

  function resetAll() {
    state.currentGroupId = null;
    state.currentPageNo = 1;
    state.currentItemId = null;
    state.lastEditedItemId = null;
    state.draftQty = 1;
    state.cart.clear();
    $("name-input").value = "";
    clearHandwriting();
    updateSubmitVisibility();
    renderGroupMenu();
    showScreen("page-1");
  }

  // ===== 2ページ目：作業班メニュー =====
  function renderGroupMenu() {
    const container = $("group-menu");
    container.innerHTML = "";

    groups.forEach((group) => {
      // その班の中で選んでいる個数を集計
      let groupQty = 0;
      state.cart.forEach((qty, id) => {
        const it = getItem(id);
        if (it && it.groupId === group.id) groupQty += qty;
      });

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "group-card";
      btn.style.backgroundColor = group.bgColor;
      btn.style.borderColor = group.borderColor;
      btn.innerHTML = `
        <div class="group-card-thumb">
          <img src="${group.pages[0].image}" alt="${group.nameHira}" />
        </div>
        <div class="group-card-name">${group.nameHira}</div>
        ${groupQty > 0 ? `<div class="group-card-count">えらびちゅう：${groupQty}こ</div>` : ""}
      `;
      btn.addEventListener("click", () => {
        openGroupCatalog(group.id, 1);
      });
      container.appendChild(btn);
    });

    const { totalAmount, totalQty } = calcCartTotals();
    const badge = $("p2-cart-badge");
    if (totalQty > 0) {
      badge.classList.remove("hidden");
      $("p2-cart-summary").textContent = `${totalQty}こ ${totalAmount}えん`;
    } else {
      badge.classList.add("hidden");
    }
  }

  // ===== 3ページ目：カタログ画像（B案） =====
  function openGroupCatalog(groupId, pageNo) {
    state.currentGroupId = groupId;
    state.currentPageNo = pageNo || 1;
    renderCatalogPage();
    showScreen("page-3");
  }

  function renderCatalogPage() {
    const group = getGroup(state.currentGroupId);
    if (!group) return;

    $("p3-group-title").textContent = group.nameHira;

    const tabs = $("p3-page-tabs");
    tabs.innerHTML = "";
    if (group.pages.length > 1) {
      group.pages.forEach((p) => {
        const tab = document.createElement("button");
        tab.type = "button";
        tab.className = `page-tab-btn ${p.pageNo === state.currentPageNo ? "active" : ""}`;
        tab.textContent = p.labelHira;
        tab.addEventListener("click", () => {
          state.currentPageNo = p.pageNo;
          renderCatalogPage();
        });
        tabs.appendChild(tab);
      });
    }

    const pageObj = group.pages.find((p) => p.pageNo === state.currentPageNo) || group.pages[0];
    const img = $("catalog-page-img");
    img.src = pageObj.image;
    img.alt = group.nameHira;

    const hotspotLayer = $("catalog-hotspots");
    hotspotLayer.innerHTML = "";
    const pageItems = items.filter((it) => it.groupId === group.id && it.pageNo === pageObj.pageNo);
    pageItems.forEach((it) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "hotspot-btn";
      btn.style.left = `${it.hotspot.x}%`;
      btn.style.top = `${it.hotspot.y}%`;
      btn.style.width = `${it.hotspot.w}%`;
      btn.style.height = `${it.hotspot.h}%`;
      btn.setAttribute("aria-label", `${it.nameHira} ${it.price}えん`);

      const currentQty = state.cart.get(it.id) || 0;
      if (currentQty > 0) {
        const badge = document.createElement("span");
        badge.className = "hotspot-qty-badge";
        badge.textContent = `${currentQty}こ`;
        btn.appendChild(badge);
      }

      btn.addEventListener("click", () => {
        openItemDetail(it.id);
      });
      hotspotLayer.appendChild(btn);
    });
  }

  // ===== 4ページ目：個数と値段（A案） =====
  function openItemDetail(itemId) {
    const it = getItem(itemId);
    if (!it) return;
    state.currentItemId = itemId;
    state.lastEditedItemId = itemId;
    state.currentGroupId = it.groupId;
    state.currentPageNo = it.pageNo;
    state.draftQty = state.cart.get(itemId) || 1;
    renderItemDetail();
    showScreen("page-4");
  }

  function renderItemDetail() {
    const it = getItem(state.currentItemId);
    const group = getGroup(it.groupId);
    if (!it || !group) return;

    $("p4-item-img").src = it.image;
    $("p4-item-img").alt = it.nameHira;

    const chip = $("p4-group-badge");
    chip.textContent = group.nameHira;
    chip.style.backgroundColor = group.bgColor;
    chip.style.color = "#1e293b";
    chip.style.border = `2px solid ${group.borderColor}`;

    $("p4-item-name").textContent = it.nameHira;
    $("p4-item-price").textContent = `1こ ${it.price}えん`;
    $("p4-qty-num").textContent = String(state.draftQty);
    $("p4-subtotal").textContent = `${it.price * state.draftQty}えん`;

    $("btn-p4-minus").disabled = state.draftQty <= 0;
    $("btn-p4-plus").disabled = state.draftQty >= 10;

    // 他に選んでいる商品の合計も小さく見せて予測できるようにする
    let otherTotal = 0;
    state.cart.forEach((q, id) => {
      if (id !== it.id) {
        const other = getItem(id);
        if (other) otherTotal += other.price * q;
      }
    });
    const projected = otherTotal + it.price * state.draftQty;
    const statusEl = $("p4-cart-status");
    statusEl.textContent = `いま ごうけい ${projected}えん`;
    statusEl.style.color = projected > MAX_BUDGET ? "#dc2626" : "#1e293b";
    statusEl.style.borderColor = projected > MAX_BUDGET ? "#ef4444" : "#cbd5e1";
    statusEl.style.backgroundColor = projected > MAX_BUDGET ? "#fef2f2" : "#f1f5f9";
  }

  function commitDraftQty() {
    if (!state.currentItemId) return;
    if (state.draftQty > 0) {
      state.cart.set(state.currentItemId, state.draftQty);
    } else {
      state.cart.delete(state.currentItemId);
    }
  }

  // ===== 5ページ目：確認・個数増減・500円チェック =====
  function openConfirmPage() {
    renderConfirmPage();
    showScreen("page-5");
  }

  function renderConfirmPage() {
    const list = $("p5-items-list");
    list.innerHTML = "";

    const entries = [];
    state.cart.forEach((qty, itemId) => {
      if (qty > 0) {
        const it = getItem(itemId);
        if (it) entries.push({ item: it, qty });
      }
    });

    entries.forEach(({ item, qty }) => {
      const row = document.createElement("div");
      row.className = "cart-row";

      const left = document.createElement("div");
      left.className = "cart-row-left";
      left.innerHTML = `
        <img class="cart-thumb" src="${item.image}" alt="${item.nameHira}" />
        <div>
          <p class="cart-item-title">${item.nameHira}</p>
          <div class="cart-item-unit">1こ ${item.price}えん</div>
        </div>
      `;

      const right = document.createElement("div");
      right.className = "cart-row-right";

      const minusBtn = document.createElement("button");
      minusBtn.type = "button";
      minusBtn.className = "btn-qty-sm btn-qty-minus";
      minusBtn.textContent = "−";
      minusBtn.setAttribute("aria-label", `${item.nameHira} を へらす`);
      minusBtn.addEventListener("click", () => {
        state.lastEditedItemId = item.id;
        if (qty <= 1) {
          state.cart.delete(item.id);
        } else {
          state.cart.set(item.id, qty - 1);
        }
        renderConfirmPage();
      });

      const qtyText = document.createElement("span");
      qtyText.className = "cart-qty-text";
      qtyText.textContent = `${qty}こ`;

      const plusBtn = document.createElement("button");
      plusBtn.type = "button";
      plusBtn.className = "btn-qty-sm btn-qty-plus";
      plusBtn.textContent = "＋";
      plusBtn.setAttribute("aria-label", `${item.nameHira} を ふやす`);
      plusBtn.addEventListener("click", () => {
        state.lastEditedItemId = item.id;
        state.cart.set(item.id, Math.min(10, qty + 1));
        renderConfirmPage();
      });

      const sub = document.createElement("div");
      sub.className = "cart-row-sub";
      sub.textContent = `${item.price * qty}えん`;

      right.append(minusBtn, qtyText, plusBtn, sub);
      row.append(left, right);
      list.appendChild(row);
    });

    const { totalAmount, totalQty } = calcCartTotals();
    $("p5-total-amount").textContent = `${totalAmount}えん`;

    const panel = $("p5-total-panel");
    const overMsg = $("p5-over-msg");
    const emptyMsg = $("p5-empty-msg");
    const okBtn = $("btn-p5-ok");

    const isOver = totalAmount > MAX_BUDGET;
    const isEmpty = totalQty === 0;

    panel.classList.toggle("is-over", isOver);
    overMsg.classList.toggle("hidden", !isOver);
    emptyMsg.classList.toggle("hidden", !isEmpty);
    if (isOver) {
      $("p5-over-diff").textContent = String(totalAmount - MAX_BUDGET);
    }

    okBtn.disabled = isOver || isEmpty;
  }

  // ===== 6ページ目：名前入力（50音・音声・手書き）＆送信 =====
  const GOJUON_ROWS = [
    ["あ", "か", "さ", "た", "な", "は", "ま", "や", "ら", "わ"],
    ["い", "き", "し", "ち", "に", "ひ", "み", "",   "り", "を"],
    ["う", "く", "す", "つ", "ぬ", "ふ", "む", "ゆ", "る", "ん"],
    ["え", "け", "せ", "て", "ね", "へ", "め", "",   "れ", "ー"],
    ["お", "こ", "そ", "と", "の", "ほ", "も", "よ", "ろ", ""]
  ];

  const DAKUTEN_MAP = {
    "か": "が", "き": "ぎ", "く": "ぐ", "け": "げ", "こ": "ご",
    "が": "か", "ぎ": "き", "ぐ": "く", "げ": "け", "ご": "こ",
    "さ": "ざ", "し": "じ", "す": "ず", "せ": "ぜ", "そ": "ぞ",
    "ざ": "さ", "じ": "し", "ず": "す", "ぜ": "せ", "ぞ": "そ",
    "た": "だ", "ち": "ぢ", "つ": "づ", "て": "で", "と": "ど",
    "だ": "た", "ぢ": "ち", "づ": "つ", "で": "て", "ど": "と",
    "は": "ば", "ひ": "び", "ふ": "ぶ", "へ": "べ", "ほ": "ぼ",
    "ば": "は", "び": "ひ", "ぶ": "ふ", "べ": "へ", "ぼ": "ほ",
    "ぱ": "ば", "ぴ": "び", "ぷ": "ぶ", "ぺ": "べ", "ぽ": "ぼ",
    "う": "ゔ", "ゔ": "う"
  };

  const HANDAKUTEN_MAP = {
    "は": "ぱ", "ひ": "ぴ", "ふ": "ぷ", "へ": "ぺ", "ほ": "ぽ",
    "ば": "ぱ", "び": "ぴ", "ぶ": "ぷ", "べ": "ぺ", "ぼ": "ぽ",
    "ぱ": "は", "ぴ": "ひ", "ぷ": "ふ", "ぺ": "へ", "ぽ": "ほ"
  };

  const SMALL_MAP = {
    "あ": "ぁ", "ぁ": "あ",
    "い": "ぃ", "ぃ": "い",
    "う": "ぅ", "ぅ": "う",
    "え": "ぇ", "ぇ": "え",
    "お": "ぉ", "ぉ": "お",
    "つ": "っ", "っ": "つ",
    "や": "ゃ", "ゃ": "や",
    "ゆ": "ゅ", "ゅ": "ゆ",
    "よ": "ょ", "ょ": "よ",
    "わ": "ゎ", "ゎ": "わ"
  };

  function buildGojuonKeyboard() {
    const grid = $("gojuon-grid");
    grid.innerHTML = "";
    GOJUON_ROWS.forEach((row) => {
      row.forEach((ch, colIdx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `kana-btn kana-col-${colIdx}`;
        if (!ch) {
          btn.classList.add("is-empty");
          btn.disabled = true;
        } else {
          btn.textContent = ch;
          btn.addEventListener("click", () => appendNameChar(ch));
        }
        grid.appendChild(btn);
      });
    });
  }

  function appendNameChar(ch) {
    const input = $("name-input");
    input.value = input.value + ch;
    updateSubmitVisibility();
  }

  function transformLastChar(map) {
    const input = $("name-input");
    const val = input.value;
    if (!val) return;
    const last = val.slice(-1);
    if (map[last]) {
      input.value = val.slice(0, -1) + map[last];
      updateSubmitVisibility();
    }
  }

  function updateSubmitVisibility() {
    const hasName = $("name-input").value.trim().length > 0;
    $("btn-submit").classList.toggle("hidden", !hasName);
  }

  // --- 音声入力 ---
  let recognition = null;
  let isListening = false;

  function toHiragana(str) {
    return str.replace(/[\u30a1-\u30f6]/g, (ch) =>
      String.fromCharCode(ch.charCodeAt(0) - 0x60)
    );
  }

  function setupVoiceInput() {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    const btn = $("btn-voice-start");
    const status = $("voice-status");
    const label = $("voice-btn-label");

    if (!SpeechRec) {
      btn.disabled = true;
      label.textContent = "この ぶらうざ では つかえません";
      status.textContent = "50おん ぼたん や てがき を つかってね";
      return;
    }

    recognition = new SpeechRec();
    recognition.lang = "ja-JP";
    recognition.interimResults = true;
    recognition.continuous = false;

    recognition.onstart = () => {
      isListening = true;
      btn.classList.add("listening");
      label.textContent = "きいているよ… はなしてね";
      status.textContent = "なまえ を はっきり いってね";
    };

    recognition.onresult = (event) => {
      let transcript = "";
      for (let i = event.resultIndex; i < event.results.length; i++) {
        transcript += event.results[i][0].transcript;
      }
      const converted = toHiragana(transcript.trim());
      if (converted) {
        $("name-input").value = converted;
        updateSubmitVisibility();
      }
    };

    recognition.onerror = () => {
      status.textContent = "ききとれなかったよ。もういちど ためしてね";
    };

    recognition.onend = () => {
      isListening = false;
      btn.classList.remove("listening");
      label.textContent = "おして なまえ を いってね";
      if ($("name-input").value.trim()) {
        status.textContent = "なまえ が はいったよ！ ちがったら なおしてね";
      } else {
        status.textContent = "ぼたん を おして はなしてね";
      }
    };

    btn.addEventListener("click", () => {
      if (isListening) {
        recognition.stop();
      } else {
        try {
          recognition.start();
        } catch (e) {
          // 既に開始済み等のガード
        }
      }
    });
  }

  // --- 手書き入力 ---
  let hwStrokes = [];
  let hwCurrentStroke = null;
  let hwTimer = null;

  function redrawHandwriting() {
    const canvas = $("hw-canvas");
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = "#1e293b";
    ctx.lineWidth = 10;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    for (const stroke of hwStrokes) {
      if (stroke.length === 0) continue;
      ctx.beginPath();
      ctx.moveTo(stroke[0].x, stroke[0].y);
      if (stroke.length === 1) {
        ctx.lineTo(stroke[0].x + 0.5, stroke[0].y + 0.5);
      } else {
        for (let i = 1; i < stroke.length; i++) {
          ctx.lineTo(stroke[i].x, stroke[i].y);
        }
      }
      ctx.stroke();
    }
  }

  function clearHandwriting() {
    hwStrokes = [];
    hwCurrentStroke = null;
    if (hwTimer) clearTimeout(hwTimer);
    redrawHandwriting();
    $("hw-candidates").innerHTML = `<span class="hw-empty-hint">ひだり の わく に ひらがな を 1もじ かいてね</span>`;
  }

  function runHandwritingRecognition() {
    const canvas = $("hw-canvas");
    const cands = window.HiraganaHandwriting.recognize(hwStrokes, canvas.width, canvas.height);
    const box = $("hw-candidates");
    box.innerHTML = "";
    if (!cands || cands.length === 0) {
      box.innerHTML = `<span class="hw-empty-hint">ひだり の わく に ひらがな を 1もじ かいてね</span>`;
      return;
    }
    cands.forEach((ch) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "hw-cand-btn";
      b.textContent = ch;
      b.addEventListener("click", () => {
        appendNameChar(ch);
        clearHandwriting();
      });
      box.appendChild(b);
    });
  }

  function setupHandwriting() {
    const canvas = $("hw-canvas");

    function getPos(ev) {
      const rect = canvas.getBoundingClientRect();
      const scaleX = canvas.width / rect.width;
      const scaleY = canvas.height / rect.height;
      return {
        x: (ev.clientX - rect.left) * scaleX,
        y: (ev.clientY - rect.top) * scaleY
      };
    }

    canvas.addEventListener("pointerdown", (ev) => {
      ev.preventDefault();
      canvas.setPointerCapture(ev.pointerId);
      if (hwTimer) clearTimeout(hwTimer);
      hwCurrentStroke = [getPos(ev)];
      hwStrokes.push(hwCurrentStroke);
      redrawHandwriting();
    });

    canvas.addEventListener("pointermove", (ev) => {
      if (!hwCurrentStroke) return;
      ev.preventDefault();
      hwCurrentStroke.push(getPos(ev));
      redrawHandwriting();
    });

    function finishStroke() {
      if (!hwCurrentStroke) return;
      hwCurrentStroke = null;
      if (hwTimer) clearTimeout(hwTimer);
      hwTimer = setTimeout(runHandwritingRecognition, 220);
    }

    canvas.addEventListener("pointerup", finishStroke);
    canvas.addEventListener("pointercancel", finishStroke);

    $("btn-hw-undo").addEventListener("click", () => {
      hwStrokes.pop();
      redrawHandwriting();
      if (hwStrokes.length > 0) {
        runHandwritingRecognition();
      } else {
        clearHandwriting();
      }
    });

    $("btn-hw-clear").addEventListener("click", clearHandwriting);
  }

  // --- GAS送信処理 ---
  async function submitOrder() {
    if (state.isSubmitting) return;
    const studentName = $("name-input").value.trim();
    if (!studentName) return;

    const { totalAmount, totalQty } = calcCartTotals();
    if (totalQty === 0 || totalAmount > MAX_BUDGET) return;

    state.isSubmitting = true;
    const submitBtn = $("btn-submit");
    const statusEl = $("submit-status");
    submitBtn.disabled = true;
    statusEl.classList.remove("hidden");
    statusEl.textContent = "おくっているよ… ちょっと まってね";

    const itemsPayload = [];
    const summaryParts = [];
    state.cart.forEach((qty, itemId) => {
      if (qty <= 0) return;
      const it = getItem(itemId);
      const grp = getGroup(it.groupId);
      if (!it || !grp) return;
      const sub = it.price * qty;
      summaryParts.push(`【${grp.nameJa}】${it.no} ${it.nameJa} ×${qty} (${sub}円)`);
      itemsPayload.push({
        id: it.id,
        groupNameJa: grp.nameJa,
        no: it.no,
        nameJa: it.nameJa,
        price: it.price,
        qty: qty,
        subtotal: sub,
        imageBase64: (window.ITEM_THUMBNAILS && window.ITEM_THUMBNAILS[it.id]) || ""
      });
    });

    const payload = {
      submittedAt: new Date().toISOString(),
      studentName,
      totalAmount,
      totalQty,
      summaryText: summaryParts.join("\n"),
      items: itemsPayload
    };

    const gasUrl = (window.APP_CONFIG && window.APP_CONFIG.GAS_WEBAPP_URL || "").trim();
    let noticeText = "";

    try {
      if (gasUrl) {
        try {
          const res = await fetch(gasUrl, {
            method: "POST",
            headers: { "Content-Type": "text/plain;charset=utf-8" },
            body: JSON.stringify(payload)
          });
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
        } catch (corsOrNetErr) {
          // file:// 等からCORSレスポンス読み取りが拒否された場合は no-cors で送信フォールバック
          await fetch(gasUrl, {
            method: "POST",
            mode: "no-cors",
            headers: { "Content-Type": "text/plain;charset=utf-8" },
            body: JSON.stringify(payload)
          });
        }
      } else {
        // GAS未設定時はローカル保存のみ（テスト動作用）
        const saved = JSON.parse(localStorage.getItem("sagyo_kaimono_logs") || "[]");
        saved.push({ ...payload, items: itemsPayload.map(({ imageBase64, ...rest }) => rest) });
        localStorage.setItem("sagyo_kaimono_logs", JSON.stringify(saved));
        noticeText = "（※てすと もーど：すぷれっどしーと の せってい は まだ だよ）";
      }

      $("done-summary").textContent = `${studentName} さん：${totalQty}こ（ごうけい ${totalAmount}えん）`;
      const noticeEl = $("done-notice");
      if (noticeText) {
        noticeEl.textContent = noticeText;
        noticeEl.classList.remove("hidden");
      } else {
        noticeEl.classList.add("hidden");
      }

      showScreen("page-7");
    } catch (err) {
      statusEl.textContent = "おくれなかったよ。せんせい を よんでね";
    } finally {
      state.isSubmitting = false;
      submitBtn.disabled = false;
      if (state.currentScreen !== "page-6") {
        statusEl.classList.add("hidden");
      }
    }
  }

  // ===== イベント紐付け =====
  function bindEvents() {
    // 1ページ目
    $("btn-start").addEventListener("click", () => {
      renderGroupMenu();
      showScreen("page-2");
    });

    // 2ページ目
    $("btn-p2-to-cart").addEventListener("click", () => {
      openConfirmPage();
    });

    // 3ページ目
    $("btn-p3-back").addEventListener("click", () => {
      renderGroupMenu();
      showScreen("page-2");
    });

    // 4ページ目
    $("btn-p4-minus").addEventListener("click", () => {
      state.draftQty = Math.max(0, state.draftQty - 1);
      renderItemDetail();
    });
    $("btn-p4-plus").addEventListener("click", () => {
      state.draftQty = Math.min(10, state.draftQty + 1);
      renderItemDetail();
    });
    $("btn-p4-more").addEventListener("click", () => {
      commitDraftQty();
      renderCatalogPage();
      showScreen("page-3");
    });
    $("btn-p4-finish").addEventListener("click", () => {
      commitDraftQty();
      openConfirmPage();
    });

    // 5ページ目
    $("btn-p5-retry").addEventListener("click", () => {
      if (state.lastEditedItemId) {
        openItemDetail(state.lastEditedItemId);
      } else if (state.cart.size > 0) {
        const lastKey = Array.from(state.cart.keys()).pop();
        openItemDetail(lastKey);
      } else if (state.currentGroupId) {
        renderCatalogPage();
        showScreen("page-3");
      } else {
        renderGroupMenu();
        showScreen("page-2");
      }
    });
    $("btn-p5-ok").addEventListener("click", () => {
      const { totalAmount, totalQty } = calcCartTotals();
      if (totalQty === 0 || totalAmount > MAX_BUDGET) return;
      $("submit-status").classList.add("hidden");
      updateSubmitVisibility();
      showScreen("page-6");
    });

    // 6ページ目
    $("btn-p6-back").addEventListener("click", () => {
      openConfirmPage();
    });
    $("name-input").addEventListener("input", updateSubmitVisibility);
    $("btn-mod-dakuten").addEventListener("click", () => transformLastChar(DAKUTEN_MAP));
    $("btn-mod-handakuten").addEventListener("click", () => transformLastChar(HANDAKUTEN_MAP));
    $("btn-mod-small").addEventListener("click", () => transformLastChar(SMALL_MAP));
    $("btn-name-space").addEventListener("click", () => appendNameChar("　"));
    $("btn-name-backspace").addEventListener("click", () => {
      const inp = $("name-input");
      inp.value = inp.value.slice(0, -1);
      updateSubmitVisibility();
    });
    $("btn-name-clear").addEventListener("click", () => {
      $("name-input").value = "";
      updateSubmitVisibility();
    });

    document.querySelectorAll(".mode-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        const mode = tab.dataset.mode;
        document.querySelectorAll(".mode-tab").forEach((t) => t.classList.toggle("active", t === tab));
        document.querySelectorAll(".input-panel").forEach((p) => p.classList.toggle("active", p.id === `mode-${mode}`));
      });
    });

    $("btn-submit").addEventListener("click", submitOrder);

    // 7ページ目
    $("btn-restart").addEventListener("click", resetAll);
  }

  // 初期化
  buildGojuonKeyboard();
  setupVoiceInput();
  setupHandwriting();
  bindEvents();
  renderGroupMenu();
})();
