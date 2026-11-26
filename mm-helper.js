/*!
 * MM_helper — Help desk FAQ Magister Manajemen UNIKU
 * Pasang: <script src="/mm-helper/mm-helper.js" data-avatar="/mm-helper/mm-helper.jpg" defer></script>
 * Data FAQ diambil dari mm.uniku.ac.id (November 2026). Perbarui array FAQ di bawah bila ada perubahan.
 */
(function () {
  "use strict";
  var me = document.currentScript;
  var AVATAR = (me && me.getAttribute("data-avatar")) ||
    (me ? me.src.replace(/[^\/]*$/, "") + "mm-helper.jpg" : "mm-helper.jpg");
  var WA1 = "6287723555665", WA2 = "6287724383301";

  // ---------------- FAQ ----------------
  // k = kata kunci (tanpa huruf besar), a = jawaban (boleh HTML sederhana)
  var FAQ = [
    { id: "biaya", q: "Berapa biaya kuliah?", k: ["biaya", "ukt", "harga", "bayar", "spp", "mahal", "murah", "cicil", "angsur", "uang", "investasi", "tarif"],
      a: "Biaya kuliah (UKT) MM UNIKU:<ul><li><b>Jalur RPL</b>: ± Rp966 ribu/bulan (± Rp32 ribu/hari)</li><li><b>Jalur Reguler</b>: ± Rp1,15 juta/bulan (± Rp38 ribu/hari)</li></ul>UKT bisa <b>dicicil 3 kali per semester</b>: sebelum FRS, UTS, dan UAS.<br><small>Belum termasuk biaya pendaftaran, matrikulasi, dan wisuda. Rincian lengkap ada di brosur PMB.</small>" },
    { id: "rpl", q: "Apa itu jalur RPL?", k: ["rpl", "rekognisi", "pembelajaran lampau", "1 tahun", "setahun", "satu tahun", "12 bulan", "pengalaman kerja", "portofolio", "cepat"],
      a: "<b>RPL (Rekognisi Pembelajaran Lampau)</b> mengakui pengalaman kerja Anda secara akademik.<ul><li>Masa studi: <b>12 bulan (3 semester)</b></li><li>Syarat: pengalaman kerja <b>minimal 5 tahun</b> + portofolio</li><li>UKT: ± Rp966 ribu/bulan</li></ul>Cocok untuk pendidik dan profesional. Tugas akhir bisa mengangkat persoalan nyata di tempat kerja Anda." },
    { id: "reguler", q: "Apa bedanya Reguler dan RPL?", k: ["reguler", "regular", "beda", "perbedaan", "bandingkan", "jalur", "pilih jalur"],
      a: "<b>Reguler</b>: untuk lulusan S1 semua bidang, kurikulum lengkap 54 SKS, masa studi mulai 18 bulan, UKT ± Rp1,15 juta/bulan.<br><b>RPL</b>: untuk yang sudah bekerja minimal 5 tahun, masa studi 12 bulan, UKT ± Rp966 ribu/bulan.<br>Keduanya kuliah hybrid (daring & luring) dan bisa memilih konsentrasi SDM, Pemasaran, atau Keuangan." },
    { id: "syarat", q: "Apa syarat pendaftaran?", k: ["syarat", "persyaratan", "dokumen", "berkas", "ijazah", "transkrip", "foto", "s1", "lulusan", "jurusan", "bidang"],
      a: "Persyaratan pendaftaran:<ul><li>Lulus S1 dari <b>semua bidang ilmu</b></li><li>Mengisi formulir pendaftaran</li><li>Fotokopi ijazah dan transkrip nilai yang dilegalisir, 2 lembar</li><li>Pas foto 3×4 dan 4×6, masing-masing 4 lembar</li><li>Khusus RPL: portofolio pengalaman kerja</li></ul>" },
    { id: "daftar", q: "Bagaimana cara mendaftar?", k: ["daftar", "mendaftar", "pendaftaran", "registrasi", "pmb", "cara", "link", "formulir", "online"],
      a: "Pendaftaran dilakukan di <a href='https://pmb.uniku.ac.id' target='_blank' rel='noopener'>pmb.uniku.ac.id</a>.<br>Layanan pendaftaran: <b>Rabu–Ahad, 08.00–16.00 WIB</b>.<br>Untuk konsultasi jalur Reguler atau RPL, hubungi WhatsApp <a href='https://wa.me/" + WA1 + "' target='_blank' rel='noopener'>0877 2355 5665</a> atau <a href='https://wa.me/" + WA2 + "' target='_blank' rel='noopener'>0877 2438 3301</a>." },
    { id: "jadwalpmb", q: "Kapan jadwal pendaftaran?", k: ["kapan", "gelombang", "jadwal pendaftaran", "jadwal pmb", "dibuka", "ditutup", "batas", "deadline", "seleksi", "pengumuman", "tes"],
      a: "Jadwal PMB:<ul><li><b>Gelombang 1</b>: daftar 11 Nov 2026 – 26 Feb 2027, seleksi 27 Feb, pengumuman 2 Mar, registrasi 3 Mar – 9 Apr 2027</li><li><b>Gelombang 2</b>: daftar 1 Mar – 11 Jun 2027, seleksi 12 Jun, pengumuman 15 Jun, registrasi 16 Jun – 31 Jul 2027</li><li><b>Gelombang 3</b>: daftar 13 Jun – 3 Sep 2027, seleksi & pengumuman 4 Sep, registrasi 6 – 10 Sep 2027</li></ul><small>Info PMB: 0812-2888-085</small>" },
    { id: "jadwalkuliah", q: "Kapan jadwal kuliahnya?", k: ["jadwal kuliah", "hari kuliah", "kuliah hari", "hari apa", "jam berapa", "jadwal", "kuliahnya", "jam kuliah", "akhir pekan", "weekend", "sabtu", "minggu", "jumat", "kerja sambil", "sambil kerja", "bekerja", "hybrid", "daring", "online kuliah", "luring"],
      a: "Kuliah <b>hybrid di akhir pekan</b>, jadi bisa sambil bekerja:<ul><li>Jumat 14.00–18.30 WIB</li><li>Sabtu & Minggu 08.00–15.30 WIB</li></ul>Presensi, bimbingan, FRS, dan materi kuliah juga bisa diakses daring." },
    { id: "akreditasi", q: "Apa akreditasinya?", k: ["akreditasi", "terakreditasi", "lamemba", "ban-pt", "banpt", "peringkat", "sinta", "unggul", "baik sekali"],
      a: "Prodi MM UNIKU terakreditasi <b>Baik Sekali</b> oleh <b>LAMEMBA</b> (No. 2706/DE/A.5/AR.10/VIII/2025), berlaku sampai Agustus 2030.<br>MM juga berada di <b>peringkat 2 SINTA Score</b> prodi di UNIKU." },
    { id: "konsentrasi", q: "Ada konsentrasi apa saja?", k: ["konsentrasi", "peminatan", "minat", "sdm", "pemasaran", "marketing", "keuangan", "finance", "human"],
      a: "Ada 3 konsentrasi:<ul><li><b>Manajemen SDM</b>: Manajemen Kinerja, Strategi Perencanaan SDM, Manajemen SDM Kontemporer</li><li><b>Manajemen Pemasaran</b>: Strategi Pemasaran Global, Perilaku Konsumen dan Riset Pasar, Manajemen Pemasaran Kontemporer</li><li><b>Manajemen Keuangan</b>: Manajemen Keuangan Internasional, Manajemen Risiko Keuangan, Manajemen Keuangan Kontemporer</li></ul>" },
    { id: "kurikulum", q: "Bagaimana kurikulumnya?", k: ["kurikulum", "mata kuliah", "matkul", "sks", "obe", "materi", "pelajaran"],
      a: "Kurikulum <b>OBE 2024</b>, total <b>54 SKS</b>. Mata kuliah inti:<ul><li>Manajemen Pemasaran Era Digital</li><li>Manajemen Keuangan dan Investasi</li><li>Manajemen Operasi dan Teknologi</li><li>Manajemen Human Capital</li><li>Kewirausahaan dan Inovasi</li><li>Manajemen Strategi dan Kebijakan Bisnis</li><li>Perilaku dan Budaya Organisasi</li><li>Menulis dan Publikasi Karya Ilmiah</li></ul>Pilihan: Kepemimpinan dalam Bisnis, Komunikasi Bisnis, Manajemen Perubahan, Lingkungan Bisnis. Ditambah Metodologi Penelitian, seminar, dan Tugas Akhir (8 SKS)." },
    { id: "tugasakhir", q: "Apakah wajib tesis?", k: ["tesis", "tugas akhir", "skripsi", "lulus", "publikasi", "jurnal", "prototipe", "karya", "proyek", "prestasi", "non tesis", "non-tesis"],
      a: "Tidak harus tesis. Ada <b>5 pilihan tugas akhir</b> (Peraturan Rektor No. 1482.1/UNIKU-KNG/PP/2026):<ol><li>Tesis + artikel ke jurnal minimal SINTA 4 / Scopus</li><li>Publikasi ilmiah di jurnal minimal SINTA 2 atau internasional bereputasi (penulis pertama)</li><li>Karya / prototipe</li><li>Proyek pemberdayaan masyarakat</li><li>Prestasi: juara 1–3 lomba akademik nasional/internasional</li></ol>Syarat: minimal 30 SKS dan IPK minimal 3,00. Jalur non-tesis juga perlu nilai Metodologi Penelitian minimal B, minimal semester 2, dan persetujuan Komisi Tugas Akhir." },
    { id: "lama", q: "Berapa lama kuliahnya?", k: ["lama", "berapa lama", "masa studi", "durasi", "semester", "bulan", "tahun"],
      a: "Masa studi:<ul><li><b>RPL</b>: 12 bulan (3 semester)</li><li><b>Reguler</b>: mulai 18 bulan</li></ul>" },
    { id: "gelar", q: "Gelar apa yang didapat?", k: ["gelar", "m.m", "mm itu", "titel", "lulusan menjadi", "profil lulusan", "prospek", "karier", "karir"],
      a: "Lulusan bergelar <b>M.M. (Magister Manajemen)</b>, disiapkan untuk empat peran: Manajer Profesional, Wirausaha Profesional, Konsultan Bisnis, dan Data Analyst." },
    { id: "alumni", q: "Bagaimana data alumninya?", k: ["alumni", "lulusan", "ipk", "wisuda", "kerja di mana"],
      a: "<b>115 lulusan</b> (2020–2026) dengan IPK rata-rata <b>3,69</b>, dan 83% berpredikat Sangat Memuaskan atau Pujian.<br>4 dari 10 alumni adalah pimpinan instansi atau pemilik usaha. Bidang kerja: manajer profesional 57%, pendidik 22%, wirausaha 21%." },
    { id: "global", q: "Ada kegiatan internasional?", k: ["internasional", "luar negeri", "thailand", "timor", "global", "share learning", "mou", "kerja sama", "kerjasama"],
      a: "Ada. Setiap mahasiswa mengikuti <b>Share Learning</b>. Pada 28–30 Sep 2026, 24 mahasiswa dan 6 dosen belajar di Shinawatra University dan TGBC, Thailand.<br>MM juga punya mahasiswa internasional dari Timor Leste (sejak 2025), serta kerja sama dengan BKPSDM dan Disdikbud Kuningan." },
    { id: "fasilitas", q: "Apa saja fasilitasnya?", k: ["fasilitas", "ruang", "perpustakaan", "internet", "wifi", "aplikasi", "presensi", "bimbingan", "frs", "krs", "portal"],
      a: "Fasilitas:<ul><li>Ruang kuliah nyaman ber-AC, LCD dan proyektor</li><li>Perpustakaan (buku referensi, jurnal, majalah ilmiah)</li><li>Akses internet</li><li>Sistem pembelajaran terintegrasi: presensi daring, bimbingan via aplikasi, FRS/KRS online, materi dan RPS daring</li></ul>" },
    { id: "kontak", q: "Kontak dan alamat", k: ["kontak", "hubungi", "telepon", "telpon", "nomor", "wa", "whatsapp", "email", "alamat", "lokasi", "kampus", "dimana", "di mana", "instagram", "ig", "sosmed"],
      a: "Magister Manajemen, Sekolah Pascasarjana UNIKU<br>📍 Kampus 1, Jl. Cut Nyak Dhien No. 36A Cijoho, Kuningan<br>☎️ (0232) 8700 702<br>✉️ <a href='mailto:mm@uniku.ac.id'>mm@uniku.ac.id</a><br>💬 WA <a href='https://wa.me/" + WA1 + "' target='_blank' rel='noopener'>0877 2355 5665</a> · <a href='https://wa.me/" + WA2 + "' target='_blank' rel='noopener'>0877 2438 3301</a><br>📷 Instagram & TikTok: pascasarjana_uniku" }
  ];
  FAQ.push({ id: "berita", q: "Berita terbaru", k: ["berita", "kabar", "info terbaru", "terbaru", "news", "kegiatan terbaru"],
    a: "Berita terbaru ada di <a href='https://mm.uniku.ac.id/berita/' target='_blank' rel='noopener'>mm.uniku.ac.id/berita</a>." });

  // ---------------- SINKRON OTOMATIS DARI WEBSITE ----------------
  // Widget membaca halaman mm.uniku.ac.id dan memperbarui jawaban FAQ.
  // Jika struktur halaman berubah dan data tidak terbaca, jawaban bawaan di atas tetap dipakai.
  var SRC = (me && me.getAttribute("data-source")) || location.origin;
  var PAGES = { home: "/", program: "/program/", penerimaan: "/penerimaan/" };
  var CACHE_KEY = "mmh-sync-v1", CACHE_MS = 6 * 3600 * 1000;
  var WA_LIST = [WA1, WA2];

  function esc(s) { return String(s).replace(/[<>&"']/g, function (c) { return { "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function setA(id, html) { FAQ.forEach(function (f) { if (f.id === id) f.a = html; }); }
  function lines(t, from, to) {
    var i = t.indexOf(from); if (i < 0) return [];
    var j = to ? t.indexOf(to, i + from.length) : -1;
    return t.slice(i + from.length, j < 0 ? undefined : j).split("\n").map(function (s) { return s.trim(); }).filter(Boolean);
  }
  function ul(arr) { return "<ul>" + arr.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>"; }
  function waLink(n) { var d = n.replace(/\D/g, "").replace(/^0/, "62"); return "<a href='https://wa.me/" + d + "' target='_blank' rel='noopener'>" + esc(n) + "</a>"; }

  // Ubah HTML jadi teks per baris (pakai layout browser agar baris terpisah rapi)
  function pageText(html) {
    var doc = new DOMParser().parseFromString(html, "text/html");
    doc.querySelectorAll("script,style,noscript,img,iframe,video,svg,picture,source,link").forEach(function (e) { e.remove(); });
    var box = document.createElement("div");
    box.setAttribute("aria-hidden", "true");
    box.style.cssText = "position:absolute;left:-99999px;top:0;width:1200px;opacity:0;pointer-events:none";
    box.innerHTML = doc.body.innerHTML;
    document.body.appendChild(box);
    var t = box.innerText; box.remove();
    return t.replace(/ /g, " ").replace(/[ \t]+/g, " ").replace(/\n\s*\n+/g, "\n");
  }

  // Ambil data penting dari teks halaman. Tiap bagian berdiri sendiri: gagal satu, lainnya tetap jalan.
  function extract(T) {
    var d = {}, flat = function (s) { return (s || "").replace(/\s+/g, " "); };
    var H = flat(T.home), P = flat(T.penerimaan), G = flat(T.program), m;
    function tryit(fn) { try { fn(); } catch (e) { } }

    tryit(function () {
      m = P.match(/Biaya kuliah per bulan\s*RPL\s*Rp\s?([\d.,]+\s?(?:ribu|juta))\s*Reguler\s*Rp\s?([\d.,]+\s?(?:ribu|juta))/i);
      if (m) d.biaya = { rpl: m[1], reg: m[2] };
      m = P.match(/Dapat dicicil[^.]*\./i);
      if (m && d.biaya) d.biaya.cicil = m[0];
      m = P.match(/Dihitung dari UKT[^]*?brosur PMB\./i) || P.match(/Belum termasuk[^.]*\./i);
      if (m && d.biaya) d.biaya.note = m[0];
      var day = P.match(/±\s*Rp\s?(\d+)\s?(?:rb|ribu)\s*\/?\s*(?:per\s*)?hari/gi);
      if (day && day.length >= 2 && d.biaya) { d.biaya.dRpl = day[0].match(/\d+/)[0]; d.biaya.dReg = day[1].match(/\d+/)[0]; }
    });
    tryit(function () {
      var rpl = P.match(/Masa studi:?\s*(\d+ bulan(?: \(\d+ semester\))?)/i);
      var reg = P.match(/Masa studi:?\s*(mulai \d+ bulan)/i);
      var syr = P.match(/Syarat:?\s*(pengalaman kerja minimal .+?)\s*UKT/i);
      d.studi = { rpl: rpl && rpl[1], reg: reg && reg[1], syaratRpl: syr && syr[1].trim() };
    });
    tryit(function () {
      var g = [], re = /Gelombang\s*(\d+)\s*Pendaftaran\s*(.+?)\s*Seleksi\s*(.+?)\s*Pengumuman\s*(.+?)\s*Registrasi\s*(.+?)(?=\s*Gelombang\s*\d|\s*Sumber|$)/gi;
      while ((m = re.exec(P))) g.push({ n: m[1], daftar: m[2], seleksi: m[3], umum: m[4], reg: m[5] });
      if (g.length) d.pmb = g;
      m = P.match(/Info:?\s*([\d\-]{9,})/); if (m) d.pmbInfo = m[1];
    });
    tryit(function () {
      var s = lines(T.penerimaan, "Persyaratan pendaftaran", "Fasilitas pendidikan"); if (s.length) d.syarat = s;
      var f = lines(T.penerimaan, "Fasilitas pendidikan", "Jadwal Pendaftaran"); if (f.length) d.fasilitas = f;
    });
    tryit(function () {
      var j = H.match(/Jumat\s*[\d.]+\s*[–-]\s*[\d.]+\s*WIB/i), s = H.match(/Sabtu\s*&\s*Minggu\s*[\d.]+\s*[–-]\s*[\d.]+\s*WIB/i);
      if (j || s) d.kuliah = [j && j[0], s && s[0]].filter(Boolean);
      m = H.match(/Layanan pendaftaran:?\s*([^0-9]*\d{2}\.\d{2}\s*[–-]\s*\d{2}\.\d{2}\s*WIB)/i); if (m) d.layanan = m[1];
    });
    tryit(function () {
      var a = H.match(/Terakreditasi\s+(.+?)\s*·\s*(LAM\w+|BAN-PT)/i), n = H.match(/Akreditasi\s+(?:LAM\w+|BAN-PT)\s+No\.?\s*([^\s,]+),?\s*berlaku s\.?d\.?\s*([A-Za-z]+ \d{4})/i), r = H.match(/Peringkat\s*(\d+)\s*SINTA Score/i);
      if (a) d.akr = { nilai: a[1], lembaga: a[2], no: n && n[1], s_d: n && n[2], sinta: r && r[1] };
    });
    tryit(function () {
      var tel = H.match(/\(0\d{3}\)\s*[\d ]{6,}\d/), mail = H.match(/[\w.\-]+@uniku\.ac\.id/), wa = [], re = /WhatsApp\s*(0[\d ]{9,}\d)/g, seen = {};
      while ((m = re.exec(H))) if (!seen[m[1]]) { seen[m[1]] = 1; wa.push(m[1]); }
      var addr = H.match(/(Kampus[^,]*,\s*Jl\.[^]*?Kuningan)/);
      var ig = H.match(/Instagram:?\s*([\w.]+)/i);
      d.kontak = { tel: tel && tel[0].trim(), mail: mail ? mail[0] : "mm@uniku.ac.id", wa: wa, addr: addr && addr[1], ig: ig && ig[1] };
    });
    tryit(function () {
      var inti = lines(T.program, "Mata kuliah inti", "Tiga konsentrasi"); if (inti.length) d.inti = inti;
      var kon = lines(T.program, "Tiga konsentrasi", "Mata kuliah pilihan"); if (kon.length) d.konsentrasi = kon;
      var pil = lines(T.program, "Mata kuliah pilihan", "Riset"); if (pil.length) d.pilihan = pil;
      m = G.match(/(\d+)\s*SKS dengan/); if (m) d.sks = m[1];
      m = G.match(/Kurikulum (OBE \d{4})/); if (m) d.kur = m[1];
    });
    tryit(function () {
      var news = [], re = /(\d{1,2} \w{3} \d{4})\s*·\s*([^\n]+)\n([^\n]+)/g, t = lines(T.home, "Berita terbaru", "Siap melanjutkan").join("\n");
      while ((m = re.exec(t)) && news.length < 3) news.push({ tgl: m[1], judul: m[3] });
      if (news.length) d.berita = news;
    });
    return d;
  }

  function apply(d) {
    if (!d) return;
    var b = d.biaya;
    if (b) setA("biaya", "Biaya kuliah (UKT) MM UNIKU:<ul><li><b>Jalur RPL</b>: ± Rp" + esc(b.rpl) + "/bulan" + (b.dRpl ? " (± Rp" + esc(b.dRpl) + " ribu/hari)" : "") + "</li><li><b>Jalur Reguler</b>: ± Rp" + esc(b.reg) + "/bulan" + (b.dReg ? " (± Rp" + esc(b.dReg) + " ribu/hari)" : "") + "</li></ul>" + (b.cicil ? esc(b.cicil) + "<br>" : "") + (b.note ? "<small>" + esc(b.note) + "</small>" : ""));
    var s = d.studi;
    if (s && (s.rpl || s.reg)) {
      setA("lama", "Masa studi:<ul>" + (s.rpl ? "<li><b>RPL</b>: " + esc(s.rpl) + "</li>" : "") + (s.reg ? "<li><b>Reguler</b>: " + esc(s.reg) + "</li>" : "") + "</ul>");
      if (b) setA("reguler", "<b>Reguler</b>: untuk lulusan S1 semua bidang, masa studi " + esc(s.reg || "-") + ", UKT ± Rp" + esc(b.reg) + "/bulan.<br><b>RPL</b>: " + esc(s.syaratRpl || "untuk profesional berpengalaman") + ", masa studi " + esc(s.rpl || "-") + ", UKT ± Rp" + esc(b.rpl) + "/bulan.<br>Keduanya kuliah hybrid (daring & luring).");
      if (b) setA("rpl", "<b>RPL (Rekognisi Pembelajaran Lampau)</b> mengakui pengalaman kerja Anda secara akademik.<ul><li>Masa studi: <b>" + esc(s.rpl || "-") + "</b></li>" + (s.syaratRpl ? "<li>Syarat: " + esc(s.syaratRpl) + "</li>" : "") + "<li>UKT: ± Rp" + esc(b.rpl) + "/bulan</li></ul>");
    }
    if (d.pmb) setA("jadwalpmb", "Jadwal PMB:<ul>" + d.pmb.map(function (g) { return "<li><b>Gelombang " + esc(g.n) + "</b>: daftar " + esc(g.daftar) + ", seleksi " + esc(g.seleksi) + ", pengumuman " + esc(g.umum) + ", registrasi " + esc(g.reg) + "</li>"; }).join("") + "</ul>" + (d.pmbInfo ? "<small>Info PMB: " + esc(d.pmbInfo) + "</small>" : ""));
    if (d.syarat) setA("syarat", "Persyaratan pendaftaran:" + ul(d.syarat));
    if (d.fasilitas) setA("fasilitas", "Fasilitas:" + ul(d.fasilitas) + "Ditambah sistem pembelajaran terintegrasi: presensi daring, bimbingan via aplikasi, FRS/KRS online, serta materi dan RPS daring.");
    if (d.kuliah) setA("jadwalkuliah", "Kuliah <b>hybrid di akhir pekan</b>, jadi bisa sambil bekerja:" + ul(d.kuliah));
    var a = d.akr;
    if (a) setA("akreditasi", "Prodi MM UNIKU terakreditasi <b>" + esc(a.nilai) + "</b> oleh <b>" + esc(a.lembaga) + "</b>" + (a.no ? " (No. " + esc(a.no) + ")" : "") + (a.s_d ? ", berlaku sampai " + esc(a.s_d) : "") + "." + (a.sinta ? "<br>MM berada di <b>peringkat " + esc(a.sinta) + " SINTA Score</b> prodi di UNIKU." : ""));
    var k = d.kontak;
    if (k && (k.tel || k.wa.length)) {
      if (k.wa.length) WA_LIST = k.wa.map(function (n) { return n.replace(/\D/g, "").replace(/^0/, "62"); });
      setA("kontak", "Magister Manajemen, Sekolah Pascasarjana UNIKU<br>" + (k.addr ? "📍 " + esc(k.addr) + "<br>" : "") + (k.tel ? "☎️ " + esc(k.tel) + "<br>" : "") + (k.mail ? "✉️ <a href='mailto:" + esc(k.mail) + "'>" + esc(k.mail) + "</a><br>" : "") + (k.wa.length ? "💬 WA " + k.wa.map(waLink).join(" · ") + "<br>" : "") + (k.ig ? "📷 Instagram: " + esc(k.ig) : ""));
      setA("daftar", "Pendaftaran dilakukan di <a href='https://pmb.uniku.ac.id' target='_blank' rel='noopener'>pmb.uniku.ac.id</a>." + (d.layanan ? "<br>Layanan pendaftaran: <b>" + esc(d.layanan) + "</b>." : "") + (k.wa.length ? "<br>Konsultasi jalur Reguler atau RPL lewat WhatsApp " + k.wa.map(waLink).join(" atau ") + "." : ""));
    }
    if (d.konsentrasi) {
      var items = [], kk = d.konsentrasi;
      for (var i = 0; i < kk.length; i++) { if (kk[i + 1] && kk[i + 1].indexOf("·") > -1) { items.push("<b>" + esc(kk[i]) + "</b>: " + esc(kk[i + 1].replace(/\s*·\s*/g, ", "))); i++; } else items.push(esc(kk[i])); }
      setA("konsentrasi", "Konsentrasi yang tersedia:<ul><li>" + items.join("</li><li>") + "</li></ul>");
    }
    if (d.inti) setA("kurikulum", "Kurikulum <b>" + esc(d.kur || "") + "</b>" + (d.sks ? ", total <b>" + esc(d.sks) + " SKS</b>" : "") + ". Mata kuliah inti:" + ul(d.inti) + (d.pilihan ? "Mata kuliah pilihan: " + esc(d.pilihan.join(", ")) + "." : ""));
    if (d.berita) setA("berita", "Berita terbaru dari MM UNIKU:<ul>" + d.berita.map(function (n) { return "<li><b>" + esc(n.tgl) + "</b>: " + esc(n.judul) + "</li>"; }).join("") + "</ul>Selengkapnya di <a href='https://mm.uniku.ac.id/berita/' target='_blank' rel='noopener'>mm.uniku.ac.id/berita</a>.");
  }

  function sync() {
    var cached = null;
    try { cached = JSON.parse(localStorage.getItem(CACHE_KEY) || "null"); } catch (e) { }
    if (cached && cached.d) apply(cached.d);
    if (cached && Date.now() - cached.t < CACHE_MS) return Promise.resolve(cached.d);
    var keys = Object.keys(PAGES), T = {};
    return Promise.all(keys.map(function (k) {
      return fetch(SRC + PAGES[k], { credentials: "omit" }).then(function (r) { if (!r.ok) throw 0; return r.text(); })
        .then(function (h) { T[k] = pageText(h); }).catch(function () { T[k] = ""; });
    })).then(function () {
      var d = extract(T);
      if (Object.keys(d).length) {
        apply(d);
        try { localStorage.setItem(CACHE_KEY, JSON.stringify({ t: Date.now(), d: d })); } catch (e) { }
      }
      return d;
    });
  }
  window.MMHelper = { sync: function () { try { localStorage.removeItem(CACHE_KEY); } catch (e) { } return sync(); }, extract: extract, apply: apply, pageText: pageText, faq: FAQ };

  var CHIPS = ["biaya", "rpl", "syarat", "jadwalkuliah", "jadwalpmb", "tugasakhir"];
  var GREETS = ["halo", "hai", "hi", "hello", "assalamualaikum", "pagi", "siang", "sore", "malam", "permisi"];
  var THANKS = ["terima kasih", "makasih", "thanks", "trims", "thx", "nuhun"];

  function norm(s) { return " " + s.toLowerCase().replace(/[^a-z0-9.\- ]+/g, " ").replace(/\s+/g, " ").trim() + " "; }
  function has(t, w) { return t.indexOf(" " + w + " ") > -1 || t.indexOf(" " + w + "nya ") > -1; }
  function answer(text) {
    var t = norm(text);
    var best = null, bestScore = 0;
    FAQ.forEach(function (f) {
      var s = 0;
      f.k.forEach(function (w) { if (has(t, w)) s += w.split(" ").length * 2 + (w.length > 5 ? 1 : 0); });
      if (s > bestScore) { bestScore = s; best = f; }
    });
    if (best) return { html: best.a };
    if (THANKS.some(function (w) { return has(t, w); })) return { html: "Sama-sama! Semoga sukses melanjutkan studi magister. Ada lagi yang ingin ditanyakan? 😊" };
    if (GREETS.some(function (w) { return has(t, w); })) return { html: "Halo! Saya <b>MM_helper</b>. Silakan tanya seputar Prodi Magister Manajemen UNIKU, misalnya biaya, jalur RPL, atau jadwal kuliah.", chips: true };
    return { html: "Maaf, saya belum punya jawaban untuk itu. Coba pilih topik di bawah, atau tanyakan langsung ke tim PMB lewat WhatsApp <a href='https://wa.me/" + WA1 + "' target='_blank' rel='noopener'>0877 2355 5665</a>.", chips: true };
  }

  // ---------------- UI ----------------
  var css = "\
#mmh,#mmh *{box-sizing:border-box;font-family:'Segoe UI',Roboto,Helvetica,Arial,sans-serif}\
#mmh{--c:#0b4f8a;--c2:#0e6bb8;--bg:#fff;--fg:#1d2733;--mut:#eef3f8;position:fixed;right:20px;bottom:20px;z-index:2147483000;color:var(--fg);line-height:normal;text-align:left}\
.mmh-face{position:relative;overflow:hidden;border-radius:50%;background:#f4f4f4}\
.mmh-face img{width:100%;height:100%;max-width:none;object-fit:cover;display:block;margin:0;transform-origin:50% 90%;animation:mmhBreath 4.5s ease-in-out infinite}\
.mmh-lid{position:absolute;top:43.6%;width:11%;height:5.2%;border-radius:50%;background:radial-gradient(ellipse at 50% 30%,#eab196,#d99a7e);transform:scaleY(0);transform-origin:50% 0;animation:mmhBlink 5.2s infinite;filter:blur(.4px)}\
.mmh-lid.l{left:31.5%}.mmh-lid.r{left:54.4%}\
.mmh-mouth{position:absolute;left:44.2%;top:70.6%;width:11.6%;height:3.6%;border-radius:0 0 50% 50%/0 0 100% 100%;background:#5a2a24;opacity:0;transform:scaleY(.2);transform-origin:50% 0}\
.mmh-talk .mmh-mouth{opacity:.85;animation:mmhTalk .26s ease-in-out infinite alternate}\
.mmh-talk img{animation:mmhNod 1s ease-in-out infinite}\
@keyframes mmhBreath{0%,100%{transform:scale(1) rotate(0)}50%{transform:scale(1.018) rotate(.4deg)}}\
@keyframes mmhNod{0%,100%{transform:scale(1.01) rotate(-.6deg)}50%{transform:scale(1.02) rotate(.8deg) translateY(-1px)}}\
@keyframes mmhBlink{0%,92%,100%{transform:scaleY(0)}95%{transform:scaleY(1)}}\
@keyframes mmhTalk{from{transform:scaleY(.15)}to{transform:scaleY(1)}}\
.mmh-launch{display:flex;align-items:center;gap:10px;border:0;background:none;cursor:pointer;padding:0;margin:0;box-shadow:none}\
.mmh-launch .mmh-face{width:76px;height:76px;border:3px solid #fff;box-shadow:0 6px 20px rgba(0,0,0,.25);animation:mmhFloat 3.2s ease-in-out infinite}\
.mmh-launch .mmh-dot{position:absolute;right:4px;bottom:4px;width:15px;height:15px;border-radius:50%;background:#22c55e;border:2px solid #fff}\
.mmh-bubble{background:#fff;color:var(--fg);padding:9px 13px;border-radius:14px 14px 4px 14px;font-size:14px;box-shadow:0 4px 16px rgba(0,0,0,.18);max-width:200px;animation:mmhPop .5s ease-out both}\
@keyframes mmhFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}\
@keyframes mmhPop{from{opacity:0;transform:translateY(8px) scale(.9)}to{opacity:1;transform:none}}\
.mmh-panel{position:absolute;right:0;bottom:0;width:370px;max-width:calc(100vw - 32px);height:560px;max-height:calc(100vh - 40px);background:var(--bg);border-radius:18px;box-shadow:0 12px 40px rgba(0,0,0,.28);display:none;flex-direction:column;overflow:hidden;animation:mmhPop .3s ease-out}\
#mmh.open .mmh-panel{display:flex}#mmh.open .mmh-launch{display:none}\
.mmh-head{background:linear-gradient(135deg,var(--c),var(--c2));color:#fff;padding:14px;display:flex;align-items:center;gap:12px}\
.mmh-head .mmh-face{width:58px;height:58px;border:2px solid rgba(255,255,255,.8);flex:none}\
.mmh-head b{display:block;font-size:16px;color:#fff}.mmh-head small{opacity:.85;font-size:12px;color:#fff}\
.mmh-x{margin-left:auto;background:rgba(255,255,255,.18);border:0;color:#fff;width:32px;height:32px;padding:0;border-radius:50%;font-size:18px;cursor:pointer}\
.mmh-log{flex:1;overflow-y:auto;padding:14px;background:#f7f9fc;display:flex;flex-direction:column;gap:10px}\
.mmh-m{max-width:86%;padding:9px 12px;border-radius:14px;font-size:14px;line-height:1.45;animation:mmhPop .25s ease-out}\
.mmh-m ul,.mmh-m ol{margin:6px 0;padding-left:18px}.mmh-m li{margin:2px 0}.mmh-m a{color:var(--c2)}\
.mmh-bot{background:#fff;border:1px solid #e3e9f0;border-bottom-left-radius:4px;align-self:flex-start;color:var(--fg)}\
.mmh-me{background:var(--c);color:#fff;align-self:flex-end;border-bottom-right-radius:4px}\
.mmh-typing span{display:inline-block;width:7px;height:7px;margin:0 2px;border-radius:50%;background:#9aa8b8;animation:mmhDot 1s infinite}\
.mmh-typing span:nth-child(2){animation-delay:.15s}.mmh-typing span:nth-child(3){animation-delay:.3s}\
@keyframes mmhDot{0%,60%,100%{transform:none;opacity:.5}30%{transform:translateY(-4px);opacity:1}}\
.mmh-chips{display:flex;flex-wrap:wrap;gap:6px}\
.mmh-chip{border:1px solid var(--c2);color:var(--c2);background:#fff;border-radius:999px;padding:5px 11px;font-size:13px;cursor:pointer;margin:0;line-height:1.3}\
.mmh-chip:hover{background:var(--c2);color:#fff}\
.mmh-form{display:flex;gap:8px;padding:10px;border-top:1px solid #e3e9f0;background:#fff;margin:0}\
.mmh-form input{flex:1;border:1px solid #cfd8e3;border-radius:999px;padding:10px 14px;font-size:14px;outline:none;color:var(--fg);background:#fff;margin:0;height:auto}\
.mmh-form input:focus{border-color:var(--c2)}\
.mmh-form button{background:var(--c);color:#fff;border:0;border-radius:50%;width:42px;height:42px;padding:0;cursor:pointer;font-size:17px;flex:none}\
@media (max-width:480px){#mmh{right:12px;bottom:12px}#mmh.open{right:0;bottom:0;left:0;top:0}.mmh-panel{width:100%;max-width:100%;height:100%;max-height:100%;border-radius:0}.mmh-bubble{display:none}}\
@media (prefers-reduced-motion:reduce){#mmh *{animation:none!important}}";

  function face() {
    return "<div class='mmh-face'><img src='" + AVATAR + "' alt='MM_helper'><i class='mmh-lid l'></i><i class='mmh-lid r'></i><i class='mmh-mouth'></i></div>";
  }

  function init() {
    if (document.getElementById("mmh")) return;
    var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
    var root = document.createElement("div"); root.id = "mmh";
    root.innerHTML =
      "<button type='button' class='mmh-launch' aria-label='Buka MM_helper'><span class='mmh-bubble'>Ada yang bisa saya bantu? 👋</span><span style='position:relative'>" + face() + "<i class='mmh-dot'></i></span></button>" +
      "<div class='mmh-panel' role='dialog' aria-label='MM_helper'>" +
      "<div class='mmh-head'>" + face() + "<div><b>MM_helper</b><small>Help desk Magister Manajemen UNIKU</small></div><button type='button' class='mmh-x' aria-label='Tutup'>×</button></div>" +
      "<div class='mmh-log' aria-live='polite'></div>" +
      "<form class='mmh-form'><input placeholder='Tulis pertanyaan Anda…' aria-label='Pertanyaan'><button aria-label='Kirim'>➤</button></form></div>";
    document.body.appendChild(root);
    try { sync(); } catch (e) { }

    var log = root.querySelector(".mmh-log"), input = root.querySelector("input"),
        heads = root.querySelectorAll(".mmh-face"), started = false, busy = false;

    function talk(on) { heads.forEach(function (h) { h.classList.toggle("mmh-talk", on); }); }
    function add(html, who) {
      var d = document.createElement("div"); d.className = "mmh-m mmh-" + who; d.innerHTML = html;
      log.appendChild(d); log.scrollTop = log.scrollHeight; return d;
    }
    function chips() {
      var c = document.createElement("div"); c.className = "mmh-chips";
      CHIPS.forEach(function (id) {
        var f = FAQ.filter(function (x) { return x.id === id; })[0];
        var b = document.createElement("button"); b.type = "button"; b.className = "mmh-chip"; b.textContent = f.q;
        b.onclick = function () { ask(f.q); };
        c.appendChild(b);
      });
      log.appendChild(c); log.scrollTop = log.scrollHeight;
    }
    function bot(res) {
      busy = true;
      var t = add("<span class='mmh-typing'><span></span><span></span><span></span></span>", "bot");
      talk(true);
      setTimeout(function () {
        t.innerHTML = res.html; log.scrollTop = log.scrollHeight;
        if (res.chips) chips();
        busy = false;
        clearTimeout(bot.t);
        bot.t = setTimeout(function () { talk(false); }, Math.min(2600, 600 + res.html.length * 4));
      }, 700);
    }
    function ask(q) {
      if (!q.trim()) return;
      if (busy) { setTimeout(function () { ask(q); }, 400); return; }
      add(q.replace(/[<>&]/g, function (c) { return { "<": "&lt;", ">": "&gt;", "&": "&amp;" }[c]; }), "me");
      bot(answer(q));
    }
    root.querySelector(".mmh-launch").onclick = function () {
      root.classList.add("open"); input.focus();
      if (!started) { started = true; bot({ html: "Halo, saya <b>MM_helper</b> 👋<br>Asisten virtual Prodi Magister Manajemen Universitas Kuningan. Silakan tanya apa saja seputar pendaftaran, biaya, kurikulum, atau jadwal kuliah.", chips: true }); }
    };
    root.querySelector(".mmh-x").onclick = function () { root.classList.remove("open"); };
    root.querySelector("form").onsubmit = function (e) { e.preventDefault(); ask(input.value); input.value = ""; };
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
