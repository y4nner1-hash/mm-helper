/**
 * Evaluasi Diri RPL (Form 03.2) - Magister Manajemen UNIKU
 * Google Apps Script, tanpa biaya. Berdiri sendiri (bukan terikat ke Sheet).
 *
 * Yang terjadi tiap pendaftar:
 *  - satu subfolder di FOLDER_ID: "2026-12-08 Nama Pendaftar"
 *  - bukti / berkas yang diunggah masuk ke subfolder itu
 *  - Sheet "RPL - Evaluasi Diri (Form 03.2)" di FOLDER_ID: tab Pendaftar (1 baris/pendaftar)
 *    dan tab Evaluasi (1 baris/capaian)
 *  - PDF Form 03.2 terisi (kolom asesor V/A/T/M kosong) di subfolder
 *  - email ke prodi (NOTIFY_EMAIL) dan salinan ke pendaftar
 *
 * Pasang (akun Google prodi):
 *  1. script.google.com > Proyek baru. Tempel isi file ini ke Code.gs.
 *  2. File > + > HTML, beri nama "Index", tempel isi Index.html.
 *  3. Jalankan fungsi setup() sekali, lalu izinkan aksesnya.
 *  4. Terapkan > Penerapan baru > Aplikasi web. Jalankan sebagai: Saya. Akses: Siapa saja.
 *  5. Salin URL yang berakhiran /exec dan kirim ke Claude/admin web.
 */
var FOLDER_ID = "1HlcXVXMYucwGWPL3RAPA6-jhOAHnuuxj"; // folder Drive prodi
var NOTIFY_EMAIL = "";      // kosong = email akun pemilik skrip
var SHEET_NAME = "RPL - Evaluasi Diri (Form 03.2)";
var MAX_MB = 10;
var FORM_WORD_URL = "https://mm.uniku.ac.id/wp-content/uploads/2026/12/Form-03.2-Evaluasi-Diri-RPL-MM-UNIKU.docx"; // tautan unduh Form 03.2 (Word) di mm.uniku.ac.id, diisi admin web
var OK_EXT = /\.(pdf|jpe?g|png|docx?)$/i;

function setup() {
  var ss = getSheet_();
  Logger.log("Siap. Sheet: " + ss.getUrl());
}

function doGet(e) {
  var t = HtmlService.createTemplateFromFile("Index");
  t.mode = (e && e.parameter && e.parameter.mode === "unggah") ? "unggah" : "isi";
  t.url = ScriptApp.getService().getUrl();
  t.formWord = FORM_WORD_URL;
  t.maxMb = MAX_MB;
  return t.evaluate()
    .setTitle("Evaluasi Diri RPL - Magister Manajemen UNIKU")
    .addMetaTag("viewport", "width=device-width, initial-scale=1")
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

/* ---------- dipanggil dari halaman ---------- */

/** Membuat subfolder pendaftar. Mengembalikan {id, token}. */
function mulai(identitas) {
  var nama = bersih_(identitas && identitas.nama, 80);
  if (!nama) throw new Error("Nama wajib diisi.");
  var root = DriveApp.getFolderById(FOLDER_ID);
  var tgl = Utilities.formatDate(new Date(), "Asia/Jakarta", "yyyy-MM-dd");
  var f = root.createFolder(tgl + " " + nama + " (draf)");
  var token = Utilities.getUuid();
  f.setDescription("token:" + token);
  return { id: f.getId(), token: token };
}

/** Mengunggah satu file (base64) ke subfolder pendaftar. */
function unggah(folderId, token, namaFile, mime, base64) {
  var f = folderPendaftar_(folderId, token);
  namaFile = bersih_(namaFile, 120) || "berkas";
  if (!OK_EXT.test(namaFile)) throw new Error("Jenis file tidak didukung: " + namaFile);
  var bytes = Utilities.base64Decode(base64);
  if (bytes.length > MAX_MB * 1024 * 1024) throw new Error("File melebihi " + MAX_MB + " MB: " + namaFile);
  var file = f.createFile(Utilities.newBlob(bytes, mime || "application/octet-stream", namaFile));
  return { id: file.getId(), nama: file.getName(), url: file.getUrl() };
}

/** Menyimpan hasil akhir. data = {identitas, mk:[{kode,nama,capaian:[{teks,nilai,bukti:[nama file]}]}], bukti:[{nama,jenis,url}], jalur} */
function kirim(folderId, token, data) {
  var f = folderPendaftar_(folderId, token);
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var id = data.identitas || {};
    var ss = getSheet_();
    var noReg = "RPL-" + Utilities.formatDate(new Date(), "Asia/Jakarta", "yyMMdd-HHmmss");
    var jalur = data.jalur === "unggah" ? "Unggah Word" : "Isi online";
    var mk = data.mk || [];
    var nCap = 0; mk.forEach(function (m) { nCap += (m.capaian || []).length; });
    var nama = bersih_(id.nama, 80);
    f.setName(f.getName().replace(" (draf)", "") + " - " + noReg);

    var pdfUrl = "";
    if (data.jalur !== "unggah") {
      var pdf = HtmlService.createHtmlOutput(htmlPdf_(noReg, id, mk, data.bukti || [])).getBlob()
        .getAs("application/pdf").setName("Form 03.2 Evaluasi Diri - " + nama + ".pdf");
      pdfUrl = f.createFile(pdf).getUrl();
    }
    ss.getSheetByName("Pendaftar").appendRow([new Date(), noReg, jalur, nama, bersih_(id.ttl, 80),
      bersih_(id.hp, 30), bersih_(id.email, 80), bersih_(id.alamat, 200),
      mk.map(function (m) { return m.kode + " " + m.nama; }).join("\n"), mk.length, nCap,
      f.getUrl(), pdfUrl, "Belum dinilai"]);
    var ev = ss.getSheetByName("Evaluasi"), rows = [];
    var label = ["Sangat baik", "Baik", "Tidak pernah"];
    mk.forEach(function (m) {
      (m.capaian || []).forEach(function (c, i) {
        rows.push([noReg, nama, m.kode, m.nama, i + 1, bersih_(c.teks, 500), label[c.nilai] || "",
          (c.bukti || []).join("; "), "", "", "", "", ""]);
      });
    });
    if (rows.length) ev.getRange(ev.getLastRow() + 1, 1, rows.length, rows[0].length).setValues(rows);

    var to = NOTIFY_EMAIL || Session.getEffectiveUser().getEmail();
    var isi = "Pendaftar RPL baru (" + jalur + ")\n\nNo.: " + noReg + "\nNama: " + nama +
      "\nHP: " + bersih_(id.hp, 30) + "\nEmail: " + bersih_(id.email, 80) +
      "\nMK diajukan: " + mk.length + " (" + nCap + " capaian)\n\nFolder berkas: " + f.getUrl() +
      (pdfUrl ? "\nForm 03.2 (PDF): " + pdfUrl : "") + "\nRekap: " + ss.getUrl();
    try { MailApp.sendEmail(to, "[RPL MM] " + nama + " - " + noReg, isi); } catch (e1) { }
    if (/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(id.email || "")) {
      try {
        MailApp.sendEmail(id.email, "Evaluasi Diri RPL diterima - " + noReg,
          "Yth. " + nama + ",\n\nEvaluasi diri RPL Anda untuk Magister Manajemen Universitas Kuningan sudah kami terima " +
          "dengan nomor " + noReg + ". Tim asesor akan memverifikasi bukti yang Anda sampaikan.\n\n" +
          "Mohon tidak membalas email otomatis ini. Informasi: https://mm.uniku.ac.id/penerimaan/\n\nMagister Manajemen UNIKU");
      } catch (e2) { }
    }
    f.setDescription("dikirim " + noReg);
    return { noReg: noReg };
  } finally { lock.releaseLock(); }
}

/* ---------- pembantu ---------- */

function folderPendaftar_(folderId, token) {
  var f = DriveApp.getFolderById(String(folderId));
  var ok = false, p = f.getParents();
  while (p.hasNext()) if (p.next().getId() === FOLDER_ID) ok = true;
  if (!ok || f.getDescription() !== "token:" + token) throw new Error("Sesi unggah tidak valid. Muat ulang halaman.");
  return f;
}

function getSheet_() {
  var root = DriveApp.getFolderById(FOLDER_ID);
  var it = root.getFilesByName(SHEET_NAME), ss;
  if (it.hasNext()) ss = SpreadsheetApp.open(it.next());
  else {
    ss = SpreadsheetApp.create(SHEET_NAME);
    DriveApp.getFileById(ss.getId()).moveTo(root);
    var p = ss.getSheets()[0].setName("Pendaftar");
    p.appendRow(["Waktu", "No. RPL", "Jalur", "Nama", "Tempat/Tgl lahir", "HP", "Email", "Alamat",
      "MK diajukan", "Jumlah MK", "Jumlah capaian", "Folder berkas", "PDF Form 03.2", "Status"]);
    p.setFrozenRows(1);
    var e = ss.insertSheet("Evaluasi");
    e.appendRow(["No. RPL", "Nama", "Kode MK", "Mata kuliah", "No.", "Capaian pembelajaran", "Klaim pendaftar",
      "Bukti", "V (asesor)", "A (asesor)", "T (asesor)", "M (asesor)", "Catatan asesor"]);
    e.setFrozenRows(1);
  }
  return ss;
}

function bersih_(s, n) { return String(s == null ? "" : s).replace(/[\u0000-\u001f]/g, " ").trim().slice(0, n); }
function esc_(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

function htmlPdf_(noReg, id, mk, bukti) {
  var css = "body{font-family:Arial,sans-serif;font-size:10pt;color:#000}h1{font-size:14pt;text-align:center;margin:0}" +
    "h2{font-size:11pt;margin:14px 0 4px}table{border-collapse:collapse;width:100%}td,th{border:1px solid #444;padding:4px;vertical-align:top}" +
    "th{background:#eee;font-size:9pt}.c{text-align:center}.id td{border:0;padding:2px 4px}";
  var h = "<html><head><style>" + css + "</style></head><body><p style='text-align:right;font-size:9pt'>Form 03.2 · " + esc_(noReg) +
    "</p><h1>FORMULIR EVALUASI DIRI</h1><p class='c'>Rekognisi Pembelajaran Lampau (RPL)</p><table class='id'>" +
    [["Nama Perguruan Tinggi", "Universitas Kuningan"], ["Program Studi", "Magister Manajemen"], ["Nama Calon", id.nama],
     ["Tempat/Tanggal Lahir", id.ttl], ["Alamat", id.alamat], ["Nomor telpon/HP", id.hp], ["Alamat Email", id.email]]
      .map(function (r) { return "<tr><td style='width:35%'>" + r[0] + "</td><td>: " + esc_(r[1]) + "</td></tr>"; }).join("") + "</table>";
  var L = ["Sangat baik", "Baik", "Tidak pernah"];
  mk.forEach(function (m) {
    h += "<h2>Mata Kuliah: " + esc_(m.kode) + " " + esc_(m.nama) + "</h2><table><tr><th rowspan=2>Capaian Pembelajaran Mata Kuliah</th>" +
      "<th colspan=3>Profisiensi*</th><th colspan=4>Hasil evaluasi Asesor</th><th rowspan=2>Bukti yang disampaikan*</th></tr>" +
      "<tr><th>Sangat baik</th><th>Baik</th><th>Tidak pernah</th><th>V</th><th>A</th><th>T</th><th>M</th></tr>";
    (m.capaian || []).forEach(function (c) {
      h += "<tr><td>" + esc_(c.teks) + "</td>" + [0, 1, 2].map(function (x) { return "<td class='c'>" + (c.nilai === x ? "&#10003;" : "") + "</td>"; }).join("") +
        "<td></td><td></td><td></td><td></td><td>" + esc_((c.bukti || []).join("; ")) + "</td></tr>";
    });
    h += "</table><p>Catatan dari asesor: ...........................................................................................</p>";
  });
  if (bukti.length) {
    h += "<h2>Daftar bukti</h2><table><tr><th>No.</th><th>Nama file</th><th>Jenis dokumen</th></tr>" +
      bukti.map(function (b, i) { return "<tr><td class='c'>" + (i + 1) + "</td><td>" + esc_(b.nama) + "</td><td>" + esc_(b.jenis) + "</td></tr>"; }).join("") + "</table>";
  }
  h += "<p style='margin-top:16px'>Keterangan: tanda * diisi oleh calon peserta RPL. Calon telah menyatakan penilaian ini jujur dan bukti asli miliknya (dikirim secara daring " +
    Utilities.formatDate(new Date(), "Asia/Jakarta", "d MMMM yyyy HH:mm") + " WIB).</p></body></html>";
  return h;
}

/** Uji coba backend (boleh dihapus). Membuat 1 kiriman contoh bernama "UJI COBA - hapus". */
function ujiCoba() {
  var s = mulai({ nama: "UJI COBA - hapus" });
  var f = unggah(s.id, s.token, "contoh-bukti.pdf", "application/pdf", Utilities.base64Encode(Utilities.newBlob("<p>Bukti contoh</p>", "text/html").getAs("application/pdf").getBytes()));
  var r = kirim(s.id, s.token, { jalur: "isi", identitas: { nama: "UJI COBA - hapus", hp: "-", email: "" },
    bukti: [{ nama: f.nama, jenis: "Dokumen lain yang relevan", url: f.url }],
    mk: [{ kode: "MANJBW240117", nama: "Manajemen Pemasaran Digital", capaian: [
      { teks: "Capaian contoh 1", nilai: 0, bukti: [f.nama + " (Dokumen lain yang relevan)"] },
      { teks: "Capaian contoh 2", nilai: 2, bukti: [] }] }] });
  Logger.log("OK " + r.noReg);
}
