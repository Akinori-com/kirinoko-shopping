/**
 * 作業製品販売 事前学習アプリ用 Google Apps Script (GAS)
 *
 * 【機能】
 * 1. 「おかいものきろく」シートに、児童ごとの氏名・合計金額・選んだ内容・製品写真を記録します。
 * 2. 「しょうひんべつ明細」シートに、製品ごとの明細（班別集計用）と製品写真を記録します。
 */

const SUMMARY_SHEET_NAME = "おかいものきろく";
const DETAIL_SHEET_NAME = "しょうひんべつ明細";
const MAX_PHOTO_COLS = 10;

function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({ ok: true, message: "作業製品販売 事前学習アプリ GAS 稼働中" }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    const raw = (e && e.postData && e.postData.contents) ? e.postData.contents : "{}";
    const data = JSON.parse(raw);

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const summarySheet = getOrCreateSummarySheet_(ss);
    const detailSheet = getOrCreateDetailSheet_(ss);

    const timeStr = Utilities.formatDate(new Date(), "Asia/Tokyo", "yyyy/MM/dd HH:mm:ss");
    const studentName = String(data.studentName || "");
    const totalAmount = Number(data.totalAmount || 0);
    const totalQty = Number(data.totalQty || 0);
    const summaryText = String(data.summaryText || "");
    const items = Array.isArray(data.items) ? data.items : [];

    // 1. 「おかいものきろく」シートへ1行追記
    const summaryRowValues = [timeStr, studentName, totalAmount, totalQty, summaryText];
    for (let i = 0; i < MAX_PHOTO_COLS; i++) {
      summaryRowValues.push("");
    }
    summarySheet.appendRow(summaryRowValues);
    const summaryRowIdx = summarySheet.getLastRow();
    summarySheet.setRowHeight(summaryRowIdx, 96);

    // 2. 「しょうひんべつ明細」シートへ追記
    const detailRowIndices = [];
    items.forEach((item) => {
      detailSheet.appendRow([
        timeStr,
        studentName,
        String(item.groupNameJa || ""),
        String(item.no || ""),
        String(item.nameJa || ""),
        Number(item.price || 0),
        Number(item.qty || 0),
        Number(item.subtotal || 0),
        ""
      ]);
      const dRow = detailSheet.getLastRow();
      detailSheet.setRowHeight(dRow, 90);
      detailRowIndices.push({ row: dRow, item: item });
    });

    // 行高さ変更を確定させてから画像を挿入
    SpreadsheetApp.flush();

    // 写真挿入（まとめシート）
    for (let i = 0; i < Math.min(items.length, MAX_PHOTO_COLS); i++) {
      insertItemPhoto_(summarySheet, items[i], 6 + i, summaryRowIdx, 82);
    }

    // 写真挿入（明細シート）
    detailRowIndices.forEach((entry) => {
      insertItemPhoto_(detailSheet, entry.item, 9, entry.row, 76);
    });

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true, row: summaryRowIdx }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

function insertItemPhoto_(sheet, item, colIdx, rowIdx, sizePx) {
  if (!item || !item.imageBase64) return;
  try {
    const bytes = Utilities.base64Decode(item.imageBase64);
    const blob = Utilities.newBlob(bytes, "image/jpeg", (item.id || "item") + ".jpg");
    const img = sheet.insertImage(blob, colIdx, rowIdx);
    const origW = img.getWidth();
    const origH = img.getHeight();
    if (origW > 0 && origH > 0) {
      const scale = Math.min(sizePx / origW, sizePx / origH);
      img.setWidth(Math.max(1, Math.round(origW * scale)));
      img.setHeight(Math.max(1, Math.round(origH * scale)));
    } else {
      img.setWidth(sizePx);
      img.setHeight(sizePx);
    }
    img.setAnchorCellXOffset(6);
    img.setAnchorCellYOffset(6);
  } catch (e) {
    // 画像挿入に失敗してもテキスト記録は残す
    Logger.log("insertImage error: " + e);
  }
}

function getOrCreateSummarySheet_(ss) {
  let sheet = ss.getSheetByName(SUMMARY_SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SUMMARY_SHEET_NAME);
    const headers = ["送信日時", "氏名", "合計金額（円）", "購入点数", "選んだ内容（カタログ表記）"];
    for (let i = 1; i <= MAX_PHOTO_COLS; i++) {
      headers.push("製品写真" + i);
    }
    sheet.appendRow(headers);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, headers.length).setFontWeight("bold").setBackground("#dcfce7");
    sheet.setColumnWidth(1, 155);
    sheet.setColumnWidth(2, 160);
    sheet.setColumnWidth(3, 110);
    sheet.setColumnWidth(4, 90);
    sheet.setColumnWidth(5, 340);
    for (let c = 6; c <= 5 + MAX_PHOTO_COLS; c++) {
      sheet.setColumnWidth(c, 96);
    }
  }
  return sheet;
}

function getOrCreateDetailSheet_(ss) {
  let sheet = ss.getSheetByName(DETAIL_SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(DETAIL_SHEET_NAME);
    const headers = ["送信日時", "氏名", "作業班", "No.", "製品名", "単価（円）", "個数", "小計（円）", "製品写真"];
    sheet.appendRow(headers);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, headers.length).setFontWeight("bold").setBackground("#dbeafe");
    sheet.setColumnWidth(1, 155);
    sheet.setColumnWidth(2, 150);
    sheet.setColumnWidth(3, 110);
    sheet.setColumnWidth(4, 65);
    sheet.setColumnWidth(5, 220);
    sheet.setColumnWidth(6, 95);
    sheet.setColumnWidth(7, 70);
    sheet.setColumnWidth(8, 95);
    sheet.setColumnWidth(9, 92);
  }
  return sheet;
}
