/**
 * MM_helper - buku catatan belajar (Google Apps Script, terikat ke Google Sheet).
 *
 * Sheet "Log"     : diisi otomatis oleh widget (pertanyaan tak terjawab, umpan balik 👍/👎).
 * Sheet "Jawaban" : diisi Kaprodi/admin. Baris berstatus "Tayang" langsung dipelajari widget
 *                   (paling lambat 6 jam, karena widget menyimpan cache).
 *
 * Pasang: buka Sheet > Ekstensi > Apps Script > tempel kode ini > jalankan setup() sekali >
 * Terapkan > Penerapan baru > Aplikasi web (Jalankan sebagai: Saya, Akses: Siapa saja).
 * Salin URL /exec, lalu taruh di atribut data-log pada tag <script> widget.
 */
var LOG_SHEET = "Log", ANS_SHEET = "Jawaban";

function setup() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var log = ss.getSheetByName(LOG_SHEET) || ss.insertSheet(LOG_SHEET);
  if (log.getLastRow() === 0) log.appendRow(["Waktu", "Jenis", "Pertanyaan", "Topik", "Bahasa", "Halaman"]);
  var ans = ss.getSheetByName(ANS_SHEET) || ss.insertSheet(ANS_SHEET);
  if (ans.getLastRow() === 0) {
    ans.appendRow(["Kata kunci (pisahkan koma)", "Jawaban", "Bahasa (id/en)", "Status (Draf/Tayang)", "Catatan"]);
    ans.appendRow(["contoh kata kunci, kata kunci lain", "Tulis jawaban resmi di sini. Tautan https://... otomatis bisa diklik.", "id", "Draf", "Ubah ke Tayang setelah dicek"]);
    ans.getRange("D2:D500").setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(["Draf", "Tayang"]).build());
  }
}

function doPost(e) {
  try {
    var d = JSON.parse(e.postData.contents || "{}");
    var clip = function (s, n) { return String(s || "").slice(0, n); };
    SpreadsheetApp.getActiveSpreadsheet().getSheetByName(LOG_SHEET).appendRow([
      new Date(), clip(d.type, 30), clip(d.q, 300), clip(d.extra, 40), clip(d.lang, 4), clip(d.page, 120)
    ]);
  } catch (err) { }
  return ContentService.createTextOutput("ok");
}

function doGet(e) {
  var out = [];
  if (e && e.parameter && e.parameter.mode === "faq") {
    var rows = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(ANS_SHEET).getDataRange().getValues().slice(1);
    rows.forEach(function (r) {
      if (String(r[3]).trim().toLowerCase() === "tayang" && r[0] && r[1]) out.push({ k: String(r[0]), a: String(r[1]), lang: String(r[2] || "id").trim().toLowerCase() });
    });
  }
  return ContentService.createTextOutput(JSON.stringify(out)).setMimeType(ContentService.MimeType.JSON);
}
