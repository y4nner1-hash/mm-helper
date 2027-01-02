/*!
 * Kang Emem — Help desk FAQ Magister Manajemen UNIKU (Bahasa Indonesia & English)
 * Bahasa mengikuti halaman: /en/... = English, selain itu Bahasa Indonesia.
 * Jawaban diperbarui otomatis dari halaman website (Beranda, Program, Penerimaan, Alumni) sesuai bahasanya.
 * Data hasil sinkron tersedia di window.MMHelper.data dan event "mmh:data" (dipakai mm-journey.js).
 */
(function () {
  "use strict";
  var me = document.currentScript;
  var DIR = me ? me.src.replace(/[?#].*$/, "").replace(/[^\/]*$/, "") : "";
  var AVATAR = DIR + "mm-helper-avatar-maskot.jpg";
  var EN = /^\/en(\/|$)/.test(location.pathname) || (me && me.getAttribute("data-lang") === "en");
  var LANG = EN ? "en" : "id";
  var WA1 = "6287723555665", WA2 = "6287724383301";
  function wa(n, label) { return "<a href='https://wa.me/" + n + "' target='_blank' rel='noopener'>" + label + "</a>"; }

  // ---------------- TEKS ANTARMUKA ----------------
  var UI = {
    id: {
      bubble: "Ada yang bisa saya bantu? 👋", sub: "Help desk Magister Manajemen UNIKU", ph: "Tulis pertanyaan Anda…",
      open: "Buka Kang Emem", close: "Tutup", send: "Kirim", q: "Pertanyaan",
      hello: "Halo 👋 Pilih topik di bawah, atau ketik pertanyaan apa saja tentang MM UNIKU.",
      greet: "Halo! Saya <b>Kang Emem</b>. Silakan tanya seputar Prodi Magister Manajemen UNIKU, misalnya biaya, jalur RPL, atau jadwal kuliah.",
      thanks: "Sama-sama! Semoga sukses melanjutkan studi magister. Ada lagi yang ingin ditanyakan? 😊",
      unknown: "Maaf, saya belum menemukan jawabannya di website. Coba pilih topik di bawah, atau tanyakan langsung ke tim PMB lewat WhatsApp " + wa(WA1, "0877 2355 5665") + "."
    },
    en: {
      bubble: "Need any help? 👋", sub: "Master of Management UNIKU help desk", ph: "Type your question…",
      open: "Open Kang Emem", close: "Close", send: "Send", q: "Question",
      hello: "Hi 👋 Pick a topic below, or type any question about MM UNIKU.",
      greet: "Hi! I'm <b>Kang Emem</b>. Ask me about the UNIKU Master of Management program, such as tuition, the RPL pathway, or class schedules.",
      thanks: "You're welcome! Good luck with your master's studies. Anything else I can help with? 😊",
      unknown: "Sorry, I couldn't find that on our website. Pick a topic below, or contact the admissions team on WhatsApp " + wa(WA1, "+62 877 2355 5665") + "."
    }
  }[LANG];

  // ---------------- FAQ BAWAAN (dipakai bila sinkron gagal) ----------------
  // q = label tombol, k = kata kunci, a = jawaban
  var BASE_FAQ = [
    { id: "biayatotal",
      q: { id: "Berapa total biaya per semester?", en: "What is the total cost per semester?" },
      k: { id: ["total", "semesteran", "keseluruhan", "seluruhnya", "lulus"],
           en: ["total", "overall", "altogether", "graduate"] },
      a: { id: "Total biaya kuliah (UKT) <b>per semester</b>:<ul><li><b>Jalur RPL</b>: <b>Rp5.800.000</b> per semester, 3 semester (12 bulan)</li><li><b>Jalur Reguler</b>: rincian per semester silakan konfirmasi ke tim PMB</li></ul><b>Rincian jalur RPL sampai selesai:</b><ul><li>Pendaftaran: Rp500.000</li><li>Matrikulasi, registrasi, kemahasiswaan, dan TOEFL: Rp1.500.000</li><li>UKT: Rp5.800.000 × 3 semester = Rp17.400.000</li><li>Wisuda, ijazah, dan sumbangan perpustakaan: Rp2.150.000</li><li><b>Total: Rp21.550.000</b></li></ul><b>Jalur Reguler (18 bulan)</b>: total <b>Rp32.150.000</b> menurut brosur PMB.<br>UKT bisa <b>dicicil 3 kali per semester</b>: sebelum FRS, UTS, dan UAS.<br><small>Untuk kepastian terbaru, silakan konfirmasi ke tim PMB.</small>",
           en: "Total tuition (UKT) <b>per semester</b>:<ul><li><b>RPL pathway</b>: <b>IDR 5,800,000</b> per semester, 3 semesters (12 months)</li><li><b>Regular pathway</b>: please confirm the per-semester breakdown with the admissions team</li></ul><b>RPL cost until completion:</b><ul><li>Registration: IDR 500,000</li><li>Matriculation, enrolment, student activities and TOEFL: IDR 1,500,000</li><li>Tuition: IDR 5,800,000 × 3 semesters = IDR 17,400,000</li><li>Graduation, diploma and library contribution: IDR 2,150,000</li><li><b>Total: IDR 21,550,000</b></li></ul><b>Regular pathway (18 months)</b>: total <b>IDR 32,150,000</b> per the admission brochure.<br>Payable in <b>3 installments per semester</b>: before course registration, midterms, and finals.<br><small>Please confirm the latest figures with the admissions team.</small>" } },
    { id: "biaya",
      q: { id: "Berapa biaya kuliah?", en: "How much is the tuition?" },
      k: { id: ["biaya", "ukt", "harga", "bayar", "spp", "mahal", "murah", "cicil", "angsur", "uang", "investasi", "tarif"],
           en: ["tuition", "fee", "fees", "cost", "price", "pay", "payment", "installment", "installments", "expensive", "cheap", "money", "how much"] },
      a: { id: "Biaya kuliah (UKT) MM UNIKU:<ul><li><b>Jalur RPL</b>: ± Rp966 ribu/bulan (± Rp32 ribu/hari)</li><li><b>Jalur Reguler</b>: ± Rp1,15 juta/bulan (± Rp38 ribu/hari)</li></ul>UKT RPL per semester ± <b>Rp5,8 juta</b>. Total biaya studi sampai lulus (brosur PMB): RPL <b>Rp21.550.000</b>, Reguler <b>Rp32.150.000</b>.<br>UKT bisa <b>dicicil 3 kali per semester</b>: sebelum FRS, UTS, dan UAS.<br><small>Belum termasuk biaya pendaftaran, matrikulasi, dan wisuda. Rincian lengkap ada di brosur PMB.</small>",
           en: "Tuition at MM UNIKU:<ul><li><b>RPL pathway</b>: ± IDR 966k/month (± IDR 32k/day)</li><li><b>Regular pathway</b>: ± IDR 1.15 million/month (± IDR 38k/day)</li></ul>RPL tuition per semester ± <b>IDR 5.8 million</b>. Total study cost until graduation (brochure): RPL <b>IDR 21,550,000</b>, Regular <b>IDR 32,150,000</b>.<br>Payable in <b>3 installments per semester</b>: before course registration, midterms, and finals.<br><small>Excludes registration, matriculation, and graduation fees. Full details are in the admission brochure.</small>" } },
    { id: "rpl",
      q: { id: "Apa itu jalur RPL?", en: "What is the RPL pathway?" },
      k: { id: ["rpl", "rekognisi", "pembelajaran lampau", "1 tahun", "setahun", "satu tahun", "12 bulan", "pengalaman kerja", "portofolio", "cepat"],
           en: ["rpl", "recognition", "prior learning", "1 year", "one year", "12 months", "work experience", "portfolio", "fast", "quick"] },
      a: { id: "<b>RPL (Rekognisi Pembelajaran Lampau)</b> mengakui pengalaman kerja Anda secara akademik.<ul><li>Masa studi: <b>12 bulan (3 semester)</b></li><li>Syarat: ijazah S1, lulus S1 minimal 2 tahun, pengalaman kerja <b>minimal 5 tahun</b></li><li>UKT: ± Rp966 ribu/bulan</li></ul>",
           en: "<b>RPL (Recognition of Prior Learning)</b> academically recognizes your work experience.<ul><li>Study period: <b>12 months (3 semesters)</b></li><li>Requirements: bachelor's degree, at least 2 years since graduation, <b>at least 5 years</b> of work experience</li><li>Tuition: ± IDR 966k/month</li></ul>" } },
    { id: "reguler",
      q: { id: "Apa bedanya Reguler dan RPL?", en: "Regular vs RPL?" },
      k: { id: ["reguler", "regular", "beda", "perbedaan", "bandingkan", "jalur", "pilih jalur"],
           en: ["regular", "difference", "different", "compare", "versus", "vs", "pathway", "pathways", "which pathway"] },
      a: { id: "<b>Reguler</b>: untuk lulusan S1 semua bidang, masa studi mulai 18 bulan, UKT ± Rp1,15 juta/bulan.<br><b>RPL</b>: untuk yang sudah bekerja minimal 5 tahun, masa studi 12 bulan, UKT ± Rp966 ribu/bulan.<br>Keduanya kuliah hybrid (daring & luring).",
           en: "<b>Regular</b>: for bachelor's graduates from any field, from 18 months, tuition ± IDR 1.15 million/month.<br><b>RPL</b>: for those with at least 5 years of work experience, 12 months, tuition ± IDR 966k/month.<br>Both use hybrid classes (online & on campus)." } },
    { id: "syarat",
      q: { id: "Apa syarat pendaftaran?", en: "What are the requirements?" },
      k: { id: ["syarat", "persyaratan", "dokumen", "berkas", "ijazah", "transkrip", "foto", "s1", "lulusan", "jurusan", "bidang"],
           en: ["requirement", "requirements", "document", "documents", "diploma", "transcript", "photo", "bachelor", "degree", "eligible", "eligibility", "need"] },
      a: { id: "Persyaratan pendaftaran:<ul><li>Lulus S1 dari semua bidang ilmu</li><li>Mengisi formulir pendaftaran</li><li>Fotokopi ijazah dan transkrip nilai yang dilegalisir, 2 lembar</li><li>Pas foto berwarna 3×4 dan 4×6, masing-masing 2 lembar</li><li>Pendaftar RPL: portofolio pengalaman kerja</li></ul>",
           en: "Admission requirements:<ul><li>Bachelor's degree in any field</li><li>Complete the application form</li><li>Legalized copies of diploma and transcript, 2 copies each</li><li>Colour photos 3×4 and 4×6, 2 of each</li><li>RPL applicants: work experience portfolio</li></ul>" } },
    { id: "daftar",
      q: { id: "Bagaimana cara mendaftar?", en: "How do I apply?" },
      k: { id: ["daftar", "mendaftar", "pendaftaran", "registrasi", "pmb", "cara", "link", "formulir", "online"],
           en: ["apply", "application", "register", "registration", "enroll", "enrol", "admission", "admissions", "sign up", "link", "form", "how to"] },
      a: { id: "Pendaftaran dilakukan di <a href='https://pmb.uniku.ac.id' target='_blank' rel='noopener'>pmb.uniku.ac.id</a>.<br>Langkah lengkap (daftar, berkas, Evaluasi Diri RPL) ada di <a href='/penerimaan/#daftar'>Daftar dalam 3 langkah</a>.<br>Layanan pendaftaran: <b>Rabu–Ahad, 08.00–16.00 WIB</b>.<br>Konsultasi lewat WhatsApp " + wa(WA1, "0877 2355 5665") + " atau " + wa(WA2, "0877 2438 3301") + ".",
           en: "Apply online at <a href='https://pmb.uniku.ac.id' target='_blank' rel='noopener'>pmb.uniku.ac.id</a>.<br>All steps (register, documents, RPL Self-Evaluation) are in <a href='/en/admission/#daftar'>Apply in 3 steps</a>.<br>Admissions service: <b>Wednesday–Sunday, 08.00–16.00 WIB (UTC+7)</b>.<br>Talk to us on WhatsApp " + wa(WA1, "+62 877 2355 5665") + " or " + wa(WA2, "+62 877 2438 3301") + "." } },
    { id: "jadwalpmb",
      q: { id: "Kapan jadwal pendaftaran?", en: "When is the admission schedule?" },
      k: { id: ["kapan", "gelombang", "jadwal pendaftaran", "jadwal pmb", "dibuka", "ditutup", "batas", "deadline", "seleksi", "pengumuman", "tes"],
           en: ["when", "wave", "waves", "admission schedule", "deadline", "open", "opens", "close", "closes", "selection", "announcement", "intake", "test", "dates"] },
      a: { id: "Jadwal PMB:<ul><li><b>Gelombang 1</b>: daftar 11 Nov 2026 – 26 Feb 2027</li><li><b>Gelombang 2</b>: daftar 1 Maret – 11 Juni 2027</li><li><b>Gelombang 3</b>: daftar 13 Juni – 3 September 2027</li></ul>",
           en: "Admission schedule:<ul><li><b>Wave 1</b>: registration 11 Nov 2026 – 26 Feb 2027</li><li><b>Wave 2</b>: registration 1 March – 11 June 2027</li><li><b>Wave 3</b>: registration 13 June – 3 September 2027</li></ul>" } },
    { id: "jadwalkuliah",
      q: { id: "Kapan jadwal kuliahnya?", en: "When are the classes?" },
      k: { id: ["jadwal kuliah", "hari kuliah", "kuliah hari", "hari apa", "jam berapa", "jadwal", "kuliahnya", "jam kuliah", "akhir pekan", "weekend", "sabtu", "minggu", "jumat", "kerja sambil", "sambil kerja", "bekerja", "hybrid", "daring", "online kuliah", "luring"],
           en: ["class", "classes", "class schedule", "schedule", "lecture", "lectures", "weekend", "weekends", "friday", "saturday", "sunday", "working", "while working", "hybrid", "online", "on campus", "time", "what time", "days"] },
      a: { id: "Kuliah <b>hybrid di akhir pekan</b>, jadi bisa sambil bekerja:<ul><li>Sabtu/Minggu sesuai jadwal per mata kuliah</li><li>Mata kuliah 2 SKS: 08.00–14.00 WIB</li><li>Mata kuliah 3 SKS: 08.00–16.00 WIB</li></ul>Jadwal lengkap dibagikan di awal semester.",
           en: "<b>Weekend hybrid classes</b>, so you can keep working:<ul><li>Saturday/Sunday, following each course schedule</li><li>2-credit courses: 08.00–14.00 WIB</li><li>3-credit courses: 08.00–16.00 WIB</li></ul>The full schedule is shared at the start of each semester." } },
    { id: "akreditasi",
      q: { id: "Apa akreditasinya?", en: "Is it accredited?" },
      k: { id: ["akreditasi", "terakreditasi", "lamemba", "ban-pt", "banpt", "peringkat", "sinta", "unggul", "baik sekali"],
           en: ["accreditation", "accredited", "lamemba", "ban-pt", "ranking", "ranked", "rank", "sinta", "quality", "excellent"] },
      a: { id: "Prodi MM UNIKU terakreditasi <b>Baik Sekali</b> oleh <b>LAMEMBA</b> (No. 2706/DE/A.5/AR.10/VIII/2025), berlaku sampai Agustus 2030.<br>Kampus Universitas Kuningan terakreditasi <b>Baik Sekali</b> oleh <b>BAN-PT</b>, berlaku sampai 3 Mei 2028.<br><a href='/berita/?baca=344' target='_blank' rel='noopener'>Lihat sertifikat LAMEMBA</a>",
           en: "MM UNIKU is accredited <b>Excellent (Baik Sekali)</b> by <b>LAMEMBA</b> (No. 2706/DE/A.5/AR.10/VIII/2025), valid until August 2030.<br>Universitas Kuningan as an institution is accredited <b>Excellent (Baik Sekali)</b> by <b>BAN-PT</b>, valid until 3 May 2028.<br><a href='/berita/?baca=344' target='_blank' rel='noopener'>See the LAMEMBA certificate</a>" } },
    { id: "konsentrasi",
      q: { id: "Ada konsentrasi apa saja?", en: "What concentrations are offered?" },
      k: { id: ["konsentrasi", "peminatan", "minat", "sdm", "pemasaran", "marketing", "keuangan", "finance", "human"],
           en: ["concentration", "concentrations", "major", "majors", "specialization", "specialisation", "hr", "human resource", "marketing", "finance", "track"] },
      a: { id: "Ada 3 konsentrasi: <b>Manajemen SDM</b>, <b>Manajemen Pemasaran</b>, dan <b>Manajemen Keuangan</b>.",
           en: "There are 3 concentrations: <b>Human Resource Management</b>, <b>Marketing Management</b>, and <b>Financial Management</b>." } },
    { id: "kurikulum",
      q: { id: "Bagaimana kurikulumnya?", en: "What is the curriculum?" },
      k: { id: ["kurikulum", "mata kuliah", "matkul", "sks", "obe", "materi", "pelajaran"],
           en: ["curriculum", "course", "courses", "subject", "subjects", "credits", "credit", "obe", "module", "modules", "syllabus"] },
      a: { id: "Kurikulum <b>OBE 2024</b>, total <b>54 SKS</b>, dengan mata kuliah inti, konsentrasi, pilihan, serta riset dan tugas akhir.",
           en: "The <b>OBE 2024</b> curriculum has <b>54 credits</b>: core courses, a concentration, electives, plus research and a final project." } },
    { id: "tugasakhir",
      q: { id: "Apakah wajib tesis?", en: "Is a thesis required?" },
      k: { id: ["tesis", "tugas akhir", "skripsi", "lulus", "publikasi", "jurnal", "prototipe", "karya", "proyek", "prestasi", "non tesis", "non-tesis"],
           en: ["thesis", "final project", "dissertation", "graduate", "publication", "journal", "prototype", "creative work", "project", "achievement", "non-thesis", "without a thesis"] },
      a: { id: "Tidak harus tesis. Ada <b>5 pilihan tugas akhir</b>: tesis, publikasi ilmiah, karya/prototipe, proyek pemberdayaan, atau prestasi.",
           en: "No, a thesis isn't required. There are <b>5 final project options</b>: thesis, scientific publication, creative work/prototype, empowerment project, or achievement." } },
    { id: "lama",
      q: { id: "Berapa lama kuliahnya?", en: "How long does it take?" },
      k: { id: ["lama", "berapa lama", "masa studi", "durasi", "semester", "bulan", "tahun"],
           en: ["how long", "long", "duration", "study period", "semester", "semesters", "months", "years", "length"] },
      a: { id: "Masa studi:<ul><li><b>RPL</b>: 12 bulan (3 semester)</li><li><b>Reguler</b>: mulai 18 bulan</li></ul>",
           en: "Study period:<ul><li><b>RPL</b>: 12 months (3 semesters)</li><li><b>Regular</b>: from 18 months</li></ul>" } },
    { id: "gelar",
      q: { id: "Gelar apa yang didapat?", en: "What degree do I get?" },
      k: { id: ["gelar", "m.m", "mm itu", "titel", "profil lulusan", "prospek", "karier", "karir"],
           en: ["degree", "title", "m.m", "graduate profile", "career", "careers", "job", "jobs", "prospect", "prospects"] },
      a: { id: "Lulusan bergelar <b>M.M. (Magister Manajemen)</b>, disiapkan untuk empat peran: Manajer Profesional, Wirausaha Profesional, Konsultan Bisnis, dan Data Analyst.",
           en: "Graduates earn the <b>M.M. (Master of Management)</b> degree, prepared for four roles: Professional Manager, Professional Entrepreneur, Business Consultant, and Data Analyst." } },
    { id: "alumni",
      q: { id: "Bagaimana data alumninya?", en: "Tell me about the alumni" },
      k: { id: ["alumni", "lulusan", "ipk", "wisuda", "kerja di mana", "pengguna lulusan", "kepuasan pengguna", "atasan", "mutu lulusan"],
           en: ["alumni", "alumnus", "graduates", "gpa", "graduation", "where do graduates work", "employer satisfaction", "employers"] },
      a: { id: "<b>115 lulusan</b> (2020–2026) dengan IPK rata-rata <b>3,69</b>. Dalam survei akreditasi 2025, <b>91,2%</b> pengguna lulusan (atasan alumni) menyatakan sangat puas, dan 34 dari 34 alumni yang terlacak bekerja sesuai profil lulusan. <a href='/alumni/#mutu-lulusan' target='_blank' rel='noopener'>Lihat datanya</a>",
           en: "<b>115 graduates</b> (2020–2026) with an average GPA of <b>3.69</b>. In the 2025 accreditation survey, <b>91.2%</b> of employers were very satisfied, and all 34 traced alumni work in roles matching the graduate profile. <a href='/en/alumni/#mutu-lulusan' target='_blank' rel='noopener'>See the data</a>" } },
    { id: "global",
      q: { id: "Ada kegiatan internasional?", en: "Any international activities?" },
      k: { id: ["internasional", "luar negeri", "thailand", "timor", "global", "share learning", "workshop", "seminar internasional"],
           en: ["international", "abroad", "overseas", "thailand", "timor", "global", "share learning", "workshop", "exchange"] },
      a: { id: "Ada. Setiap mahasiswa mengikuti <b>Share Learning</b>; pada 28–30 September 2026, 24 mahasiswa dan 6 dosen SPs belajar di Shinawatra University dan TGBC, Thailand. Pada November 2026 digelar International Workshop dan PkM Internasional bersama TGBC. MM juga menerima mahasiswa internasional dari Timor Leste.",
           en: "Yes. Every student joins <b>Share Learning</b>; on 28–30 September 2026, 24 students and 6 lecturers studied at Shinawatra University and TGBC in Thailand. In November 2026 an International Workshop and international community service were held with TGBC. MM also has international students from Timor-Leste." } },
    { id: "fasilitas",
      q: { id: "Apa saja fasilitasnya?", en: "What facilities are there?" },
      k: { id: ["fasilitas", "ruang", "perpustakaan", "internet", "wifi", "aplikasi", "presensi", "bimbingan", "frs", "krs", "portal"],
           en: ["facility", "facilities", "classroom", "classrooms", "library", "internet", "wifi", "app", "attendance", "supervision", "portal", "campus facilities"] },
      a: { id: "Fasilitas: ruang kuliah ber-AC, LCD dan proyektor, perpustakaan, akses internet, serta sistem pembelajaran terintegrasi (presensi daring, bimbingan via aplikasi, FRS online).",
           en: "Facilities: air-conditioned classrooms, LCD and projectors, a library, internet access, and an integrated learning system (online attendance, app-based supervision, online course registration)." } },
    { id: "kontak",
      q: { id: "Kontak dan alamat", en: "Contact and address" },
      k: { id: ["kontak", "hubungi", "telepon", "telpon", "nomor", "wa", "whatsapp", "email", "alamat", "lokasi", "kampus", "dimana", "di mana", "instagram", "ig", "sosmed", "medsos", "media sosial", "youtube", "tiktok", "akun", "follow"],
           en: ["contact", "phone", "call", "number", "whatsapp", "wa", "email", "address", "location", "where", "campus", "instagram", "social media", "youtube", "tiktok", "follow"] },
      a: { id: "📍 Kampus 1, Jl. Cut Nyak Dhien No. 36A Cijoho, Kuningan<br>☎️ (0232) 8700 702<br>✉️ <a href='mailto:mm@uniku.ac.id'>mm@uniku.ac.id</a><br>💬 WA " + wa(WA1, "0877 2355 5665") + " · " + wa(WA2, "0877 2438 3301") + "<br>📱 Medsos MM UNIKU: <a href='https://www.youtube.com/@MM_UNIKU' target='_blank' rel='noopener'>YouTube @MM_UNIKU</a> · <a href='https://www.instagram.com/mm_uniku/' target='_blank' rel='noopener'>Instagram @mm_uniku</a> · <a href='https://www.tiktok.com/@mm_uniku' target='_blank' rel='noopener'>TikTok @mm_uniku</a><br>Pascasarjana: Instagram & TikTok pascasarjana_uniku · Facebook Pascasarjana UNIKU",
           en: "📍 Campus 1, Jl. Cut Nyak Dhien No. 36A Cijoho, Kuningan, West Java, Indonesia<br>☎️ +62 232 8700 702<br>✉️ <a href='mailto:mm@uniku.ac.id'>mm@uniku.ac.id</a><br>💬 WhatsApp " + wa(WA1, "+62 877 2355 5665") + " · " + wa(WA2, "+62 877 2438 3301") + "<br>📱 MM UNIKU social media: <a href='https://www.youtube.com/@MM_UNIKU' target='_blank' rel='noopener'>YouTube @MM_UNIKU</a> · <a href='https://www.instagram.com/mm_uniku/' target='_blank' rel='noopener'>Instagram @mm_uniku</a> · <a href='https://www.tiktok.com/@mm_uniku' target='_blank' rel='noopener'>TikTok @mm_uniku</a>" } },
    { id: "game",
      q: { id: "Ada game MM?", en: "Is there an MM game?" },
      k: { id: ["game", "gim", "permainan", "main game", "mainan", "simulasi kuliah", "petualangan", "adventure", "lorong", "kartu mm", "sertifikat penjelajah", "kenali dosen", "tebak dosen", "tycoon", "mm tycoon", "bangun kuningan", "game bisnis", "simulasi bisnis", "kartu ilmu"],
           en: ["game", "play", "adventure", "simulation", "tycoon"] },
      a: { id: "Sebelum bertanya, mau main dulu? 🎮 Lorong MM punya dua mode: <b>Main Lorong MM</b> (game piksel ±10 menit: kuliah 3 semester, kenalan dengan dosen MM, kalahkan monster Malas, Jajan, dan Kesibukan, lalu ambil sertifikat di Ruang Direktur) atau <b>Tur Kampus</b> (±3 menit di foto gedung asli sambil mengumpulkan Kartu MM).<br><b>Anda sekarang di posisi mana: baru lulus S1, sedang meniti karier, atau sudah lama bekerja?</b> Jalani gamenya, lalu lihat jalur yang paling pas: Reguler atau RPL.<div class='mmh-chips mmh-game'><a class='mmh-chip' href='/adventure/?posisi=baru' data-pos='baru'>Baru lulus S1</a><a class='mmh-chip' href='/adventure/?posisi=karier' data-pos='karier'>Sedang meniti karier</a><a class='mmh-chip' href='/adventure/?posisi=lama' data-pos='lama'>Sudah lama bekerja</a></div>Atau coba <b>MM Tycoon: Bangun Kuningan</b>, ada Mode Cepat (±5 menit) dan Mode Santai (kelola warung Ceu Imas selama 3 semester). Di Mode Cepat, pilih masalahmu (usaha sepi, karier mentok karena gelar, ingin relasi, atau butuh penyegaran), selesaikan dengan Kartu Ilmu dari kelas, lalu lulus sidang. Kuliah tidak menambah masalah, kuliah menyelesaikannya.<div class='mmh-chips mmh-game'><a class='mmh-chip' href='/tycoon/' data-pos='tycoon'>🏪 Main MM Tycoon</a></div>",
           en: "Before you ask, want to play first? 🎮 The game (in Indonesian) has two modes: a 10-minute pixel game through 3 semesters, or a 3-minute photo tour of the campus.<div class='mmh-chips mmh-game'><a class='mmh-chip' href='/adventure/' data-pos=''>Play the game</a><a class='mmh-chip' href='/tycoon/' data-pos='tycoon'>MM Tycoon</a></div>" } },
    { id: "konsultasi",
      q: { id: "Bisa konsultasi dengan tim PMB?", en: "Can I talk to the admissions team?" },
      k: { id: ["konsultasi", "konsul", "konsultasi pmb", "ngobrol dengan tim", "bicara dengan tim", "tanya langsung", "minta dihubungi", "dihubungi", "dihubungin", "formulir konsultasi", "hubungi saya"],
           en: ["consult", "consultation", "talk to admissions", "speak to someone", "contact me", "call me back", "consultation form"] },
      a: { id: "Bisa! Isi formulir <a href='/penerimaan/#kontak'>Konsultasi PMB</a> di bagian bawah Beranda atau halaman Penerimaan: nama, nomor WhatsApp, dan jalur (Reguler/RPL). Tombol <b>Minta Konsultasi</b> langsung membuka WhatsApp tim PMB dengan pesan yang sudah terisi, dan data Anda tidak disimpan di situs. Atau chat langsung " + wa(WA1, "0877 2355 5665") + ". Layanan pendaftaran Rabu–Ahad, 08.00–16.00 WIB.",
           en: "Yes! Fill in the <a href='/en/admission/#kontak'>consultation form</a> at the bottom of the Home or Admission page: name, WhatsApp number, and pathway (Regular/RPL). The <b>Request a Consultation</b> button opens WhatsApp to the admissions team with a pre-filled message; nothing is stored on the site. Or message " + wa(WA1, "+62 877 2355 5665") + " directly. Registration service: Wednesday–Sunday, 08.00–16.00 WIB." } },
    { id: "berkasrpl",
      q: { id: "Formulir apa saja untuk daftar RPL?", en: "Which forms do RPL applicants need?" },
      k: { id: ["formulir rpl", "form rpl", "berkas rpl", "dokumen rpl", "formulir pendaftaran rpl", "form pendaftaran rpl", "form 03.1", "form 031", "formulir permohonan", "permohonan rpl", "riwayat hidup", "daftar riwayat hidup", "cv rpl", "form 07", "unduh formulir", "download formulir", "formulir apa saja", "berkas apa saja", "lampiran rpl"],
           en: ["rpl form", "rpl forms", "rpl documents", "application form rpl", "form 03.1", "cv form", "curriculum vitae", "form 07", "download form", "download forms", "which forms", "rpl attachments"] },
      a: { id: "Pendaftar RPL menyiapkan <b>4 formulir</b>:<ol><li>Formulir Pendaftaran Sekolah Pascasarjana</li><li>Formulir Permohonan RPL (Form 03.1): centang mata kuliah yang diajukan</li><li>Daftar Riwayat Hidup (Form 07): pegawai tetap perlu tanda tangan atasan langsung</li><li>Evaluasi Diri RPL (Form 03.2): <b>bisa diisi online</b></li></ol>Lampiran: fotokopi ijazah S1 dan transkrip dilegalisir (SKL tidak diterima), KTP, Kartu Keluarga, pas foto, bukti bayar pendaftaran, dan bukti pendukung tiap capaian. <a href='/penerimaan/#daftar'>Unduh formulirnya di sini</a>",
           en: "RPL applicants prepare <b>4 forms</b>:<ol><li>Graduate School Registration Form</li><li>RPL Application Form (Form 03.1): tick the courses you submit</li><li>Curriculum Vitae (Form 07): permanent employees need their supervisor's signature</li><li>RPL Self-Evaluation (Form 03.2): <b>can be completed online</b></li></ol>Attachments: legalised copies of your bachelor's certificate and transcript (graduation letters not accepted), ID card, family card, photos, proof of registration fee, and evidence for each outcome. <a href='/en/admission/#daftar'>Download the forms here</a>" } },
    { id: "evaluasidiri",
      q: { id: "Bagaimana mengisi Evaluasi Diri RPL?", en: "How do I complete the RPL Self-Evaluation?" },
      k: { id: ["evaluasi diri", "form evaluasi", "formulir evaluasi", "form 03.2", "form 032", "asesmen mandiri", "penilaian diri", "isi online", "unggah bukti", "upload bukti", "kirim bukti", "portofolio", "bukti rpl", "capaian pembelajaran", "cpmk", "form word"],
           en: ["self evaluation", "self-evaluation", "self assessment", "form 03.2", "upload evidence", "submit evidence", "evidence", "portfolio", "learning outcomes", "fill in online"] },
      a: { id: "Evaluasi Diri (Form 03.2) adalah penilaian mandiri atas capaian tiap mata kuliah yang Anda ajukan lewat RPL, disertai bukti.<ul><li><b>Isi online</b> (±15–25 menit): pilih mata kuliah, unggah bukti sekali, lalu nilai tiap capaian: Sangat baik, Baik, atau Tidak pernah</li><li>Isian tersimpan otomatis di perangkat Anda, bisa dilanjutkan nanti</li><li>Bila lebih nyaman, unduh versi Word, isi di laptop, lalu unggah</li></ul>File PDF, JPG, PNG, atau Word maks. 10 MB per file. Tanpa login dan tanpa biaya. Bukti diverifikasi asesor: valid, autentik, terkini, dan memadai. <a href='/penerimaan/#daftar'>Buka Evaluasi Diri</a>",
           en: "The Self-Evaluation (Form 03.2) is your own rating of each learning outcome of the courses you submit for RPL, with supporting evidence.<ul><li><b>Fill in online</b> (about 15–25 minutes): choose your courses, upload evidence once, then rate each outcome: Very good, Good, or Never</li><li>Your answers are saved on your device, so you can continue later</li><li>Prefer Word? Download it, fill it in on a laptop, then upload it</li></ul>PDF, JPG, PNG or Word files up to 10 MB each. No login, no cost. Assessors check that evidence is valid, authentic, current and sufficient. <a href='/en/admission/#daftar'>Open the Self-Evaluation</a>" } },
    { id: "privasi",
      q: { id: "Apakah situs ini melacak saya?", en: "Does this site track me?" },
      k: { id: ["google analytics", "analytics", "analitik", "cookie", "cookies", "privasi", "kebijakan privasi", "data saya", "data pribadi", "dilacak", "melacak", "tracking", "pelacakan", "kotak setuju", "tombol setuju", "setuju atau tolak", "kenapa ada pop up", "pop up bawah", "aman tidak datanya"],
           en: ["google analytics", "analytics", "cookie", "cookies", "privacy", "privacy policy", "my data", "personal data", "tracked", "tracking", "track me", "accept or decline", "consent", "pop up"] },
      a: { id: "Kami memakai <b>Google Analytics</b> hanya bila Anda menekan <b>Setuju</b> di kotak bawah layar.<ul><li>Yang dihitung: jumlah kunjungan, perkiraan kota, halaman yang dibuka, dan asal kunjungan</li><li>Yang <b>tidak</b> dicatat: nama, nomor HP, email, atau isi formulir. Fitur iklan dan Google Signals dimatikan</li><li>Gunanya: kami jadi tahu informasi PMB mana yang paling dibutuhkan calon mahasiswa, lalu memperbaikinya</li></ul>Setuju atau tidak, semua fitur situs tetap bisa dipakai, dan pilihan bisa diubah kapan saja: <a href='#' onclick='window.mmUbahPrivasi&&window.mmUbahPrivasi();return false'>atur pilihan privasi</a> · <a href='/privasi/' target='_blank' rel='noopener'>kebijakan privasi</a><br><small>Percakapan dengan Help Desk ini juga disimpan tanpa identitas untuk melatih jawabannya.</small>",
           en: "We use <b>Google Analytics</b> only if you press <b>Accept</b> in the box at the bottom of the screen.<ul><li>What is counted: number of visits, approximate city, pages viewed, and traffic source</li><li>What is <b>not</b> recorded: your name, phone number, email, or form entries. Ad features and Google Signals are off</li><li>Why: it shows us which admission information prospective students need most, so we can improve it</li></ul>Accept or not, every part of the site still works, and you can change your choice any time: <a href='#' onclick='window.mmUbahPrivasi&&window.mmUbahPrivasi();return false'>privacy settings</a> · <a href='/en/privacy/' target='_blank' rel='noopener'>privacy policy</a><br><small>Chats with this help desk are also stored without identity to improve its answers.</small>" } },
    { id: "visimisi",
      q: { id: "Apa visi dan misi MM?", en: "What are the vision and mission?" },
      k: { id: ["visi", "misi", "tujuan prodi", "visi misi", "2035", "cita-cita"],
           en: ["vision", "mission", "goals", "objectives", "2035"] },
      a: { id: "<b>Visi</b>: menghasilkan lulusan Magister Manajemen yang adaptif dan inovatif dalam pengembangan ilmu manajemen modern untuk mendukung pembangunan berkelanjutan dan berdaya saing internasional pada tahun 2035.<br><b>Misi</b> mencakup pendidikan yang adaptif dan inovatif, penelitian aplikatif, pengabdian kepada masyarakat, serta kerja sama nasional dan internasional.<br><a href='/visi-misi/' target='_blank' rel='noopener'>Baca visi, misi, dan tujuan lengkap</a>",
           en: "<b>Vision</b>: to produce Master of Management graduates who are adaptive and innovative in modern management science, supporting sustainable development and international competitiveness by 2035.<br>The <b>mission</b> covers adaptive and innovative education, applied research, community service, and national and international partnerships.<br><a href='/visi-misi/' target='_blank' rel='noopener'>Read the full vision and mission (Indonesian)</a>" } },
    { id: "pimpinan",
      q: { id: "Siapa pimpinan prodi?", en: "Who leads the program?" },
      k: { id: ["kaprodi", "ketua prodi", "kepala prodi", "kepala program studi", "pimpinan", "struktural", "pengelola", "direktur", "rektor", "wakil direktur"],
           en: ["head of program", "program head", "director", "rector", "leadership", "who leads", "management team", "structure"] },
      a: { id: "Kepala Program Studi Magister Manajemen: <b>Dr. Yanneri Elfa Kiswara Rahmantya, M.M.</b><br>Prodi berada di bawah Sekolah Pascasarjana Universitas Kuningan, dengan Direktur Dr. Yeyen Suryani, S.Pd., M.Pd. dan Wakil Direktur Dr. Rina Masruroh, S.E., M.E.Sy.<br><a href='/struktural/' target='_blank' rel='noopener'>Lihat struktural</a>",
           en: "Head of the Master of Management program: <b>Dr. Yanneri Elfa Kiswara Rahmantya, M.M.</b><br>The program is part of the Graduate School of Universitas Kuningan, led by Director Dr. Yeyen Suryani, S.Pd., M.Pd. and Vice Director Dr. Rina Masruroh, S.E., M.E.Sy.<br><a href='/struktural/' target='_blank' rel='noopener'>See the structure (Indonesian)</a>" } },
    { id: "dosen",
      q: { id: "Siapa saja dosennya?", en: "Who are the lecturers?" },
      k: { id: ["dosen", "pengajar", "tenaga pengajar", "pembimbing", "reviewer", "kompetensi dosen", "rapat dosen", "buku", "guru besar", "profesor", "doktor", "publikasi dosen", "dikdik", "herma", "lili", "dede", "djuniardi", "yanneri", "rina", "masruroh", "kunci bersama", "dekan", "rektor", "asesor"],
           en: ["lecturer", "lecturers", "faculty", "teacher", "teachers", "professor", "professors", "supervisor", "reviewer", "book", "dikdik", "herma", "lili", "dede", "yanneri", "rina", "masruroh"] },
      a: { id: "MM diajar <b>6 dosen tetap, semuanya doktor</b>, termasuk <b>1 Guru Besar</b>:<ul><li><b>Prof. Dr. H. Dikdik Harjadi, M.Si.</b>: Manajemen Pemasaran; pernah menjabat Rektor UNIKU, reviewer jurnal SINTA 2</li><li><b>Dr. Herma Wiharno, M.Si.</b>: Manajemen Keuangan; pernah menjabat Dekan Fakultas Ekonomi UNIKU</li><li><b>Dr. Hj. Lili Karmela Fitriani, M.Si.</b>: Pemasaran & Operasional; Dekan FEB UNIKU, asesor LAMEMBA</li><li><b>Dr. Dede Djuniardi, M.M.</b>: Keuangan & Strategi; Kepala KUIKH UNIKU, mendampingi UKM di Hong Kong 2026</li><li><b>Dr. Yanneri Elfa Kiswara Rahmantya, M.M.</b> (Kaprodi): Kepemimpinan, Inovasi & Kreativitas</li><li><b>Dr. Rina Masruroh, S.E., M.E.Sy.</b> (Wakil Direktur SPs): Manajemen SDM & Kewirausahaan, S3 UPI, Tenaga Ahli KUNCI BERSAMA</li></ul><a href='/program/#tim-dosen' target='_blank' rel='noopener'>Lihat Tim Dosen</a> · <a href='/adventure/'>Kenali mereka lewat game</a>",
           en: "MM is taught by <b>6 full-time lecturers, all with doctorates</b>, including <b>1 professor</b>:<ul><li><b>Prof. Dr. H. Dikdik Harjadi, M.Si.</b>: Marketing Management; former Rector of UNIKU, reviewer for a SINTA 2 journal</li><li><b>Dr. Herma Wiharno, M.Si.</b>: Financial Management; former Dean of the Faculty of Economics, UNIKU</li><li><b>Dr. Hj. Lili Karmela Fitriani, M.Si.</b>: Marketing & Operations; Dean of the Faculty of Economics and Business, UNIKU, LAMEMBA assessor</li><li><b>Dr. Dede Djuniardi, M.M.</b>: Finance & Strategy; Head of KUIKH UNIKU, mentored SMEs in Hong Kong in 2026</li><li><b>Dr. Yanneri Elfa Kiswara Rahmantya, M.M.</b> (Head of Program): Leadership, Innovation & Creativity</li><li><b>Dr. Rina Masruroh, S.E., M.E.Sy.</b> (Deputy Director, Graduate School): HR Management & Entrepreneurship, doctorate from UPI, Expert Advisor to KUNCI BERSAMA</li></ul><a href='/en/program/#tim-dosen' target='_blank' rel='noopener'>Meet the faculty</a>" } },
    { id: "kerjasama",
      q: { id: "Dengan siapa saja kerja samanya?", en: "Who are your partners?" },
      k: { id: ["kerja sama", "kerjasama", "mitra", "mou", "moa", "perjanjian", "disdikbud", "bkpsdm", "shinawatra", "tgbc", "somalia", "aims", "turki", "turkiye", "ankara"],
           en: ["partner", "partners", "partnership", "partnerships", "cooperation", "collaboration", "mou", "moa", "agreement", "shinawatra", "tgbc", "somalia", "turkey", "ankara"] },
      a: { id: "Mitra kerja sama MM dan Sekolah Pascasarjana UNIKU antara lain:<ul><li><b>Thailand</b>: Shinawatra University (MoU) dan TGBC, berlanjut dengan Share Learning, International Workshop, dan PkM Internasional</li><li><b>Timor Leste</b>: Instituto Profissional São João Batista (mahasiswa internasional)</li><li><b>Pemerintah daerah</b>: BKPSDM dan Disdikbud Kabupaten Kuningan, termasuk akses magister lewat jalur RPL</li></ul><a href='/program/#kiprah' target='_blank' rel='noopener'>Lihat Kiprah & Kerja Sama</a>",
           en: "Partners of MM and the UNIKU Graduate School include:<ul><li><b>Thailand</b>: Shinawatra University (MoU) and TGBC, with Share Learning, an International Workshop, and international community service</li><li><b>Timor-Leste</b>: Instituto Profissional São João Batista (international students)</li><li><b>Local government</b>: BKPSDM and the Education Office of Kuningan Regency, including master's access via RPL</li></ul><a href='/en/program/#kiprah' target='_blank' rel='noopener'>See Global Engagement & Partnerships</a>" } },
    { id: "kuliahlapangan",
      q: { id: "Apa itu kuliah lapangan?", en: "What are field lectures?" },
      k: { id: ["kuliah lapangan", "lapangan", "kunjungan", "praktik", "praktek", "studi lapangan", "putr", "kajene", "minara", "video"],
           en: ["field lecture", "field lectures", "field trip", "site visit", "visit", "practice", "practical", "video", "videos"] },
      a: { id: "Dalam <b>kuliah lapangan</b>, mahasiswa berdiskusi langsung dengan pimpinan instansi dan pelaku usaha di lokasi mereka, misalnya Dinas PUTR Kuningan, Pemerintah Daerah, Kajene Forest, dan Minara Food Park.<br><a href='/program/#kuliah-lapangan' target='_blank' rel='noopener'>Tonton videonya</a>",
           en: "In <b>field lectures</b>, students talk directly with leaders of government offices and businesses on site, such as the Kuningan Public Works Office, the Regional Government, Kajene Forest, and Minara Food Park.<br><a href='/en/program/#kuliah-lapangan' target='_blank' rel='noopener'>Watch the videos</a>" } },
    { id: "mutu",
      q: { id: "Bagaimana mutu prodi dijaga?", en: "How is quality assured?" },
      k: { id: ["penjaminan mutu", "mutu", "spmi", "lpm", "audit mutu", "ami", "ppepp", "kualitas prodi", "standar mutu", "kebijakan mutu"],
           en: ["quality assurance", "quality assured", "assured", "assurance", "spmi", "lpm", "internal audit", "audit", "ppepp", "quality standards", "quality policy"] },
      a: { id: "Mutu program dijaga melalui <b>Sistem Penjaminan Mutu Internal (SPMI)</b> Universitas Kuningan: Kebijakan SPMI 2026, siklus PPEPP (Penetapan, Pelaksanaan, Evaluasi, Pengendalian, Peningkatan), dan <b>Audit Mutu Internal</b> berkala oleh Lembaga Penjaminan Mutu (LPM).<br><a href='/program/#penjaminan-mutu' target='_blank' rel='noopener'>Lihat di halaman Program</a> · <a href='https://lpm.uniku.ac.id/spmi.php' target='_blank' rel='noopener'>SPMI di situs LPM</a>",
           en: "Quality is assured through Universitas Kuningan's <b>Internal Quality Assurance System (SPMI)</b>: the 2026 SPMI Policy, the PPEPP cycle (set, implement, evaluate, control, improve), and regular <b>internal quality audits</b> by the Quality Assurance Office (LPM).<br><a href='/en/program/#penjaminan-mutu' target='_blank' rel='noopener'>See the Program page</a> · <a href='https://lpm.uniku.ac.id/spmi.php' target='_blank' rel='noopener'>SPMI on the LPM site</a>" } },
    { id: "pedoman",
      q: { id: "Di mana pedoman tugas akhir?", en: "Where are the final project guidelines?" },
      k: { id: ["pedoman", "panduan", "peraturan rektor", "aturan", "buku pedoman", "pdf", "unduh", "download", "format tesis", "sistematika"],
           en: ["guideline", "guidelines", "guide", "regulation", "rules", "pdf", "download", "thesis format", "handbook"] },
      a: { id: "Ada dua dokumen resmi:<ul><li>Peraturan Rektor No. 1482.1/UNIKU-KNG/PP/2026 tentang Pedoman Penyelesaian Tugas Akhir</li><li>Pedoman Penyusunan Tesis dan Karya Ilmiah SPs UNIKU 2026</li></ul>Syarat umum tugas akhir: minimal 30 SKS dengan IPK minimal 3,00.<br><a href='/program/#pedoman-tugas-akhir' target='_blank' rel='noopener'>Lihat dan unduh PDF-nya</a>",
           en: "There are two official documents:<ul><li>Rector Regulation No. 1482.1/UNIKU-KNG/PP/2026 on Final Project Completion</li><li>UNIKU Graduate School Thesis Writing Guidelines 2026</li></ul>General requirement: at least 30 credits completed with a GPA of 3.00 or higher.<br><a href='/en/program/#pedoman-tugas-akhir' target='_blank' rel='noopener'>View and download the PDFs</a>" } },
    { id: "pengabdian",
      q: { id: "Ada kegiatan pengabdian masyarakat?", en: "Any community service?" },
      k: { id: ["pengabdian", "pkm", "masyarakat", "desa", "ciomas", "pemberdayaan", "umkm", "ukm", "ekonomi sirkular", "desa binaan"],
           en: ["community service", "community", "village", "empowerment", "sme", "smes", "outreach", "social"] },
      a: { id: "Ada. Contohnya PkM Internasional bersama TGBC Thailand di Desa Ciomas (November 2026), pendampingan UKM di Hong Kong oleh dosen MM, dan desa binaan ekonomi sirkular. Proyek pemberdayaan juga bisa menjadi salah satu bentuk tugas akhir.<br><a href='/berita/' target='_blank' rel='noopener'>Lihat beritanya</a>",
           en: "Yes. Examples include international community service with TGBC Thailand in Ciomas Village (November 2026), SME mentoring in Hong Kong by an MM lecturer, and a circular-economy partner village. An empowerment project can also count as a final project.<br><a href='/en/news/' target='_blank' rel='noopener'>See the news</a>" } },
    { id: "prestasi",
      q: { id: "Apa prestasi prodi?", en: "What has the program achieved?" },
      k: { id: ["prestasi prodi", "peringkat", "sinta", "cum laude", "pujian", "unggulan", "keunggulan", "kelebihan", "kenapa", "mengapa"],
           en: ["achievement", "achievements", "ranking", "sinta", "cum laude", "honors", "why", "advantage", "advantages", "strength"] },
      a: { id: "Beberapa keunggulan MM UNIKU:<ul><li>Akreditasi <b>Baik Sekali</b> dari LAMEMBA</li><li>Peringkat 2 SINTA Score prodi di UNIKU</li><li>83% lulusan berpredikat Sangat Memuaskan atau Pujian</li><li>Kuliah hybrid akhir pekan dan jalur RPL 12 bulan</li></ul>",
           en: "Why MM UNIKU:<ul><li>Accredited <b>Excellent (Baik Sekali)</b> by LAMEMBA</li><li>Ranked 2nd by SINTA Score among UNIKU programs</li><li>83% of graduates finish Very Satisfactory or With Honors</li><li>Weekend hybrid classes and a 12-month RPL pathway</li></ul>" } },
    { id: "yudisium",
      q: { id: "Kapan yudisium dan wisuda?", en: "When are yudisium and graduation?" },
      k: { id: ["yudisium", "wisuda", "kelulusan", "sidang", "ujian tesis"],
           en: ["yudisium", "graduation", "commencement", "defense", "thesis defense"] },
      a: { id: "Yudisium terakhir Sekolah Pascasarjana UNIKU digelar pada 6 November 2026. Jadwal wisuda mengikuti kalender Universitas Kuningan; tanyakan ke tim akademik lewat WhatsApp " + wa(WA1, "0877 2355 5665") + ".",
           en: "The latest yudisium (graduation decision) of the UNIKU Graduate School was held on 6 November 2026. Graduation dates follow the Universitas Kuningan calendar; ask the academic team on WhatsApp " + wa(WA1, "+62 877 2355 5665") + "." } },
    { id: "video",
      q: { id: "Ada video profil?", en: "Is there a profile video?" },
      k: { id: ["video profil", "profil", "tentang", "kenalan", "kenali"],
           en: ["profile video", "about", "overview", "introduction"] },
      a: { id: "Ada. Video profil Sekolah Pascasarjana UNIKU (4 menit) memperlihatkan suasana kampus, ruang kuliah, dosen, dan program RPL. <a href='/' target='_blank' rel='noopener'>Tonton di Beranda</a>",
           en: "Yes. The 4-minute UNIKU Graduate School profile video shows the campus, classrooms, lecturers, and the RPL program. <a href='/en/' target='_blank' rel='noopener'>Watch it on the home page</a>" } },
    { id: "galeri",
      q: { id: "Ada galeri foto?", en: "Is there a photo gallery?" },
      k: { id: ["galeri", "gallery", "foto", "dokumentasi"], en: ["gallery", "photo", "photos", "pictures"] },
      a: { id: "Ada. Galeri berisi dokumentasi wisuda, guest lecture, share learning Thailand, workshop kurikulum dan penulisan jurnal, serta kegiatan mahasiswa. <a href='/gallery/' target='_blank' rel='noopener'>Buka galeri</a>",
           en: "Yes. The gallery shows graduations, guest lectures, Share Learning in Thailand, curriculum and journal-writing workshops, and student activities. <a href='/gallery/' target='_blank' rel='noopener'>Open the gallery (Indonesian)</a>" } },
    { id: "matrikulasi",
      q: { id: "Apa itu matrikulasi?", en: "What is matriculation?" },
      k: { id: ["matrikulasi", "orientasi", "mahasiswa baru", "maba", "awal kuliah"], en: ["matriculation", "orientation", "new students", "first week"] },
      a: { id: "Matrikulasi adalah pembekalan awal mahasiswa baru Sekolah Pascasarjana. Pada 19–20 September 2026, Magister Manajemen menyambut <b>20 mahasiswa baru</b> lewat matrikulasi. <a href='/berita/?baca=351' target='_blank' rel='noopener'>Baca beritanya</a>",
           en: "Matriculation is the opening program for new Graduate School students. On 19–20 September 2026, the Master of Management welcomed <b>20 new students</b>. <a href='/en/news/?baca=351' target='_blank' rel='noopener'>Read the story</a>" } },
    { id: "prodisps",
      q: { id: "Prodi apa saja di Sekolah Pascasarjana?", en: "Which programs does the Graduate School offer?" },
      k: { id: ["prodi lain", "program studi lain", "sekolah pascasarjana", "sps", "pascasarjana", "pendidikan dasar"], en: ["other programs", "graduate school", "postgraduate"] },
      a: { id: "Sekolah Pascasarjana UNIKU menaungi beberapa program magister, salah satunya <b>Magister Manajemen</b>. Informasi program studi lain ada di <a href='https://uniku.ac.id/' target='_blank' rel='noopener'>uniku.ac.id</a>.",
           en: "The UNIKU Graduate School runs several master's programs, including the <b>Master of Management</b>. Information on other programs is at <a href='https://uniku.ac.id/' target='_blank' rel='noopener'>uniku.ac.id</a>." } },
    { id: "berita",
      q: { id: "Berita terbaru", en: "Latest news" },
      k: { id: ["berita", "kabar", "info terbaru", "terbaru", "news", "kegiatan terbaru"],
           en: ["news", "latest", "update", "updates", "recent", "events", "announcements"] },
      a: { id: "Berita terbaru ada di <a href='/berita/' target='_blank' rel='noopener'>mm.uniku.ac.id/berita</a>.",
           en: "See the latest news at <a href='/en/news/' target='_blank' rel='noopener'>mm.uniku.ac.id/en/news</a>." } }
  ];
  // ---------------- PELAJARAN DARI RIWAYAT PERCAKAPAN ----------------
  // Kata kunci tambahan hasil tinjauan riwayat percakapan (Log di Google Sheet).
  // Tambah di sini bila pertanyaan pengunjung salah sambung; jawabannya tetap dari FAQ di atas.
  var LESSONS = {
    id: {
      yudisium: ["kapan wisuda", "jadwal wisuda", "kapan lulus"],
      jadwalkuliah: ["kelas malam", "kuliah malam", "malam hari", "kuliah online", "online", "daring", "jarak jauh", "luar kota", "karyawan", "kelas karyawan", "pekerja", "sibuk kerja", "tatap muka"],
      syarat: ["umur", "usia", "batas usia", "batas umur", "sudah tua", "beda jurusan", "lintas jurusan", "lulusan s1"],
      rpl: ["syarat rpl", "rpl syarat", "rpl apa", "pengalaman kerja"],
      lama: ["berapa bulan", "rpl berapa", "berapa semester", "berapa tahun"],
      kontak: ["mm itu dimana", "mm dimana", "dimana mm", "letaknya", "lokasinya", "medsos", "media sosial", "instagram", "ig mm", "tiktok", "facebook"],
      biaya: ["nyicil", "dicicil", "cicilan", "angsuran", "diangsur", "total berapa", "berapa total", "1 semester", "satu semester", "per semester", "persemester", "sesemester"],
      dosen: ["dosenna", "dosen saha", "saha wae dosen", "dosenna saha", "pangajar"],
      prodisps: ["program doktor", "s3", "prodi lain apa"],
      prestasi: ["bagus gak", "bagus nggak", "bagus tidak", "worth it", "layak", "kenapa pilih", "kenapa harus", "rekomendasi", "kualitas"],
      kontak: ["mm itu dimana", "mm itu di mana", "mm dimana", "kampusnya dimana", "kampus dimana", "letaknya", "lokasinya", "alamatnya", "dimana kampusnya"],
      gelar: ["apa itu mm", "mm itu apa", "magister manajemen itu", "pengusaha", "wirausaha", "bisnis sendiri", "naik jabatan", "jadi manajer"]
    },
    en: {
      jadwalkuliah: ["online class", "remote", "distance", "out of town", "employees", "working professionals"],
      syarat: ["age", "age limit", "too old", "different major"],
      biaya: ["instalment", "installments"],
      prestasi: ["worth it", "why choose", "why should", "quality"],
      kontak: ["where is it", "where is the campus", "located"],
      gelar: ["benefit", "benefits", "what do i get", "what is mm", "entrepreneur", "become a manager", "promotion"]
    }
  }[LANG];
  var FAQ = BASE_FAQ.map(function (f) { return { id: f.id, q: f.q[LANG], k: f.k[LANG].concat(LESSONS[f.id] || []), a: f.a[LANG] }; });

  // ---------------- SINKRON OTOMATIS DARI WEBSITE ----------------
  var SRC = (me && me.getAttribute("data-source")) || location.origin;
  var PAGES = EN
    ? { home: "/en/", program: "/en/program/", penerimaan: "/en/admission/", alumni: "/en/alumni/" }
    : { home: "/", program: "/program/", penerimaan: "/penerimaan/", alumni: "/alumni/" };
  var CACHE_KEY = "mmh-sync-v2-" + LANG, CACHE_MS = 6 * 3600 * 1000;

  // Pola per bahasa. Kalau teks di website berganti struktur, ubah di sini.
  var PAT = {
    id: {
      fee: /Biaya kuliah per bulan\s*RPL\s*Rp\s?([\d.,]+\s?(?:ribu|juta))\s*Reguler\s*Rp\s?([\d.,]+\s?(?:ribu|juta))/i,
      cicil: /Dapat dicicil[^.]*\./i, note: /Dihitung dari UKT[^]*?brosur PMB\./i,
      day: /±\s*Rp\s?(\d+)\s?(?:rb|ribu)\s*\/?\s*(?:per\s*)?hari/gi, cur: function (v) { return "Rp" + v; }, dayUnit: " ribu/hari", mon: "/bulan",
      rpl: /Masa studi:?\s*(\d+ bulan(?: \(\d+ semester\))?)/i, reg: /Masa studi:?\s*(mulai \d+ bulan)/i,
      syr: /Syarat:?\s*(pengalaman kerja minimal .+?)\s*UKT/i,
      wave: ["Gelombang", "Pendaftaran", "Seleksi", "Pengumuman", "Registrasi", "Sumber"],
      req: [/Persyaratan pendaftaran/i, /Fasilitas pendidikan/i], fac: [/Fasilitas pendidikan/i, /Jadwal Pendaftaran/i],
      fri: /Jumat\s*[\d.]+\s*[–-]\s*[\d.]+\s*WIB/i, sat: /Sabtu\s*&\s*Minggu\s*[\d.]+\s*[–-]\s*[\d.]+\s*WIB/i,
      serv: /Layanan pendaftaran:?\s*([^0-9]*\d{2}\.\d{2}\s*[–-]\s*\d{2}\.\d{2}\s*WIB(?:\s*\(UTC\+7\))?)/i,
      akr: /Terakreditasi\s+(.+?)\s*·\s*(LAM\w+|BAN-PT)/i, akrNo: /Akreditasi\s+(?:LAM\w+|BAN-PT)\s+No\.?\s*([^\s,]+),?\s*berlaku s\.?d\.?\s*([A-Za-z]+ \d{4})/i,
      sinta: /Peringkat\s*(\d+)\s*SINTA/i,
      addr: /(Kampus[^,]*,\s*Jl\.[^]*?Kuningan)/,
      core: [/Mata kuliah inti/i, /\S+ konsentrasi\n/i], conc: [/\n\S+ konsentrasi\n/i, /Mata kuliah pilihan/i], elec: [/Mata kuliah pilihan/i, /Riset/i],
      sks: /(\d+)\s*SKS dengan/i, kur: /Kurikulum (OBE) (\d{4})/i,
      ta: [/Lulus tidak harus lewat tesis/i, /KULIAH LAPANGAN/i], taReq: /^Syarat/i,
      news: [/Berita terbaru/i, /Siap melanjutkan/i],
      grad: /(\d+)\s*Lulusan,?\s*(\d{4}\s*[–-]\s*\d{4})/i, gpa: /(\d+[.,]\d+)\s*IPK rata-rata/i, honor: /(\d+%)\s*Predikat/i,
      jobs: /(\d+)%\s*Manajer profesional\s*(\d+)%\s*Pendidik\s*(\d+)%\s*Wirausaha/i,
      lead: /(\d+)\s*alumni kini di posisi pimpinan\s*·\s*(\d+)\s*alumni memiliki usaha sendiri/i
    },
    en: {
      fee: /Monthly tuition\s*RPL\s*IDR\s?([\d.,]+\s?(?:k|million))\s*Regular\s*IDR\s?([\d.,]+\s?(?:k|million))/i,
      cicil: /Payable in[^.]*\./i, note: /Calculated from tuition[^]*?brochure\./i,
      day: /±\s*IDR\s?(\d+)\s?k\s*\/?\s*(?:per\s*)?day/gi, cur: function (v) { return "IDR " + v; }, dayUnit: "k/day", mon: "/month",
      rpl: /Study period:?\s*(\d+ months(?: \(\d+ semesters\))?)/i, reg: /Study period:?\s*(from \d+ months)/i,
      syr: /Requirement:?\s*(at least .+?)\s*Tuition/i,
      wave: ["Wave", "Registration", "Selection", "Announcement", "Enrollment", "Source"],
      req: [/Admission requirements/i, /Learning facilities/i], fac: [/Learning facilities/i, /Admission Schedule/i],
      fri: /Friday\s*[\d.]+\s*[–-]\s*[\d.]+\s*WIB/i, sat: /Saturday\s*&\s*Sunday\s*[\d.]+\s*[–-]\s*[\d.]+\s*WIB/i,
      serv: /Admissions service:?\s*([^0-9]*\d{2}\.\d{2}\s*[–-]\s*\d{2}\.\d{2}\s*WIB(?:\s*\(UTC\+7\))?)/i,
      akr: /Accredited\s+(.+?)\s*·\s*(LAM\w+|BAN-PT)/i, akrNo: /(?:LAM\w+|BAN-PT)\s+Accreditation\s+No\.?\s*([^\s,]+),?\s*valid until\s*([A-Za-z]+ \d{4})/i,
      sinta: /Ranked\s*(\d+)(?:st|nd|rd|th)?\s*in SINTA/i,
      addr: /(Campus[^,]*,\s*Jl\.[^]*?Kuningan(?:, West Java, Indonesia)?)/,
      core: [/Core courses/i, /\S+ concentrations\n/i], conc: [/\n\S+ concentrations\n/i, /Electives/i], elec: [/Electives/i, /Research & final project/i],
      sks: /(\d+)\s*credits with/i, kur: /(OBE) Curriculum (\d{4})/i,
      ta: [/Graduate without a thesis/i, /FIELD LECTURES/i], taReq: /^Requirements/i,
      news: [/Latest news/i, /Ready to pursue/i],
      grad: /(\d+)\s*Graduates,?\s*(\d{4}\s*[–-]\s*\d{4})/i, gpa: /(\d+[.,]\d+)\s*Average graduate GPA/i, honor: /(\d+%)\s*Graduated/i,
      jobs: /(\d+)%\s*Professional managers\s*(\d+)%\s*Educators\s*(\d+)%\s*Entrepreneurs/i,
      lead: /(\d+)\s*alumni now in leadership positions\s*·\s*(\d+)\s*alumni own their own business/i
    }
  };

  function esc(s) { return String(s).replace(/[<>&"']/g, function (c) { return { "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function setA(id, html) { FAQ.forEach(function (f) { if (f.id === id) f.a = html; }); }
  // Ambil baris di antara dua judul (pakai regex agar tahan perubahan kecil)
  function between(t, a, b) {
    t = t || ""; var m = a.exec(t); if (!m) return [];
    var rest = t.slice(m.index + m[0].length), n = b ? b.exec(rest) : null;
    return rest.slice(0, n ? n.index : undefined).split("\n").map(function (s) { return s.trim(); }).filter(Boolean);
  }
  function ul(arr) { return "<ul>" + arr.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>"; }
  function waNum(n) { var d = n.replace(/\D/g, ""); return d.charAt(0) === "0" ? "62" + d.slice(1) : d; }
  function waLink(n) { return wa(waNum(n), esc(n)); }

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
  function extract(T, lang) {
    var p = PAT[lang || LANG], d = {}, m;
    var flat = function (s) { return (s || "").replace(/\s+/g, " "); };
    var H = flat(T.home), P = flat(T.penerimaan), G = flat(T.program), A = flat(T.alumni);
    function tryit(fn) { try { fn(); } catch (e) { } }

    tryit(function () {
      m = P.match(p.fee); if (!m) return;
      d.biaya = { rpl: m[1], reg: m[2] };
      m = P.match(p.cicil); if (m) d.biaya.cicil = m[0];
      m = P.match(p.note); if (m) d.biaya.note = m[0];
      var day = P.match(p.day);
      if (day && day.length >= 2) { d.biaya.dRpl = day[0].match(/\d+/)[0]; d.biaya.dReg = day[1].match(/\d+/)[0]; }
    });
    tryit(function () {
      var r = P.match(p.rpl), g = P.match(p.reg), s = P.match(p.syr);
      if (r || g) d.studi = { rpl: r && r[1], reg: g && g[1], syaratRpl: s && s[1].trim() };
    });
    tryit(function () {
      var w = p.wave, g = [];
      var re = new RegExp(w[0] + "\\s*(\\d+)\\s*" + w[1] + "\\s*(.+?)\\s*" + w[2] + "\\s*(.+?)\\s*" + w[3] + "\\s*(.+?)\\s*" + w[4] + "\\s*(.+?)(?=\\s*" + w[0] + "\\s*\\d|\\s*" + w[5] + "|$)", "gi");
      while ((m = re.exec(P))) g.push({ n: m[1], daftar: m[2], seleksi: m[3], umum: m[4], reg: m[5] });
      if (g.length) d.pmb = g;
      m = P.match(/Info:?\s*(\+?[\d][\d\- ]{7,}\d)/); if (m) d.pmbInfo = m[1];
    });
    tryit(function () {
      var s = between(T.penerimaan, p.req[0], p.req[1]); if (s.length) d.syarat = s;
      var f = between(T.penerimaan, p.fac[0], p.fac[1]); if (f.length) d.fasilitas = f;
    });
    tryit(function () {
      var j = H.match(p.fri), s = H.match(p.sat);
      if (j || s) d.kuliah = [j && j[0], s && s[0]].filter(Boolean);
      m = H.match(p.serv); if (m) d.layanan = m[1].trim();
    });
    tryit(function () {
      var a = H.match(p.akr), n = H.match(p.akrNo), r = H.match(p.sinta);
      if (a) d.akr = { nilai: a[1], lembaga: a[2], no: n && n[1], s_d: n && n[2], sinta: r && r[1] };
    });
    tryit(function () {
      var tel = H.match(/\(0\d{3}\)\s*[\d ]{6,}\d/), mail = H.match(/[\w.\-]+@uniku\.ac\.id/), wa = [], seen = {}, re = /WhatsApp\s*((?:\+62|0)[\d ]{8,}\d)/g;
      while ((m = re.exec(H))) if (!seen[m[1]]) { seen[m[1]] = 1; wa.push(m[1]); }
      var addr = H.match(p.addr), ig = H.match(/Instagram:?\s*([\w.]+)/i);
      if (tel || wa.length) d.kontak = { tel: tel && tel[0].trim(), mail: mail ? mail[0] : "mm@uniku.ac.id", wa: wa, addr: addr && addr[1], ig: ig && ig[1] };
    });
    tryit(function () {
      var core = between(T.program, p.core[0], p.core[1]); if (core.length) d.inti = core;
      var kon = between(T.program, p.conc[0], p.conc[1]); if (kon.length) d.konsentrasi = kon;
      var pil = between(T.program, p.elec[0], p.elec[1]); if (pil.length) d.pilihan = pil;
      m = G.match(p.sks); if (m) d.sks = m[1];
      m = G.match(p.kur); if (m) d.kur = m[1] + " " + m[2];
    });
    tryit(function () {
      var L = between(T.program, p.ta[0], p.ta[1]); if (!L.length) return;
      var items = [], req = "", intro = L[0];
      for (var i = 1; i < L.length; i++) {
        if (/^0?\d{1,2}$/.test(L[i]) && L[i + 1]) { items.push({ t: L[i + 1], d: L[i + 2] || "" }); i += 2; }
        else if (p.taReq.test(L[i])) req = L[i];
      }
      if (items.length) d.ta = { intro: intro, items: items, req: req };
    });
    tryit(function () {
      var news = [], re = /(\d{1,2} \w{3,9} \d{4})\s*·\s*([^\n]+)\n([^\n]+)/g, t = between(T.home, p.news[0], p.news[1]).join("\n");
      while ((m = re.exec(t)) && news.length < 3) news.push({ tgl: m[1], judul: m[3] });
      if (news.length) d.berita = news;
    });
    tryit(function () {
      var g = A.match(p.grad), gp = A.match(p.gpa), h = A.match(p.honor), j = P.match(p.jobs), l = P.match(p.lead);
      if (g || gp) d.alumni = { n: g && g[1], th: g && g[2], ipk: gp && gp[1], pujian: h && h[1], jobs: j && [j[1], j[2], j[3]], lead: l && [l[1], l[2]] };
    });
    return d;
  }

  function apply(d) {
    if (!d) return;
    var p = PAT[LANG], id = !EN, b = d.biaya, s = d.studi, k = d.kontak, a = d.akr, al = d.alumni;
    if (b) setA("biaya", (id ? "Biaya kuliah (UKT) MM UNIKU:" : "Tuition at MM UNIKU:") +
      "<ul><li><b>" + (id ? "Jalur RPL" : "RPL pathway") + "</b>: ± " + esc(p.cur(b.rpl)) + p.mon + (b.dRpl ? " (± " + esc(p.cur(b.dRpl)) + p.dayUnit + ")" : "") + "</li>" +
      "<li><b>" + (id ? "Jalur Reguler" : "Regular pathway") + "</b>: ± " + esc(p.cur(b.reg)) + p.mon + (b.dReg ? " (± " + esc(p.cur(b.dReg)) + p.dayUnit + ")" : "") + "</li></ul>" +
      (id ? "UKT RPL per semester ± <b>Rp5,8 juta</b>. Total biaya studi sampai lulus (brosur PMB): RPL <b>Rp21.550.000</b>, Reguler <b>Rp32.150.000</b>.<br>" : "RPL tuition per semester ± <b>IDR 5.8 million</b>. Total study cost until graduation (brochure): RPL <b>IDR 21,550,000</b>, Regular <b>IDR 32,150,000</b>.<br>") +
      (b.cicil ? esc(b.cicil) + "<br>" : "") + (b.note ? "<small>" + esc(b.note) + "</small>" : ""));
    if (s) {
      setA("lama", (id ? "Masa studi:" : "Study period:") + "<ul>" + (s.rpl ? "<li><b>RPL</b>: " + esc(s.rpl) + "</li>" : "") + (s.reg ? "<li><b>" + (id ? "Reguler" : "Regular") + "</b>: " + esc(s.reg) + "</li>" : "") + "</ul>");
      if (b) {
        setA("reguler", id
          ? "<b>Reguler</b>: untuk lulusan S1 semua bidang, masa studi " + esc(s.reg || "-") + ", UKT ± " + esc(p.cur(b.reg)) + "/bulan.<br><b>RPL</b>: syarat " + esc(s.syaratRpl || "pengalaman kerja") + ", masa studi " + esc(s.rpl || "-") + ", UKT ± " + esc(p.cur(b.rpl)) + "/bulan.<br>Keduanya kuliah hybrid (daring & luring)."
          : "<b>Regular</b>: for bachelor's graduates from any field, " + esc(s.reg || "-") + ", tuition ± " + esc(p.cur(b.reg)) + "/month.<br><b>RPL</b>: requires " + esc(s.syaratRpl || "work experience") + ", " + esc(s.rpl || "-") + ", tuition ± " + esc(p.cur(b.rpl)) + "/month.<br>Both use hybrid classes (online & on campus).");
        setA("rpl", (id ? "<b>RPL (Rekognisi Pembelajaran Lampau)</b> mengakui pengalaman kerja Anda secara akademik." : "<b>RPL (Recognition of Prior Learning)</b> academically recognizes your work experience.") +
          "<ul><li>" + (id ? "Masa studi" : "Study period") + ": <b>" + esc(s.rpl || "-") + "</b></li>" + (s.syaratRpl ? "<li>" + (id ? "Syarat" : "Requirement") + ": " + esc(s.syaratRpl) + "</li>" : "") +
          "<li>" + (id ? "UKT" : "Tuition") + ": ± " + esc(p.cur(b.rpl)) + p.mon + "</li></ul>");
      }
    }
    if (d.pmb) setA("jadwalpmb", (id ? "Jadwal PMB:" : "Admission schedule:") + "<ul>" + d.pmb.map(function (g) {
      return id ? "<li><b>Gelombang " + esc(g.n) + "</b>: daftar " + esc(g.daftar) + ", seleksi " + esc(g.seleksi) + ", pengumuman " + esc(g.umum) + ", registrasi " + esc(g.reg) + "</li>"
                : "<li><b>Wave " + esc(g.n) + "</b>: registration " + esc(g.daftar) + ", selection " + esc(g.seleksi) + ", announcement " + esc(g.umum) + ", enrollment " + esc(g.reg) + "</li>";
    }).join("") + "</ul>" + (d.pmbInfo ? "<small>" + (id ? "Info PMB" : "Admissions info") + ": " + esc(d.pmbInfo) + "</small>" : ""));
    if (d.syarat) setA("syarat", (id ? "Persyaratan pendaftaran:" : "Admission requirements:") + ul(d.syarat));
    if (d.fasilitas) setA("fasilitas", (id ? "Fasilitas:" : "Facilities:") + ul(d.fasilitas) + (id ? "Ditambah sistem pembelajaran terintegrasi: presensi daring, bimbingan via aplikasi, FRS/KRS online, serta materi dan RPS daring." : "Plus an integrated learning system: online attendance, app-based supervision, online course registration, and digital course materials."));
    if (d.kuliah) setA("jadwalkuliah", (id ? "Kuliah <b>hybrid di akhir pekan</b>, jadi bisa sambil bekerja:" : "<b>Weekend hybrid classes</b>, so you can keep working:") + ul(d.kuliah));
    if (a) setA("akreditasi", id
      ? "Prodi MM UNIKU terakreditasi <b>" + esc(a.nilai) + "</b> oleh <b>" + esc(a.lembaga) + "</b>" + (a.no ? " (No. " + esc(a.no) + ")" : "") + (a.s_d ? ", berlaku sampai " + esc(a.s_d) : "") + "." + (a.sinta ? "<br>MM berada di <b>peringkat " + esc(a.sinta) + " SINTA Score</b> prodi di UNIKU." : "") + "<br>Kampus Universitas Kuningan terakreditasi <b>Baik Sekali</b> oleh <b>BAN-PT</b>, berlaku sampai 3 Mei 2028.<br><a href='/berita/?baca=344' target='_blank' rel='noopener'>Lihat sertifikat LAMEMBA</a>"
      : "MM UNIKU is accredited <b>" + esc(a.nilai) + "</b> by <b>" + esc(a.lembaga) + "</b>" + (a.no ? " (No. " + esc(a.no) + ")" : "") + (a.s_d ? ", valid until " + esc(a.s_d) : "") + "." + (a.sinta ? "<br>MM is <b>ranked #" + esc(a.sinta) + " by SINTA Score</b> among UNIKU study programs." : "") + "<br>Universitas Kuningan as an institution is accredited <b>Excellent (Baik Sekali)</b> by <b>BAN-PT</b>, valid until 3 May 2028.<br><a href='/berita/?baca=344' target='_blank' rel='noopener'>See the LAMEMBA certificate</a>");
    if (k) {
      setA("kontak", (id ? "Magister Manajemen, Sekolah Pascasarjana UNIKU<br>" : "Master of Management, UNIKU Graduate School<br>") +
        (k.addr ? "📍 " + esc(k.addr) + "<br>" : "") + (k.tel ? "☎️ " + esc(k.tel) + "<br>" : "") +
        (k.mail ? "✉️ <a href='mailto:" + esc(k.mail) + "'>" + esc(k.mail) + "</a><br>" : "") +
        (k.wa.length ? "💬 WhatsApp " + k.wa.map(waLink).join(" · ") + "<br>" : "") +
        (id ? "📱 Medsos MM UNIKU: " : "📱 MM UNIKU social media: ") + "<a href='https://www.youtube.com/@MM_UNIKU' target='_blank' rel='noopener'>YouTube @MM_UNIKU</a> · <a href='https://www.instagram.com/mm_uniku/' target='_blank' rel='noopener'>Instagram @mm_uniku</a> · <a href='https://www.tiktok.com/@mm_uniku' target='_blank' rel='noopener'>TikTok @mm_uniku</a>");
      setA("daftar", (id ? "Pendaftaran dilakukan di " : "Apply online at ") + "<a href='https://pmb.uniku.ac.id' target='_blank' rel='noopener'>pmb.uniku.ac.id</a>." +
        (id ? "<br>Langkah lengkap (daftar, berkas, Evaluasi Diri RPL) ada di <a href='/penerimaan/#daftar'>Daftar dalam 3 langkah</a>." : "<br>All steps (register, documents, RPL Self-Evaluation) are in <a href='/en/admission/#daftar'>Apply in 3 steps</a>.") +
        (d.layanan ? "<br>" + (id ? "Layanan pendaftaran" : "Admissions service") + ": <b>" + esc(d.layanan) + "</b>." : "") +
        (k.wa.length ? "<br>" + (id ? "Konsultasi jalur Reguler atau RPL lewat WhatsApp " : "Ask about the Regular or RPL pathway on WhatsApp ") + k.wa.map(waLink).join(id ? " atau " : " or ") + "." : ""));
    }
    if (d.konsentrasi) {
      var items = [], kk = d.konsentrasi;
      for (var i = 0; i < kk.length; i++) { if (kk[i + 1] && kk[i + 1].indexOf("·") > -1) { items.push("<b>" + esc(kk[i]) + "</b>: " + esc(kk[i + 1].replace(/\s*·\s*/g, ", "))); i++; } else items.push(esc(kk[i])); }
      setA("konsentrasi", (id ? "Konsentrasi yang tersedia:" : "Available concentrations:") + "<ul><li>" + items.join("</li><li>") + "</li></ul>");
    }
    if (d.inti) setA("kurikulum", (id ? "Kurikulum <b>" : "The <b>") + esc(d.kur || "") + "</b>" + (id ? "" : " curriculum") + (d.sks ? (id ? ", total <b>" + esc(d.sks) + " SKS</b>" : ", <b>" + esc(d.sks) + " credits</b>") : "") + (id ? ". Mata kuliah inti:" : ". Core courses:") + ul(d.inti) + (d.pilihan ? (id ? "Mata kuliah pilihan: " : "Electives: ") + esc(d.pilihan.join(", ")) + "." : ""));
    if (d.ta) setA("tugasakhir", (id ? "Tidak harus tesis. " : "A thesis isn't required. ") + esc(d.ta.intro) + "<ol>" + d.ta.items.map(function (x) { return "<li><b>" + esc(x.t) + "</b>: " + esc(x.d) + "</li>"; }).join("") + "</ol>" + (d.ta.req ? "<small>" + esc(d.ta.req) + "</small>" : ""));
    if (al && al.n) setA("alumni", id
      ? "<b>" + esc(al.n) + " lulusan</b>" + (al.th ? " (" + esc(al.th) + ")" : "") + (al.ipk ? " dengan IPK rata-rata <b>" + esc(al.ipk) + "</b>" : "") + (al.pujian ? ", dan " + esc(al.pujian) + " berpredikat Sangat Memuaskan atau Pujian" : "") + "." +
        (al.jobs ? "<br>Bidang kerja: manajer profesional " + esc(al.jobs[0]) + "%, pendidik " + esc(al.jobs[1]) + "%, wirausaha " + esc(al.jobs[2]) + "%." : "") +
        (al.lead ? "<br>" + esc(al.lead[0]) + " alumni kini di posisi pimpinan dan " + esc(al.lead[1]) + " alumni memiliki usaha sendiri." : "") +
        "<br>Survei akreditasi 2025: <b>91,2%</b> pengguna lulusan sangat puas; 34 dari 34 alumni terlacak bekerja sesuai profil lulusan. <a href='/alumni/#mutu-lulusan' target='_blank' rel='noopener'>Lihat datanya</a>"
      : "<b>" + esc(al.n) + " graduates</b>" + (al.th ? " (" + esc(al.th) + ")" : "") + (al.ipk ? " with an average GPA of <b>" + esc(al.ipk.replace(",", ".")) + "</b>" : "") + (al.pujian ? ", and " + esc(al.pujian) + " graduated Very Satisfactory or With Honors" : "") + "." +
        (al.jobs ? "<br>Careers: professional managers " + esc(al.jobs[0]) + "%, educators " + esc(al.jobs[1]) + "%, entrepreneurs " + esc(al.jobs[2]) + "%." : "") +
        (al.lead ? "<br>" + esc(al.lead[0]) + " alumni now hold leadership positions and " + esc(al.lead[1]) + " own their own business." : "") +
        "<br>2025 accreditation survey: <b>91.2%</b> of employers very satisfied; all 34 traced alumni work in roles matching the graduate profile. <a href='/en/alumni/#mutu-lulusan' target='_blank' rel='noopener'>See the data</a>");
    if (d.berita) setA("berita", (id ? "Berita terbaru dari MM UNIKU:" : "Latest news from MM UNIKU:") + "<ul>" + d.berita.map(function (n) { return "<li><b>" + esc(n.tgl) + "</b>: " + esc(n.judul) + "</li>"; }).join("") + "</ul>" +
      (id ? "Selengkapnya di <a href='/berita/' target='_blank' rel='noopener'>mm.uniku.ac.id/berita</a>." : "More at <a href='/en/news/' target='_blank' rel='noopener'>mm.uniku.ac.id/en/news</a>."));
  }

  var API = window.MMHelper = { lang: LANG, data: null, faq: FAQ, extract: extract, apply: apply, pageText: pageText };
  function publish(d) {
    API.data = d;
    try { document.dispatchEvent(new CustomEvent("mmh:data", { detail: d })); } catch (e) { }
  }

  function sync() {
    var cached = null;
    try { cached = JSON.parse(localStorage.getItem(CACHE_KEY) || "null"); } catch (e) { }
    if (cached && cached.d) { apply(cached.d); publish(cached.d); }
    if (cached && Date.now() - cached.t < CACHE_MS) return Promise.resolve(cached.d);
    var T = {};
    return Promise.all(Object.keys(PAGES).map(function (k) {
      return fetch(SRC + PAGES[k], { credentials: "omit" }).then(function (r) { if (!r.ok) throw 0; return r.text(); })
        .then(function (h) { T[k] = pageText(h); }).catch(function () { T[k] = ""; });
    })).then(function () {
      var d = extract(T);
      if (Object.keys(d).length) {
        apply(d); publish(d);
        try { localStorage.setItem(CACHE_KEY, JSON.stringify({ t: Date.now(), d: d })); } catch (e) { }
      }
      return d;
    });
  }
  API.sync = function () { try { localStorage.removeItem(CACHE_KEY); } catch (e) { } return sync(); };

  var CHIPS = ["biaya", "rpl", "syarat", "jadwalpmb", "jadwalkuliah", "kurikulum", "tugasakhir", "dosen", "alumni", "kerjasama", "berita", "kontak"];
  var CHIP_LABEL = EN
    ? { biaya: "💰 Tuition", biayatotal: "🧾 Total cost", rpl: "⚡ RPL, 1 year", berkasrpl: "📝 RPL forms", evaluasidiri: "✅ Self-evaluation", privasi: "🔒 Privacy", syarat: "📋 Requirements", jadwalpmb: "📅 Admission dates", jadwalkuliah: "🕒 Class schedule", kurikulum: "📚 Curriculum", tugasakhir: "🎓 Final project", dosen: "👩‍🏫 Lecturers", alumni: "📈 Alumni", kerjasama: "🌏 Partnerships", berita: "📰 Latest news", kontak: "📞 Contact" }
    : { biaya: "💰 Biaya kuliah", biayatotal: "🧾 Total biaya", rpl: "⚡ RPL 1 tahun", berkasrpl: "📝 Formulir RPL", evaluasidiri: "✅ Evaluasi Diri", privasi: "🔒 Privasi", syarat: "📋 Syarat daftar", jadwalpmb: "📅 Jadwal PMB", jadwalkuliah: "🕒 Jadwal kuliah", kurikulum: "📚 Kurikulum", tugasakhir: "🎓 Tugas akhir", dosen: "👩‍🏫 Dosen", alumni: "📈 Alumni", kerjasama: "🌏 Kerja sama", berita: "📰 Berita terbaru", kontak: "📞 Kontak" };
  var GREETS = EN ? ["hi", "hello", "hey", "good morning", "good afternoon", "good evening"] : ["halo", "hai", "hi", "hello", "assalamualaikum", "pagi", "siang", "sore", "malam", "permisi"];
  var THANKS = EN ? ["thanks", "thank you", "thx", "cheers"] : ["terima kasih", "makasih", "thanks", "trims", "thx", "nuhun"];

  function norm(s) { return " " + s.toLowerCase().replace(/[’']/g, "").replace(/[^a-z0-9.\- ]+/g, " ").replace(/\s+/g, " ").trim() + " "; }
  function has(t, w) { return t.indexOf(" " + w + " ") > -1 || (!EN && t.indexOf(" " + w + "nya ") > -1) || (EN && t.indexOf(" " + w + "s ") > -1); }
  // ---------------- OBROLAN SANTAI (pertanyaan iseng) ----------------
  // Jawaban ramah dan sedikit jenaka, lalu diarahkan kembali ke info MM. Tidak memuat angka/fakta
  // institusi baru: fakta tetap diambil dari FAQ. go = topik yang ditawarkan sebagai tombol.
  var LOG = (me && me.getAttribute("data-log")) || "";
  var MEM_KEY = "mmh-me";
  var ME = (function () { try { return JSON.parse(localStorage.getItem(MEM_KEY)) || {}; } catch (e) { return {}; } })();
  function remember() { try { localStorage.setItem(MEM_KEY, JSON.stringify(ME)); } catch (e) { } }
  function nm(pre) { return ME.name ? pre + esc(ME.name) : ""; }
  var CRISIS = EN ? /\b(suicide|kill myself|end my life|want to die|self harm)\b/ : /(bunuh diri|ingin mati|pengen mati|pingin mati|mau mati aja|akhiri hidup|mengakhiri hidup|menyakiti diri)/;
  var CRISIS_A = EN
    ? "I'm really sorry you're feeling this way. You don't have to carry it alone. Please reach out to someone you trust, or in Indonesia call the mental health line <b>119 ext. 8</b> (SEJIWA). If you're in immediate danger, call <b>112</b>. 💛"
    : "Saya ikut sedih Anda sedang merasa seberat ini. Anda tidak harus menanggungnya sendirian. Cobalah bicara dengan orang yang Anda percaya, atau hubungi layanan kesehatan jiwa <b>119 ext. 8</b> (SEJIWA). Bila dalam bahaya, segera hubungi <b>112</b>. 💛";
  var SMALL = EN ? [
    { re: /\b(who are you|what are you|your name|are you (a )?(bot|robot|ai|human|real))\b/, a: ["I'm <b>Kang Emem</b>, the virtual assistant of MM UNIKU. Not human, but I know our admission brochure by heart 😄", "Beep boop 🤖 I'm Kang Emem. No coffee breaks, no days off, just answers about the Master of Management program."], go: ["biaya", "rpl"] },
    { re: /\b(how are you|how r u|hows it going|whats up|wassup)\b/, a: ["Battery at 100% and ready to help ⚡ How about you? Planning your master's?", "Great, thanks for asking! Even better if I can help you plan your next degree 😊"], go: ["rpl", "jadwalkuliah"] },
    { re: /\b(joke|jokes|funny|make me laugh|pun)\b/, a: ["What's the difference between a strategic plan and an ex? The plan gets reviewed every year. The ex just stays in the past 😄", "A good manager is like Wi-Fi: you barely notice them, but everyone feels connected 📶", "Why do MM students love SWOT? It's the only analysis where admitting weaknesses earns you points 😎"], go: ["kurikulum"] },
    { re: /\b(love|single|girlfriend|boyfriend|crush|date me|marry)\b/, a: ["My heart belongs to the admission brochure 💛 But many students do find great (business) partners in class!", "I'm in a committed relationship with our FAQ 😄 Want to meet it?"], go: ["alumni", "kerjasama"] },
    { re: /\b(tired|stress|stressed|bored|sad|burnout|exhausted)\b/, a: ["Sending a virtual coffee ☕ Small steps still count. Whenever you're ready, I'm here to help plan yours.", "Take a breath 🌿 Many of our students work full-time too, which is why classes are on weekends."], go: ["jadwalkuliah"] },
    { re: /\b(motivation|motivate|inspire|quote)\b/, a: ["Strategy without action is a daydream. Action without strategy is a nightmare. Let's do both 💪", "Your future self will thank you for the decision you make today ✨"], go: ["rpl", "syarat"] },
    { re: /\b(smart|clever|genius|awesome|cool|great job|good bot)\b/, a: ["Thank you! 😊 I'm still learning. The really smart move is investing in yourself.", "Aww, I'm blushing in binary 🤖💛"] },
    { re: /\b(stupid|dumb|useless|bad bot|idiot)\b/, a: ["Sorry if I missed the mark 🙏 I'm still learning" + (LOG ? ", and this has been noted so I can do better" : "") + ". You can also reach our team on WhatsApp " + wa(WA1, "+62 877 2355 5665") + "."] },
    { re: /\b(haha+|hehe+|lol|lmao|rofl)\b/, a: ["😄😄", "Glad I made you smile! Anything else you'd like to know?"] },
    { re: /^ (test|testing|ping|tes) $/, a: ["Loud and clear 📡 What would you like to know about MM UNIKU?"] },
    { re: /\b(weather|rain|hot|cold)\b/, a: ["I live on a server, so it's always nice and cool ❄️ Kuningan itself is known for its fresh air at the foot of Mount Ciremai 🏔️"] },
    { re: /\b(hungry|food|eat|coffee|lunch|dinner)\b/, a: ["If you visit Kuningan, try the famous <i>tape ketan</i> 😋 Food for the stomach first, then food for thought!"], go: ["kontak"] },
    { re: /\b(what can you do|help me|features|menu)\b/, a: ["I can answer questions about tuition, admission, schedules, curriculum, lecturers, alumni, partnerships, and the latest news. Pick a topic:"], all: true },
    { re: /\b(bye|goodbye|see you|see ya|good night)\b/, a: ["See you! Good luck with your plans 👋", "Bye for now! I'm here 24/7 whenever you need me 😊"] },
    { re: /^ (ok|okay|sure|cool|nice|great|alright) $/, a: ["👍 Anything else?", "Great! Feel free to ask anything else 😊"] }
  ] : [
    { re: /(kamu|anda|kau|lu|lo|elu|kakak|kak|min|mimin) (siapa|itu apa|robot|bot|ai|manusia|asli)|siapa (kamu|anda|kau|lu|lo|elu|nama ?mu|namamu)|nama (kamu|mu|anda)|namamu/, a: ["Saya <b>Kang Emem</b>, asisten virtual Magister Manajemen UNIKU. Bukan manusia, tapi brosur PMB sudah saya hafal di luar kepala 😄", "Bip bup 🤖 Saya Kang Emem. Tidak perlu ngopi, tidak kenal libur, siap menjawab seputar kuliah MM kapan saja."], go: ["biaya", "rpl"] },
    { re: /(apa kabar|gimana kabar|bagaimana kabar|kabarnya gimana|kabar baik|kumaha damang|damang)/, a: ["Alhamdulillah sehat, baterai 100% ⚡ Bagaimana dengan Anda? Sedang merencanakan S2?", "Kabar baik! Apalagi kalau bisa bantu Anda menyiapkan kuliah magister 😊"], go: ["rpl", "jadwalkuliah"] },
    { re: /(lelucon|lucu|jokes?|lawak|ngelawak|candaan|receh|tebak tebakan|tebakan|ngebanyol|hibur)/, a: ["Apa bedanya rencana strategis dengan mantan? Rencana strategis dievaluasi tiap tahun, mantan cukup dikenang 😄", "Manajer yang baik itu seperti Wi-Fi: jarang kelihatan, tapi semua merasa terhubung 📶", "Kenapa mahasiswa MM suka analisis SWOT? Karena cuma di situ mengakui kelemahan justru dapat nilai 😎", "Tebak-tebakan: manajer apa yang paling sabar? Manajer antrean... eh, manajer risiko, karena selalu siap dengan kemungkinan terburuk 😅"], go: ["kurikulum"] },
    { re: /(bisa (tambah|makin|jadi) pinta?r|kamu belajar|belajar apa kamu|kamu bisa belajar|kamu makin pinta?r|kok bisa pinta?r)/, a: ["Bisa dong! 🤓 Setiap percakapan (tanpa identitas) ditinjau tim setiap minggu, lalu saya diajari jawaban yang lebih pas. Jadi makin sering ditanya, makin pintar. Mau coba tanya soal kuliah MM?"], go: ["biaya", "rpl"], pri: true },
    { re: /(catat mulu|catat terus|dicatat mulu|dicatat terus|nyatet mulu)/, a: ["Hehe, maaf ya kalau terdengar berulang 😅 Saya mencatat supaya tim bisa mengajari saya jawaban yang lebih pas. Sekarang, ada yang bisa saya bantu?"], all: true, pri: true },
    { re: /(kan ada kamu|kenapa (tanya|nanya) tim|ngapain (tanya|nanya) tim|kok (suruh )?(tanya|nanya) tim)/, a: ["Betul, saya siap bantu 24 jam 😊 Tapi untuk hal yang belum ada di data saya, tim PMB lebih tahu, karena saya tidak mau mengarang jawaban. Coba tanyakan lagi dengan kalimat lain, atau pilih topik:"], all: true, pri: true },
    { re: /(kok kamu yang malu|kenapa kamu malu|kamu malu)/, a: ["Hehe, iya ya 😅 Maksud saya, saya ikut senang. Yang keren tetap Anda! Ada yang ingin ditanyakan tentang MM?"] },
    { pri: true, re: /^ (nah )?(bagus|bagus ini|nah bagus|mantap|sip|oke bagus|nah gitu|nah ini) $/, a: ["Siap, terima kasih! 😊 Ada lagi yang ingin ditanyakan?"] },
    { pri: true, re: /(kiamat|akhir zaman|hari akhir)/, a: ["Wah, itu di luar jadwal PMB saya 😄 Yang pasti, jadwal pendaftaran MM bisa saya bantu. Mau lihat?"], go: ["jadwalpmb"] },
    { re: /(\w{1,4})\1{4,}|\b\w{25,}\b/, a: ["Sepertinya keyboardnya kepencet 😄 Silakan ketik pertanyaan Anda, atau pilih topik di bawah."], all: true },
    { re: /(lirik|lagu|nyanyi)/, a: ["Saya belum bisa membuat lirik lagu 🎵 Tapi kalau pantun, saya jago! Ketik \"pantun dong\", atau tanya seputar MM UNIKU."] },
    { re: /^ (waduh|wow|wah|woah|astaga|hmm+|apa ya|gimana ya|bingung|wkwk+|haha+|hehe+) $/, a: ["Hehe 😄 Ada yang bisa saya bantu? Pilih topik di bawah atau ketik pertanyaan Anda."], all: true },
    { re: /^ saya (apa|siapa) $/, a: ["Anda calon manajer hebat, tentu 😄 Kalau mau saya ingat nama Anda, ketik \"nama saya ...\"."] },
    { re: /(sarapan|makan siang|udah makan|sudah makan|makan apa)/, a: ["Saya cukup sarapan listrik dan pertanyaan Anda ⚡😄 Kalau Anda, jangan lupa makan ya. Habis itu, mau tanya soal MM?"] },
    { re: /(ingat siapa saya|ingat saya|masih ingat)/, a: ["Kalau Anda pernah memperkenalkan nama di sini, saya ingat 😊 Kalau belum, ketik saja \"nama saya ...\" supaya saya hafal."] },
    { re: /(asyik banget|asik banget|seru juga|lucu juga|kocak)/, a: ["Hehe, terima kasih 😄 Saya terus belajar biar makin asyik. Kalau ada jawaban yang belum pas, tulis saja dengan kalimat lain ya."] },
    { re: /(buah apa|buah buah apa|hewan apa|binatang apa|sayur apa|kenapa ayam|tebak tebakan|tebakan dong|main tebak)/, a: ["Wah, tebak-tebakan! Saya angkat tangan dulu 😅 Apa jawabannya? Gantian ya: <b>manajer apa yang paling sabar?</b> Manajer risiko, karena selalu siap menghadapi kemungkinan terburuk 😄", "Hmm, saya menyerah 🙈 Kasih tahu jawabannya dong! Gantian: <b>kenapa mahasiswa MM jago main catur?</b> Karena tiap langkah selalu pakai strategi ♟️😄"] },
    { re: /^ (bosan|bosen|bosan ah|bosen ah|bete|gabut|suntuk) $/, a: ["Bosan? Sini saya hibur 😄 Mau pantun, tebak-tebakan, lelucon manajemen, atau main game MM 3 menit?", "Gabut ya? Coba ketik \"pantun dong\" atau \"lelucon dong\", atau main game MM sebentar 🎮"], go: ["game"] },
    { pri: true, re: /(pantun)/, a: ["Buah mangga buah kedondong,<br>Dimakan sambil duduk di taman.<br>Ayo daftar MM dong,<br>Biar jadi manajer idaman 😄", "Pergi ke Kuningan naik delman,<br>Pulangnya bawa tape ketan.<br>Ingin karier makin mapan,<br>Kuliah MM jangan ditahan-tahan 🎓", "Ke pasar beli kain batik,<br>Pulangnya mampir minum kopi.<br>Ilmu manajemen sungguh menarik,<br>Bikin karier makin berseri ✨", "Burung pipit terbang ke dahan,<br>Hinggap sebentar di pohon jati.<br>Kuliah sambil kerja bukan beban,<br>Akhir pekan belajar, hari kerja berbakti 💼", "Air jernih di Telaga Remis,<br>Ikan berenang di sela batu.<br>Kalau ingin jadi manajer yang strategis,<br>Ayo ke MM UNIKU 😄"], go: ["syarat", "jadwalpmb"] },
    { re: /(jomblo|jomlo|pacar|gebetan|jodoh|cinta|sayang kamu|naksir|baper|kangen|mantan|nikah sama|pdkt|taaruf)/, a: ["Hati saya sudah terpaut pada brosur PMB 💛 Tapi tenang, di kelas MM banyak yang ketemu relasi baru, minimal relasi bisnis 😄", "Status saya: setia pada FAQ 😄 Kalau Anda, mau setia pada rencana karier? Saya bantu mulai dari sini."], go: ["alumni", "kerjasama"] },
    { re: /(capek|cape|lelah|stres|stress|pusing|galau|sedih|bosan|bosen|bete|suntuk|mumet|burnout|overthinking)/, a: ["Kirim kopi virtual dulu ☕ Langkah kecil tetap langkah maju. Kalau sudah siap, saya bantu susun rencana studinya.", "Tarik napas dulu 🌿 Banyak mahasiswa MM juga sambil bekerja, makanya kuliahnya di akhir pekan. Pelan-pelan, pasti bisa."], go: ["jadwalkuliah"] },
    { re: /(motivasi|semangat|kata bijak|quotes?|inspirasi|nasihat|nasehat)/, a: ["Strategi tanpa aksi itu lamunan, aksi tanpa strategi itu kebingungan. Ayo lakukan keduanya 💪", "Diri Anda lima tahun lagi akan berterima kasih atas keputusan yang Anda ambil hari ini ✨", "Gelar bukan tujuan akhir, tapi kunci untuk membuka lebih banyak pintu. Semangat! 🔑"], go: ["rpl", "syarat"] },
    { re: /(pinter|pintar|cerdas|hebat|keren|mantul|jenius|canggih|kamu baik)/, a: ["Terima kasih! 😊 Saya masih terus belajar. Yang keren itu Anda, mau terus meningkatkan diri.", "Wah, jadi malu dalam bahasa biner 🤖💛"] },
    { re: /(kamu (gak|ga|nggak|tidak|gk|enggak) bisa|percuma|gini terus|gitu terus|kecewa|ga membantu|gak membantu|tidak membantu|nggak nyambung|gak nyambung|ga nyambung|gk nyambung|tidak nyambung|teu nyambung|ditanya serius|serius dong|serius atuh|cupu|parah|yang serius|jawab yang bener|jawab yang benar|garing|lemah|gak jelas|ga jelas|nggak jelas|gk jelas|tidak jelas|teu jelas|catat mulu|nyatet mulu|catat terus|dicatat terus|jawabannya gitu|jawaban gini)/, a: ["Maaf, jawaban saya tadi belum pas 🙏 Saya masih belajar" + (LOG ? ", dan percakapan ini sudah tercatat untuk perbaikan" : "") + ". Coba ceritakan kebutuhan Anda dengan kalimat lain, pilih topik di bawah, atau isi formulir <a href='/penerimaan/#kontak'>Konsultasi PMB</a> supaya tim kami menjawab langsung lewat WhatsApp " + wa(WA1, "0877 2355 5665") + "."], all: true, pri: true },
    { re: /((kenapa|ngapain|kok) (harus |suruh |disuruh |malah )?(tanya|nanya|hubungi|ke|chat|wa) (ke )?tim|kan ada kamu|kamu aja yang jawab|jawab sendiri)/, a: ["Betul, sebagian besar pertanyaan bisa langsung saya jawab di sini 😊 Saya hanya menyarankan tim PMB untuk hal yang perlu dicek per orang, misalnya kelayakan jalur RPL, kelengkapan berkas, atau kepastian biaya per gelombang. Selain itu, silakan tanya saya saja:"], all: true, pri: true },
    { re: /(buah buah apa|buah apa yang|sayur apa yang|hewan apa yang|binatang apa yang|ikan apa yang)/, a: ["Wah, tebak-tebakan! 😄 Saya menyerah, apa jawabannya? Gantian ya: mahasiswa apa yang paling rajin? Mahasiswa MM, kuliahnya sampai akhir pekan 😎"], go: ["jadwalkuliah"], pri: true },
    { re: /(khas kuningan|kuliner kuningan|oleh oleh kuningan|oleh oleh khas|makanan khas|makanan kuningan|jajanan kuningan)/, a: ["Kuningan terkenal dengan <i>tape ketan</i> yang dibungkus daun jambu dan <i>kue gapit</i> yang renyah 😋 Cocok jadi oleh-oleh sepulang kuliah akhir pekan."], go: ["jadwalkuliah", "kontak"], pri: true },
    { re: /(saran|kasih masukan|minta masukan|rekomendasiin|sebaiknya (saya|aku) pilih|cocok (yang|mana)|bingung pilih|enaknya pilih)/, a: ["Dengan senang hati! Biar sarannya pas, boleh tahu dulu: <b>sudah berapa tahun Anda bekerja?</b> 😊"], ask: "lamakerja", pri: true },
    { re: /(dongo|belegug|bodoh|bego|goblok|tolol|oon|payah|jelek|ga guna|gak guna|nggak guna|ngaco|lemot)/, a: ["Maaf kalau jawaban saya belum pas 🙏 Saya masih belajar" + (LOG ? ", dan ini sudah saya catat supaya lain kali lebih baik" : "") + ". Anda juga bisa langsung tanya tim kami lewat WhatsApp " + wa(WA1, "0877 2355 5665") + "."] },
    { re: /(wkwk|haha|hehe|hihi|xixi|awok|lol)/, a: ["😄😄 Senang bisa bikin senyum. Ada yang ingin ditanyakan lagi?", "Hehe 😁 Kalau sudah puas ketawa, yuk lanjut cari info kuliah."] },
    { re: /^ (tes|test|testing|cek|ping|p) $/, a: ["Masuk! Sinyal aman 📡 Mau tanya apa tentang MM UNIKU?"] },
    { re: /(cuaca|hujan|panas banget|dingin|gerah)/, a: ["Saya tinggal di server, jadi cuacanya selalu sejuk ❄️ Kuningan sendiri terkenal berudara segar di kaki Gunung Ciremai 🏔️"] },
    { re: /(lapar|laper|makan|kuliner|oleh oleh|jajan|khas kuningan)/, a: ["Kalau main ke Kuningan, cobalah <i>tape ketan</i> khasnya 😋 Untuk rekomendasi tempat makan, warga Kuningan paling tahu. Isi perut dulu, baru isi kepala!"], go: ["kontak"] },
    { re: /(ngopi|kopi)/, a: ["Ngopi dulu biar fokus ☕ Sambil ngopi, mau saya ceritakan soal jadwal kuliahnya?"], go: ["jadwalkuliah"] },
    { re: /(apa yang bisa dibantu|bisa dibantu apa|bisa bantu apa aja|bisa apa|bisa bantu apa|fitur|kamu tahu apa|help|bantuan)/, a: ["Saya bisa menjawab soal biaya, pendaftaran, jalur RPL, jadwal, kurikulum, dosen, alumni, kerja sama, sampai berita terbaru. Silakan pilih:"], all: true },
    { re: /(dadah|bye|sampai jumpa|sampai ketemu|selamat tinggal|pamit|daah)/, a: ["Terima kasih sudah berkunjung ke Helpdesk Magister Manajemen UNIKU. Semoga percakapan ini membantu Anda menemukan langkah berikutnya dalam perjalanan pendidikan dan karier. Kami tunggu kesempatan untuk bertemu Anda di lingkungan akademik Magister Manajemen Universitas Kuningan! 👋", "Sampai jumpa! Semoga lancar rencana studinya 👋", "Dadah! Saya siaga 24 jam kalau Anda butuh lagi 😊"] },
    { re: /^ (ok|oke|okay|okey|sip|siap|mantap|baik|noted|oh gitu|gitu ya|ya|iya) $/, a: ["Siap 👍 Ada lagi yang ingin ditanyakan?", "Oke! Jangan sungkan bertanya lagi ya 😊"] },
    { re: /^ (tolong|info|info dong|informasi|minta info|bantu|bantuin|bantu dong|tanya|mau tanya|nanya|mau nanya|permisi mau tanya) $/, a: ["Siap membantu! 😊 Mau info tentang apa? Silakan pilih topik, atau ketik pertanyaan Anda:"], all: true },
    { re: /(politik|pilpres|pilkada|capres|partai|presiden|pemilu)/, a: ["Untuk urusan politik saya netral 😊 Tapi kalau soal strategi organisasi, itu memang dipelajari di MM!"], go: ["kurikulum"] },
    { re: /(kamu tinggal|rumah kamu|kamu dimana|kamu di mana|alamat kamu)/, a: ["Saya tinggal di website mm.uniku.ac.id 😄 Kalau kampusnya, ini alamat dan kontaknya:"], go: ["kontak"] },
    { re: /(bahasa sunda|basa sunda|nyunda|urang sunda|ngomong sunda)/, a: ["Punten, sakedik-sakedik mah tiasa 😄 Kuningan kan tanah Sunda. Tapi supados jelas, abdi ngawaler nganggo bahasa Indonesia nya. Bade naros naon ngeunaan MM UNIKU?"], go: ["biaya", "jadwalkuliah"] },
    { re: /(umur ?mu|umur kamu|usia kamu|usiamu|kamu umur)/, a: ["Saya masih sangat muda, lahir bersama website baru MM UNIKU 🎂 Kalau soal syarat pendaftaran, ini infonya:"], go: ["syarat"] }
  ];
  var UNKNOWN = [UI.unknown].concat(!LOG ? [] : EN ? [
    "Hmm, that one's outside my expertise 😅 I'm a specialist in all things MM UNIKU. I've noted your question so I can learn it. Meanwhile, try a topic below or ask our team on WhatsApp " + wa(WA1, "+62 877 2355 5665") + "."
  ] : [
    "Wah, yang ini di luar keahlian saya 😅 Saya spesialis urusan MM UNIKU. Pertanyaan Anda sudah saya catat supaya saya bisa belajar. Sementara itu, coba topik di bawah atau tanya tim kami lewat WhatsApp " + wa(WA1, "0877 2355 5665") + ".",
    "Pertanyaan bagus, tapi jawabannya belum ada di kepala saya 🤔 Saya catat dulu ya, biar makin pintar. Atau langsung tanya tim PMB lewat WhatsApp " + wa(WA1, "0877 2355 5665") + "."
  ]);
  var lastPick = {};
  function pick(arr, key) {
    if (arr.length < 2) return arr[0];
    var i; do { i = Math.floor(Math.random() * arr.length); } while (i === lastPick[key]);
    lastPick[key] = i; return arr[i];
  }
  // Hitungan sederhana, jam, dan kenalan nama
  function quick(raw, t) {
    var m = raw.replace(/,/g, ".").match(/^\s*(?:berapa|hitung|what is|whats|calculate)?\s*(-?\d+(?:\.\d+)?)\s*([+\-x×*\/:])\s*(-?\d+(?:\.\d+)?)\s*\??\s*$/i);
    if (m) {
      var a = +m[1], b = +m[3], o = m[2], r = o === "+" ? a + b : o === "-" ? a - b : /[x×*]/.test(o) ? a * b : (b === 0 ? null : a / b);
      if (r === null) return EN ? "Dividing by zero? Even my CPU refuses 😅" : "Dibagi nol? CPU saya langsung angkat tangan 😅";
      r = Math.round(r * 1e6) / 1e6;
      return (EN ? "That's <b>" + r + "</b> 🧮 Numbers are easy. Planning your career takes a bit more strategy, and I can help with that too!" : "Hasilnya <b>" + String(r).replace(".", ",") + "</b> 🧮 Kalau hitungan biaya kuliah, pilih topik Biaya ya!");
    }
    if (EN ? /\b(what time is it|current time|time now|what day is (it )?today|todays date)\b/.test(t) : /(jam berapa sekarang|sekarang jam berapa|hari ini hari apa|tanggal berapa sekarang|sekarang tanggal|tanggal hari ini)/.test(t)) {
      var d = new Date();
      return (EN ? "It's " : "Sekarang ") + "<b>" + d.toLocaleString(EN ? "en-GB" : "id-ID", { weekday: "long", day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" }) + "</b> " + (EN ? "on your device ⏰" : "menurut perangkat Anda ⏰");
    }
    var n = raw.match(/^\s*(?:halo|hai|hi|hallo|assalamualaikum)[,!.\s]+(?:saya|aku|nama saya)\s+([a-z][a-z'\-]{1,19})(?:\s+[a-z][a-z'\-]{1,19})?\s*[.!]?\s*$/i) || raw.match(EN ? /\b(?:my name is|call me)\s+([a-z][a-z'\-]{1,19})\s*[.!]?\s*$/i : /\b(?:nama (?:saya|aku|gue|gw)(?: adalah)?|panggil (?:saya|aku)|kenalin(?:,)? (?:saya|aku))\s+([a-z][a-z'\-]{1,19})\s*[.!]?\s*$/i);
    if (n) {
      var w = n[1].toLowerCase();
      var notName = EN ? /^(a|an|the|not|so|fine|good|ok|here|interested|looking|working|student|from|in)$/ : /^(mau|ingin|tanya|bertanya|mahasiswa|dosen|alumni|tertarik|bingung|dari|di|sudah|belum|lagi|sedang|kerja|bekerja|ok|oke|baik|ya|tidak|nggak|gak|bisa|juga|cuma|hanya|minta|perlu|butuh|senang|capek|lelah|lapar|pusing|guru|pns|asn|karyawan|pengusaha|dokter|perawat|calon|ibu|bapak|pak|bu|orang|lulusan|pegawai|staf|staff|dari|baru|bosan|bingung)$/;
      if (!notName.test(w)) {
        ME.name = w.charAt(0).toUpperCase() + w.slice(1); remember();
        return EN ? "Nice to meet you, <b>" + esc(ME.name) + "</b>! 🤝 I'll remember that. What would you like to know?" : "Senang berkenalan, <b>" + esc(ME.name) + "</b>! 🤝 Nama Anda saya ingat ya. Ada yang ingin ditanyakan?";
      }
    }
    return null;
  }
  // Toleransi salah ketik ringan: "biyaya", "pendaftran", "kurikulm"
  function near(a, b) {
    if (Math.abs(a.length - b.length) > 1) return false;
    var i = 0, j = 0, e = 0;
    while (i < a.length && j < b.length) {
      if (a[i] === b[j]) { i++; j++; continue; }
      if (++e > 1) return false;
      if (a.length > b.length) i++; else if (b.length > a.length) j++; else { i++; j++; }
    }
    return e + (a.length - i) + (b.length - j) <= 1;
  }
  function scoreFaq(t) {
    var toks = t.trim().split(" "), best = null, bestScore = 0;
    FAQ.forEach(function (f) {
      var s = 0;
      f.k.forEach(function (w) {
        if (has(t, w)) s += w.split(" ").length * 2 + (w.length > 5 ? 1 : 0);
        else if (w.length >= 5 && w.indexOf(" ") < 0 && toks.some(function (x) { return x.length >= 5 && near(x, w); })) s += 1.5;
      });
      if (s > bestScore) { bestScore = s; best = f; }
    });
    return { f: best, s: bestScore };
  }
  // ---------------- KNOWLEDGE BASE 250 TANYA-JAWAB (mm-kb.js) ----------------
  // Pencocokan berdasarkan maksud: kata dinormalkan (singkatan, typo ringan, akhiran -nya),
  // dibobot menurut kekhasannya, lalu dibandingkan dengan contoh pertanyaan dan variasinya.
  var SLANG = { gk: "tidak", ga: "tidak", gak: "tidak", nggak: "tidak", enggak: "tidak", ngga: "tidak", tdk: "tidak", g: "tidak",
    yg: "yang", sy: "saya", aku: "saya", gue: "saya", gw: "saya", dgn: "dengan", brp: "berapa", kpn: "kapan", gmn: "bagaimana",
    knp: "kenapa", napa: "kenapa", mengapa: "kenapa", mhs: "mahasiswa", utk: "untuk", bs: "bisa", jd: "jadi", krn: "karena",
    udh: "sudah", udah: "sudah", dah: "sudah", blm: "belum", bgt: "banget", pengen: "ingin", pingin: "ingin", pgn: "ingin",
    emang: "memang", taun: "tahun", thn: "tahun", gantiin: "menggantikan", gantikan: "menggantikan", ganti: "menggantikan", gimana: "bagaimana", kuliahnya: "kuliah", magister: "s2", pascasarjana: "s2", duit: "uang", mrh: "murah",
    bayarnya: "bayar", ukt: "biaya", spp: "biaya", harga: "biaya", kerjaan: "kerja", bekerja: "kerja", pinter: "pintar",
    cewek: "perempuan", cowok: "laki", tesisnya: "tesis", dosennya: "dosen", gelarnya: "gelar", kampusnya: "kampus" };
  var KSTOP = null;
  var SOFT = ["mm", "uniku", "s2", "kuliah", "saya", "kamu"];
  function ktoks(s) {
    if (!KSTOP) KSTOP = STOP.filter(function (w) { return w !== "tidak"; }).concat("itu ini nya lah kah pun sih deh dong ya yah kok kan nih tuh aja doang banget sangat lebih sudah akan".split(" "));
    return norm(s).trim().split(" ").map(function (w) {
      w = SLANG[w] || w;
      if (w.length > 5) w = w.replace(/(nya|kah|lah)$/, "");
      return SLANG[w] || w;
    }).filter(function (w) { return w && w.length > 1 && KSTOP.indexOf(w) < 0; });
  }
  var KB = null, IDF = {};
  function kbPrep(list) {
    var df = {};
    var items = list.map(function (x, n) {
      var trig = (x.t || []).map(ktoks).filter(function (a) { return a.length; });
      var qt = ktoks(x.q), all = {};
      qt.concat.apply(qt, trig).forEach(function (w) { all[w] = 1; });
      Object.keys(all).forEach(function (w) { df[w] = (df[w] || 0) + 1; });
      return { n: n, x: x, qt: qt, trig: trig, all: Object.keys(all) };
    });
    Object.keys(df).forEach(function (w) { IDF[w] = Math.log(1 + items.length / df[w]); });
    KB = items; API.kb = KB;
  }
  function idf(w) { return IDF[w] || Math.log(1 + (KB ? KB.length : 50)); }
  function tokHit(w, list) { return list.some(function (v) { return v === w || (w.length >= 6 && v.length >= 6 && near(w, v)); }); }
  function kbMatch(text) {
    if (!KB) return null;
    var Q = ktoks(text); if (!Q.length) return null;
    var qsum = Q.reduce(function (a, w) { return a + idf(w); }, 0), best = null;
    KB.forEach(function (it) {
      var m = 0, mi = 0, sc, tsc = 0;
      Q.forEach(function (w) { if (tokHit(w, it.all)) m += idf(w); });
      it.qt.forEach(function (w) { if (tokHit(w, Q)) mi += idf(w); });
      var isum = it.qt.reduce(function (a, w) { return a + idf(w); }, 0) || 1;
      sc = 0.65 * (m / qsum) + 0.35 * Math.min(1, mi / isum);
      if (m < 2.2) sc = Math.min(sc, 0.3);
      if (Q.length === 1) sc = Math.min(sc, 0.5);
      it.trig.forEach(function (tr) {
        var hard = tr.filter(function (w) { return SOFT.indexOf(w) < 0; });
        if (!hard.length || !hard.every(function (w) { return tokHit(w, Q); })) return;
        var spec = hard.reduce(function (a, w) { return a + idf(w); }, 0);
        if (hard.length < 2 && spec <= 3.2) return;
        var cov = Q.reduce(function (a, w) { return a + (tokHit(w, tr) ? idf(w) : 0); }, 0) / qsum;
        tsc = Math.max(tsc, 0.6 + 0.45 * cov + Math.min(spec, 12) / 200);
      });
      sc = Math.max(sc, tsc);
      if (!best || sc > best.s) best = { s: sc, it: it };
    });
    return best;
  }
  function loadKB() {
    if (EN || !me) return;
    if (window.MMKB) return kbPrep(window.MMKB);
    var s = document.createElement("script"); s.src = DIR + "mm-kb.js";
    s.onload = function () { if (window.MMKB) kbPrep(window.MMKB); };
    (document.head || document.body).appendChild(s);
  }
  function kbAnswer(it, how) {
    var x = it.x;
    if (/^@faq:/.test(x.a)) {
      var f = FAQ.filter(function (y) { return y.id === x.a.slice(5); })[0];
      if (f) return { html: f.a, id: f.id, kind: "faq" };
    }
    if (x.ask) CTX = { k: x.ask, n: 0 };
    return { html: x.a, go: x.go, chips: !!x.all, id: "kb" + (it.n + 1), kind: x.m === "info" || x.m === "kritis" ? "kb" : "kb-" + x.m, how: how };
  }

  // ---------------- MESIN KEPRIBADIAN: suasana dan alur percakapan ----------------
  var CTX = null, SES = {};
  function moodOf(raw, t) {
    if (/(kecewa|kesal|kesel|marah|parah|payah|percuma|lambat|lelet|ngecewain|tidak dibalas|belum dibalas|jelek banget|nyebelin|sebel)/.test(t) || /!!/.test(raw)) return "marah";
    if (/(tidak|gak|ga|nggak|enggak|kurang|belum) (tertarik|minat|berminat)/.test(t)) return "";
    if (/(mau daftar|ingin daftar|pengen daftar|cara daftar|tertarik|berminat|siap daftar|daftar sekarang|gimana daftar|bagaimana daftar|link daftar)/.test(t)) return "minat";
    if (/(ragu|takut|khawatir|kuatir|bingung|minder|belum yakin|tidak yakin|gak yakin|bimbang|galau)/.test(t)) return "ragu";
    if (/(wkwk|haha|hehe|hihi|lol|awok)/.test(t) || /[😂🤣😁😆]/.test(raw)) return "canda";
    return "";
  }
  function flavor(res, mood) {
    if (!mood || EN) return res;
    res.mood = mood;
    var serious = res.kind === "faq" || res.kind === "kb" || res.kind === "found";
    if (mood === "marah" && !/^(mohon maaf|maaf)/i.test(res.html)) res.html = "Mohon maaf atas ketidaknyamanannya 🙏 " + res.html;
    if (mood === "minat" && !SES.cta && ["daftar", "syarat", "jadwalpmb"].indexOf(res.id) < 0) {
      SES.cta = 1;
      res.html += "<br><br>👉 Kalau sudah mantap, langkah berikutnya: cek syarat, jadwal gelombang, lalu daftar. Saya bantu tunjukkan:";
      res.go = ["daftar", "syarat", "jadwalpmb"]; res.chips = false;
    }
    if (mood === "ragu" && serious && !SES.calm) {
      SES.calm = 1;
      res.html += "<br><br>Kalau masih ada yang mengganjal, wajar kok. Tim PMB siap ngobrol langsung lewat WhatsApp " + wa(WA1, "0877 2355 5665") + ".";
    }
    return res;
  }
  // Tanya balik: jawaban dari pengunjung atas pertanyaan Kang Emem sebelumnya
  function followUp(raw, t) {
    if (!CTX) return null;
    var c = CTX; CTX = null;
    if (raw.trim().split(/\s+/).length > 14) return null;
    if (c.k === "usaha") {
      var bidang = esc(raw.replace(/^(usaha|bisnis|di bidang|bidang|saya|aku|jualan|jual)\s+/i, "").trim().slice(0, 40));
      return { html: "Menarik, usaha <b>" + bidang + "</b>! 👍 Biasanya begini: kalau tantangan utamanya pelanggan dan penjualan, konsentrasi <b>Pemasaran</b> paling terasa manfaatnya. Kalau soal arus kas, modal, dan investasi, pilih <b>Keuangan</b>. Kalau timnya mulai besar, <b>SDM</b>. Dan kalau usahanya sudah berjalan minimal 5 tahun, jalur <b>RPL</b> 12 bulan bisa dipertimbangkan (kelayakannya dinilai tim asesor).", go: ["konsentrasi", "rpl", "biaya"], kind: "kb-alur", id: "alur-usaha" };
    }
    if (c.k === "lamakerja") {
      var n = (raw.match(/(\d+(?:[.,]\d+)?)/) || [])[1];
      var none = /(belum|tidak|fresh|baru lulus|nganggur)/.test(t);
      if (!n && !none) { CTX = c.n ? null : { k: c.k, n: 1 }; return c.n ? null : { html: "Boleh sebutkan angkanya saja, misalnya \"7 tahun\" 😊 Supaya saya bisa sarankan jalur yang pas.", kind: "kb-alur", id: "alur-lamakerja" }; }
      var y = none ? 0 : parseFloat(String(n).replace(",", "."));
      if (/bulan/.test(t) && !/tahun/.test(t)) y = y / 12;
      if (y >= 5) return { html: "Dengan pengalaman kerja <b>" + esc(String(n)) + " tahun</b>, jalur <b>RPL</b> layak Anda pertimbangkan: dirancang 12 bulan (3 semester), dan pengalaman kerja Anda bisa dinilai untuk diakui secara akademik melalui asesmen. 🎯", go: ["rpl", "biaya", "syarat"], kind: "kb-alur", id: "alur-rpl" };
      return { html: "Kalau begitu, jalur <b>Reguler</b> yang paling pas: mulai 18 bulan, kuliahnya akhir pekan jadi tetap bisa sambil bekerja. Jalur RPL baru bisa dipertimbangkan setelah pengalaman kerja minimal 5 tahun. 👍", go: ["reguler", "biaya", "jadwalkuliah"], kind: "kb-alur", id: "alur-reguler" };
    }
    return null;
  }

  function answer(text) {
    var t = norm(text), mood = moodOf(text, t);
    if (CRISIS.test(t)) return { html: CRISIS_A, kind: "safety" };
    var q = quick(text, t); if (q) return { html: q, kind: "fun" };
    var r = scoreFaq(t), k = kbMatch(text), st = null;
    var nw = text.trim().split(/\s+/).length;
    if (CTX && ((nw <= 4 && !(k && k.s >= 0.9)) || (!(k && k.s >= 0.62) && r.s < 3))) { var fu = followUp(text, t); if (fu) return fu; } else CTX = null;
    SMALL.some(function (x) { if (x.re.test(t)) { st = x; return true; } return false; });
    var res = null;
    if (k && k.s >= 0.9) res = kbAnswer(k.it, "pola");
    else if (st && st.pri && r.s < 4 && (CTX = st.ask ? { k: st.ask, n: 0 } : CTX, true)) res = { html: pick(st.a, st.re.source), go: st.go, chips: !!st.all, kind: "smalltalk" };
    else if (k && k.s >= 0.62 && r.s < 5) res = kbAnswer(k.it, "mirip");
    else if (st && r.s < 4) {
      if (st.ask) CTX = { k: st.ask, n: 0 };
      res = { html: pick(st.a, st.re.source), go: st.go, chips: !!st.all, kind: "smalltalk" };
    }
    else if (r.f && r.s >= 3) res = { html: r.f.a, id: r.f.id, kind: "faq" };
    else if (k && k.s >= 0.45 && r.s < 2) res = kbAnswer(k.it, "mirip");
    else if (r.f && r.s > 0) res = { html: r.f.a, id: r.f.id, kind: "faq" };
    else if (THANKS.some(function (w) { return has(t, w); })) res = { html: UI.thanks + nm(" "), kind: "fun" };
    else if (GREETS.some(function (w) { return has(t, w); })) res = { html: ME.name ? UI.greet.replace(/^(Halo|Hi)!/, "$1, " + esc(ME.name) + "!") : UI.greet, chips: true, kind: "fun" };
    else {
      var un = pick(SES.noted ? [UI.unknown] : UNKNOWN, "unk");
      if (/catat/.test(un)) SES.noted = 1;
      res = { html: un, chips: true, search: text, kind: "unknown" };
    }
    return guide(flavor(res, mood));
  }
  API.kbMatch = kbMatch;

  // ---------------- ARAHKAN KE PENDAFTARAN RPL + EDUKASI ANALITIK ----------------
  // 1) Jawaban yang membahas RPL diberi ajakan ke bagian pendaftaran RPL di /penerimaan/.
  // 2) Sekali per sesi, bila pengunjung BELUM memilih di kotak persetujuan analitik, diberi
  //    penjelasan singkat yang jujur. Tidak muncul lagi bila ia sudah menolak ("tidak").
  var RPL_CTA = EN
    ? "<div class='mmh-rplcta' style='margin-top:8px;padding:8px 10px;border-radius:10px;background:#FAF6EC;border:1px solid #E8E0CC'>📝 <b>Ready to apply via RPL?</b> Download the forms and complete the Self-Evaluation online on the <a href='/en/admission/#daftar'>RPL application section</a>.</div>"
    : "<div class='mmh-rplcta' style='margin-top:8px;padding:8px 10px;border-radius:10px;background:#FAF6EC;border:1px solid #E8E0CC'>📝 <b>Siap daftar RPL?</b> Unduh berkasnya dan isi Evaluasi Diri online di <a href='/penerimaan/#daftar'>bagian pendaftaran RPL</a>.</div>";
  var GA_NOTE = EN
    ? "<div style='margin-top:8px;font-size:12.5px;color:#5A5244'>💡 By the way: with your permission we count visits anonymously with Google Analytics (no names or numbers) to learn which information applicants need most. If you're happy to help, press <b>Accept</b> in the box below. It's entirely your choice. <a href='/en/privacy/' target='_blank' rel='noopener'>Details</a></div>"
    : "<div style='margin-top:8px;font-size:12.5px;color:#5A5244'>💡 Sekadar info: dengan izin Anda, kami menghitung kunjungan secara anonim lewat Google Analytics (tanpa nama atau nomor) agar tahu informasi apa yang paling dicari calon mahasiswa. Kalau berkenan membantu, tekan <b>Setuju</b> di kotak bawah. Pilihan sepenuhnya di tangan Anda. <a href='/privasi/' target='_blank' rel='noopener'>Selengkapnya</a></div>";
  var RPL_IDS = ["rpl", "reguler", "lama", "biaya", "biayatotal", "syarat", "berkasrpl", "evaluasidiri", "daftar"];
  function consent() { try { return localStorage.getItem("mm-analitik"); } catch (e) { return "?"; } }
  function guide(res) {
    if (!res || typeof res.html !== "string" || res.kind === "safety") return res;
    var txt = res.html.replace(/<[^>]+>/g, " ");
    var aboutRpl = res.id !== "game" && ((res.id && RPL_IDS.indexOf(res.id) > -1 && /\bRPL\b/.test(txt)) || (res.kind !== "smalltalk" && res.kind !== "fun" && /\bRPL\b/.test(txt)));
    if (aboutRpl && res.id !== "berkasrpl" && res.id !== "evaluasidiri" && res.html.indexOf("mmh-rplcta") < 0) {
      res.html += RPL_CTA;
      res.go = (res.go || []).filter(function (g) { return g !== "berkasrpl" && g !== "evaluasidiri"; }).concat(["berkasrpl", "evaluasidiri"]).slice(0, 4);
    }
    SES.n = (SES.n || 0) + 1;
    if (!SES.ga && SES.n >= 2 && res.kind !== "unknown" && res.id !== "privasi" && consent() === null && document.getElementById("mmsx-info")) {
      SES.ga = 1; res.html += GA_NOTE;
    }
    return res;
  }

  // ---------------- BELAJAR DARI PENGUNJUNG ----------------
  // Bila data-log diisi URL Google Apps Script, pertanyaan yang belum terjawab dan umpan balik
  // dicatat (anonim) ke Google Sheet. Jawaban baru yang disetujui Kaprodi di sheet ("Tayang")
  // otomatis dipelajari widget tanpa perlu ubah kode.
  var sent = 0, SID = Math.random().toString(36).slice(2, 6);
  function mask(s) { return String(s).slice(0, 300).replace(/[\w.+-]+@[\w-]+\.[\w.]+/g, "[email]").replace(/(\+?\d[\d\s\-]{6,}\d)/g, "[nomor]"); }
  // Statistik GA4: hanya jenis dan topik jawaban, TIDAK PERNAH isi pertanyaan. window.gtag hanya ada setelah pengunjung menekan "Setuju".
  var gaN = 0;
  function ga(name, p) { try { if (window.gtag && gaN++ < 40) window.gtag("event", name, p || {}); } catch (e) { } }
  API.ga = ga;
  function logQ(type, q, extra) {
    if (type !== "sapa") {
      var tp = String(extra || "").replace(/\s*~.*$/, "").trim();
      if (!/^[\w:.-]{1,40}$/.test(tp)) tp = "lain";
      ga("helpdesk_tanya", { jenis: type, topik: tp });
    }
    if (!LOG || sent++ > 60) return;
    var body = JSON.stringify({ type: type, q: mask(q || ""), extra: ("#" + SID + " " + (extra || "")).trim(), lang: LANG, page: location.pathname });
    try { fetch(LOG, { method: "POST", mode: "no-cors", body: body, keepalive: true }); } catch (e) { }
  }
  function linkify(s) { return esc(s).replace(/\n/g, "<br>").replace(/(https?:\/\/[^\s<]+)/g, "<a href='$1' target='_blank' rel='noopener'>$1</a>"); }
  var LEARN_KEY = "mmh-learn-v1-" + LANG;
  function useLearned(L) {
    FAQ = FAQ.filter(function (f) { return f.id.indexOf("L:") !== 0; });
    (L || []).forEach(function (x, i) {
      if (!x || !x.k || !x.a || (x.lang && x.lang !== LANG)) return;
      var k = String(x.k).toLowerCase().split(/[,;\n]/).map(function (s) { return s.trim(); }).filter(Boolean);
      if (k.length) FAQ.push({ id: "L:" + i, q: k[0], k: k, a: linkify(x.a) });
    });
    API.faq = FAQ;
  }
  function learn() {
    if (!LOG) return;
    try { var c = JSON.parse(localStorage.getItem(LEARN_KEY)); if (c && Date.now() - c.t < CACHE_MS) return useLearned(c.d); } catch (e) { }
    fetch(LOG + (LOG.indexOf("?") > -1 ? "&" : "?") + "mode=faq", { credentials: "omit" })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) { if (!d) return; useLearned(d); try { localStorage.setItem(LEARN_KEY, JSON.stringify({ t: Date.now(), d: d })); } catch (e) { } })
      .catch(function () { });
  }
  API.learn = learn; API.logQ = logQ; API.memory = ME;

  // ---------------- JAWABAN LANGSUNG DARI ISI WEBSITE ----------------
  // Berita terbaru diambil langsung dari WordPress, dan pertanyaan yang tidak ada di FAQ
  // dicari ke seluruh halaman dan berita website.
  var HIDE = [56, 151];
  var READ = EN ? "/en/news/?baca=" : "/berita/?baca=";
  var STOP = (EN ? "a an the is are am do does did what which who whom where when why how can could i you we me my your our of in on at to for with about there any some please tell know want" :
    "apa apakah yang di ke dari dan atau itu ini ada adakah bagaimana gimana berapa siapa kapan dimana mana saya aku kami kita anda bisa boleh dong ya nya tentang mohon tolong info informasi untuk dengan pada mau ingin tanya mengenai seperti saja juga sih kah tidak").split(" ");
  function strip(h) { var d = document.createElement("div"); d.innerHTML = h || ""; return (d.textContent || "").replace(/\s+/g, " ").trim(); }
  function fmtDate(iso) { try { return new Date(iso).toLocaleDateString(EN ? "en-GB" : "id-ID", { day: "numeric", month: "short", year: "numeric" }); } catch (e) { return iso.slice(0, 10); } }
  function liveNews() {
    return fetch(SRC + "/wp-json/wp/v2/posts?per_page=8&_fields=id,date,title" + (EN ? "&lang=id" : ""), { credentials: "omit" })
      .then(function (r) { if (!r.ok) throw 0; return r.json(); })
      .then(function (L) {
        L = L.filter(function (p) { return HIDE.indexOf(p.id) < 0; }).slice(0, 5);
        if (!L.length) throw 0;
        return (EN ? "Latest news from MM UNIKU:" : "Berita terbaru dari MM UNIKU:") + "<ul>" + L.map(function (p) {
          return "<li><b>" + esc(fmtDate(p.date)) + "</b>: <a href='" + READ + p.id + "' target='_blank' rel='noopener'>" + esc(strip(p.title.rendered)) + "</a></li>";
        }).join("") + "</ul>" + (EN ? "More at <a href='/en/news/' target='_blank' rel='noopener'>mm.uniku.ac.id/en/news</a>." : "Selengkapnya di <a href='/berita/' target='_blank' rel='noopener'>mm.uniku.ac.id/berita</a>.");
      });
  }
  function words(q) {
    return norm(q).trim().split(" ").filter(function (w) { return w.length > 2 && STOP.indexOf(w) < 0; });
  }
  function wpSearch(term) {
    return fetch(SRC + "/wp-json/wp/v2/search?per_page=5&search=" + encodeURIComponent(term) + (EN ? "&lang=id" : ""), { credentials: "omit" })
      .then(function (r) { return r.ok ? r.json() : []; }).catch(function () { return []; });
  }
  function siteSearch(q) {
    var w = words(q); if (!w.length) return Promise.resolve(null);
    var tries = [w.join(" ")].concat(w.slice().sort(function (a, b) { return b.length - a.length; }).slice(0, 2));
    var i = 0;
    function next() {
      if (i >= tries.length) return Promise.resolve(null);
      return wpSearch(tries[i++]).then(function (R) {
        R = (R || []).filter(function (x) { return HIDE.indexOf(x.id) < 0 && x.url && !/laman-contoh|\/beranda\/?$/.test(x.url); }).slice(0, 4);
        if (!R.length) return next();
        return (EN ? "Here's what I found on our website:" : "Ini yang saya temukan di website kami:") + "<ul>" + R.map(function (x) {
          var url = x.subtype === "post" ? READ + x.id : x.url;
          return "<li><a href='" + url + "' target='_blank' rel='noopener'>" + esc(strip(x.title)) + "</a></li>";
        }).join("") + "</ul>" + (EN ? "Still unsure? Ask our team on WhatsApp " + wa(WA1, "+62 877 2355 5665") + "." : "Masih ragu? Tanyakan ke tim kami lewat WhatsApp " + wa(WA1, "0877 2355 5665") + ".");
      });
    }
    return next();
  }
  API.siteSearch = siteSearch; API.liveNews = liveNews; API.answer = function (q) { return answer(q); };

  // ---------------- TAMPILAN ----------------
  var css = "#mmh,#mmh *{box-sizing:border-box;font-family:'Segoe UI',Roboto,Helvetica,Arial,sans-serif}" +
"#mmh{--c:#0b4f8a;--c2:#0e6bb8;--bg:#fff;--fg:#1d2733;position:fixed;right:20px;bottom:20px;z-index:2147483000;color:var(--fg);line-height:normal;text-align:left}" +
".mmh-face{position:relative;overflow:hidden;border-radius:50%;background:#f4f4f4}" +
".mmh-face img{width:100%;height:100%;max-width:none;object-fit:cover;display:block;margin:0;transform-origin:50% 50%;animation:mmhBreath 4.5s ease-in-out infinite}" +
".mmh-talk img{animation:mmhNod 1s ease-in-out infinite}" +
"@keyframes mmhBreath{0%,100%{transform:scale(1) rotate(0)}50%{transform:scale(1.018) rotate(.4deg)}}" +
"@keyframes mmhNod{0%,100%{transform:scale(1.01) rotate(-.6deg)}50%{transform:scale(1.02) rotate(.8deg) translateY(-1px)}}" +
".mmh-launch{display:flex;align-items:center;gap:10px;border:0;background:none;cursor:pointer;padding:0;margin:0;box-shadow:none}" +
".mmh-launch .mmh-face{width:92px;height:92px;border:3px solid #fff;box-shadow:0 6px 20px rgba(0,0,0,.25);animation:mmhFloat 3.2s ease-in-out infinite}" +
".mmh-launch .mmh-dot{position:absolute;right:6px;top:6px;width:15px;height:15px;border-radius:50%;background:#22c55e;border:2px solid #fff}" +
".mmh-bubble{background:#fff;color:var(--fg);padding:9px 13px;border-radius:14px 14px 4px 14px;font-size:14px;box-shadow:0 4px 16px rgba(0,0,0,.18);max-width:200px;animation:mmhPop .5s ease-out both}" +
"@keyframes mmhFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}" +
"@keyframes mmhPop{from{opacity:0;transform:translateY(8px) scale(.9)}to{opacity:1;transform:none}}" +
".mmh-panel{position:absolute;right:0;bottom:0;width:370px;max-width:calc(100vw - 32px);height:560px;max-height:calc(100vh - 40px);background:var(--bg);border-radius:18px;box-shadow:0 12px 40px rgba(0,0,0,.28);display:none;flex-direction:column;overflow:hidden;animation:mmhPop .3s ease-out}" +
"#mmh.open .mmh-panel{display:flex}#mmh.open .mmh-launch{display:none}" +
".mmh-head{background:linear-gradient(135deg,var(--c),var(--c2));color:#fff;padding:14px;display:flex;align-items:center;gap:12px}" +
".mmh-head .mmh-face{width:60px;height:60px;border:2px solid rgba(255,255,255,.8);flex:none}" +
".mmh-head b{display:block;font-size:16px;color:#fff}.mmh-head small{opacity:.85;font-size:12px;color:#fff}" +
".mmh-x{margin-left:auto;background:rgba(255,255,255,.18);border:0;color:#fff;width:32px;height:32px;padding:0;border-radius:50%;font-size:18px;cursor:pointer}" +
".mmh-log{flex:1;overflow-y:auto;padding:14px;background:#f7f9fc;display:flex;flex-direction:column;gap:10px}" +
".mmh-m{max-width:86%;padding:9px 12px;border-radius:14px;font-size:14px;line-height:1.45;animation:mmhPop .25s ease-out}" +
".mmh-m ul,.mmh-m ol{margin:6px 0;padding-left:18px}.mmh-m li{margin:2px 0}.mmh-m a{color:var(--c2)}" +
".mmh-bot{background:#fff;border:1px solid #e3e9f0;border-bottom-left-radius:4px;align-self:flex-start;color:var(--fg)}" +
".mmh-me{background:var(--c);color:#fff;align-self:flex-end;border-bottom-right-radius:4px}" +
".mmh-typing span{display:inline-block;width:7px;height:7px;margin:0 2px;border-radius:50%;background:#9aa8b8;animation:mmhDot 1s infinite}" +
".mmh-typing span:nth-child(2){animation-delay:.15s}.mmh-typing span:nth-child(3){animation-delay:.3s}" +
"@keyframes mmhDot{0%,60%,100%{transform:none;opacity:.5}30%{transform:translateY(-4px);opacity:1}}" +
".mmh-chips{display:flex;flex-wrap:wrap;gap:6px}" +
".mmh-chip{border:1px solid var(--c2);color:var(--c2);background:#fff;border-radius:999px;padding:5px 11px;font-size:13px;cursor:pointer;margin:0;line-height:1.3}" +
".mmh-chip:hover{background:var(--c2);color:#fff}" +
"a.mmh-chip{display:inline-block;text-decoration:none!important}" +
".mmh-menu{display:grid;grid-template-columns:1fr 1fr;gap:6px}.mmh-menu .mmh-chip{text-align:left;border-radius:12px;padding:8px 10px;font-weight:600}" +
".mmh-note{font-size:11px;color:#8794a3;text-align:center}" +
".mmh-rate{display:flex;align-items:center;gap:4px;margin-top:6px;font-size:12px;color:#7a8796}.mmh-rate button{border:0;background:none;cursor:pointer;font-size:14px;padding:2px 4px;margin:0;line-height:1;opacity:.75}.mmh-rate button:hover{opacity:1;transform:scale(1.15)}" +
".mmh-form{display:flex;gap:8px;padding:10px;border-top:1px solid #e3e9f0;background:#fff;margin:0}" +
".mmh-form input{flex:1;border:1px solid #cfd8e3;border-radius:999px;padding:10px 14px;font-size:14px;outline:none;color:var(--fg);background:#fff;margin:0;height:auto}" +
".mmh-form input:focus{border-color:var(--c2)}" +
".mmh-form button{background:var(--c);color:#fff;border:0;border-radius:50%;width:42px;height:42px;padding:0;cursor:pointer;font-size:17px;flex:none}" +
"@media (max-width:480px){#mmh{right:12px;bottom:12px}#mmh.open{right:0;bottom:0;left:0;top:0}.mmh-panel{width:100%;max-width:100%;height:100%;max-height:100%;border-radius:0}.mmh-bubble{display:none}.mmh-launch .mmh-face{width:76px;height:76px}}" +
".mmh-hide .mmh-launch{visibility:hidden}.mmh-pop .mmh-launch{animation:mmhPop .5s cubic-bezier(.3,1.6,.5,1) both}" +
"#mmh-sapa,#mmh-sapa *{box-sizing:border-box;font-family:'Segoe UI',Roboto,Helvetica,Arial,sans-serif}" +
"#mmh-sapa{--c:#0b4f8a;--c2:#0e6bb8;position:fixed;right:12px;bottom:8px;z-index:2147483001;display:flex;align-items:flex-end;gap:4px;transition:transform 1.1s cubic-bezier(.5,0,.7,.4),opacity .9s .3s;transform-origin:100% 100%}" +
"#mmh-sapa.pulang{transform:translate(10px,10px) scale(.3);opacity:0;pointer-events:none}" +
".mmh-sb{position:relative;background:#fff;color:#1d2733;border-radius:16px 16px 4px 16px;padding:13px 14px 12px;box-shadow:0 10px 34px rgba(0,0,0,.25);width:290px;max-width:calc(100vw - 180px);margin-bottom:150px;animation:mmhPop .5s .5s ease-out both}" +
".mmh-sb b{display:block;font-size:16px;margin:0 26px 4px 0;color:#1d2733}.mmh-sb p{margin:0 0 10px;font-size:14px;line-height:1.45;color:#4a5563}" +
".mmh-sb .mmh-x2{position:absolute;right:6px;top:6px;width:30px;height:30px;border:0;background:none;font-size:19px;color:#8794a3;cursor:pointer;padding:0;margin:0}" +
".mmh-sb .mmh-chip.u{background:var(--c,#0b4f8a);border-color:var(--c,#0b4f8a);color:#fff}" +
".mmh-stg{position:relative;width:240px;height:300px;flex:none;animation:mmhRise .8s cubic-bezier(.2,.9,.3,1.2) both}" +
".mmh-stg img{position:absolute;left:50%;bottom:0;height:96%;transform:translateX(-50%);transition:opacity .5s}" +
".mmh-stg canvas{position:absolute;inset:0;width:100%;height:100%;opacity:0;transition:opacity .5s;cursor:pointer}" +
".mmh-stg.on canvas{opacity:1}.mmh-stg.on img{opacity:0}" +
"@keyframes mmhRise{from{transform:translateY(110%)}to{transform:none}}" +
"@media (max-width:480px){.mmh-stg{width:140px;height:180px}.mmh-sb{margin-bottom:90px;max-width:calc(100vw - 160px);font-size:13px}.mmh-sb p{font-size:13.5px}}" +
"#mmh-pend{position:fixed;right:398px;bottom:16px;width:220px;height:280px;z-index:2147483000;pointer-events:none;opacity:0;transform:translateY(30px) scale(.9);transform-origin:100% 100%;transition:opacity .4s,transform .6s cubic-bezier(.2,.9,.3,1.2)}" +
"#mmh-pend.on{opacity:1;transform:none}#mmh-pend canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:auto;cursor:pointer}" +
"#mmh-pend.pulang{opacity:0;transform:translate(300px,40px) scale(.25);transition:transform .9s ease-in,opacity .7s .2s}" +
"@media (max-width:760px){#mmh-pend{display:none}}" +
"@media (max-width:480px){#mmh-pend{display:block;left:4px;right:auto;top:2px;bottom:auto;width:72px;height:88px;z-index:2147483002;transform-origin:50% 0}#mmh-pend.pulang{transform:scale(.3)}.mmh-pd .mmh-head>.mmh-face{visibility:hidden}}" +
"@media (prefers-reduced-motion:reduce){#mmh *,#mmh-sapa,#mmh-sapa *,#mmh-pend{animation:none!important;transition:none!important}}";

  function face() { return "<div class='mmh-face'><img src='" + AVATAR + "' alt='Kang Emem'></div>"; }

  function init() {
    if (document.getElementById("mmh")) return;
    var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
    var root = document.createElement("div"); root.id = "mmh"; root.lang = LANG;
    root.innerHTML =
      "<button type='button' class='mmh-launch' aria-label='" + UI.open + "'><span class='mmh-bubble'>" + UI.bubble + "</span><span style='position:relative'>" + face() + "<i class='mmh-dot'></i></span></button>" +
      "<div class='mmh-panel' role='dialog' aria-label='Kang Emem'>" +
      "<div class='mmh-head'>" + face() + "<div><b>Kang Emem</b><small>" + UI.sub + "</small></div><button type='button' class='mmh-x' aria-label='" + UI.close + "'>×</button></div>" +
      "<div class='mmh-log' aria-live='polite'></div>" +
      "<form class='mmh-form'><input placeholder='" + UI.ph + "' aria-label='" + UI.q + "'><button aria-label='" + UI.send + "'>➤</button></form></div>";
    document.body.appendChild(root);
    try { sync(); } catch (e) { }
    try { learn(); } catch (e) { }
    try { loadKB(); } catch (e) { }

    var log = root.querySelector(".mmh-log"), input = root.querySelector("input"),
        heads = root.querySelectorAll(".mmh-face"), started = false, busy = false;

    function talk(on) { heads.forEach(function (h) { h.classList.toggle("mmh-talk", on); }); }
    function add(html, who) {
      var d = document.createElement("div"); d.className = "mmh-m mmh-" + who; d.innerHTML = html;
      log.appendChild(d); log.scrollTop = log.scrollHeight; return d;
    }
    function chips(menu, only) {
      var c = document.createElement("div"); c.className = "mmh-chips";
      if (menu) c.className += " mmh-menu";
      (only || CHIPS).forEach(function (id) {
        var f = FAQ.filter(function (x) { return x.id === id; })[0];
        if (!f) return;
        var b = document.createElement("button"); b.type = "button"; b.className = "mmh-chip"; b.textContent = CHIP_LABEL[id] || f.q;
        b.onclick = function () { ask(f.q, f); };
        c.appendChild(b);
      });
      log.appendChild(c); log.scrollTop = log.scrollHeight;
    }
    function bot(res) {
      busy = true;
      var t = add("<span class='mmh-typing'><span></span><span></span><span></span></span>", "bot");
      talk(true);
      var job = res.id === "berita" ? liveNews().catch(function () { return null; })
        : res.search ? siteSearch(res.search).catch(function () { return null; }) : Promise.resolve(null);
      var wait = new Promise(function (ok) { setTimeout(ok, 700); });
      Promise.all([job, wait]).then(function (v) {
        // Riwayat percakapan (anonim): setiap pertanyaan + jenis jawaban yang diberikan
        if (res.kind === "unknown") logQ(v[0] ? "dicari-di-web" : "tak-terjawab", res.search);
        else if (res.kind === "safety") logQ("darurat", "[disembunyikan]");
        else if (res.kind === "smalltalk" && /bodoh|bego|goblok|stupid|dumb|useless|payah|ngaco/.test(res.q || "")) logQ("kurang-puas", res.q);
        else logQ(res.chip ? "tombol" : (res.kind || "lain"), res.q, (res.id || strip(res.html).slice(0, 20)) + (res.mood ? " ~" + res.mood : ""));
        if (v[0]) { res = { html: v[0], chips: false, kind: "found", q: res.q }; }
        t.innerHTML = res.html; log.scrollTop = log.scrollHeight;
        if (PEND && root.classList.contains("open") && /fun|smalltalk|found|faq/.test(res.kind || "")) { try { if (Math.random() < 0.35 || res.kind === "fun") PEND.wave(); } catch (e) { } }
        if (res.chips) chips();
        else if (res.go) chips(false, res.go);
        if (LOG && (res.kind === "faq" || res.kind === "found")) rate(t, res);
        busy = false;
        clearTimeout(bot.t);
        bot.t = setTimeout(function () { talk(false); }, Math.min(2600, 600 + res.html.length * 4));
      });
    }
    function rate(t, res) {
      var r = document.createElement("div"); r.className = "mmh-rate";
      r.innerHTML = "<span>" + (EN ? "Helpful?" : "Membantu?") + "</span><button type='button' aria-label='" + (EN ? "Yes" : "Ya") + "'>👍</button><button type='button' aria-label='" + (EN ? "No" : "Tidak") + "'>👎</button>";
      var b = r.querySelectorAll("button");
      function done(ok) {
        logQ(ok ? "membantu" : "tidak-membantu", res.q, res.id || "");
        r.innerHTML = "<span>" + (ok ? (EN ? "Thanks! 💛" : "Terima kasih! 💛") : (EN ? "Noted, I'll learn from this. You can also ask our team on " : "Dicatat, saya akan belajar dari ini. Anda juga bisa tanya tim kami di ")) + (ok ? "" : wa(WA1, "WhatsApp")) + "</span>";
      }
      b[0].onclick = function () { done(true); }; b[1].onclick = function () { done(false); };
      t.appendChild(r);
    }
    function ask(q, f) {
      if (!q.trim()) return;
      if (busy) { setTimeout(function () { ask(q, f); }, 400); return; }
      add(esc(q), "me");
      var res = f ? guide({ html: f.a, id: f.id, kind: "faq", chip: true }) : answer(q);
      res.q = q; bot(res);
    }
    // Tawaran game: sekali per pengunjung dalam 7 hari, tidak di halaman game, tidak bagi yang sudah main
    function offerGame() {
      if (EN || /^\/(adventure|tycoon)\//.test(location.pathname)) return;
      var now = Date.now(), last = 0, played = null;
      try { last = +localStorage.getItem("mmh-game") || 0; played = localStorage.getItem("mm-adv"); } catch (e) { return; }
      if (played || now - last < 7 * 864e5) return;
      try { localStorage.setItem("mmh-game", String(now)); } catch (e) { }
      var f = FAQ.filter(function (x) { return x.id === "game"; })[0]; if (!f) return;
      add(f.a, "bot");
      logQ("tawaran-game", "", "game");
    }
    log.addEventListener("click", function (e) {
      var a = e.target.closest && e.target.closest(".mmh-game a");
      if (a) logQ("tombol", "game:" + (a.getAttribute("data-pos") || "main"), "game");
    });
    root.querySelector(".mmh-launch").onclick = function () {
      root.classList.add("open"); input.focus();
      try { pendamping(true); } catch (e) { }
      ga("helpdesk_buka", { kali: started ? "lagi" : "pertama" });
      if (!started) {
        started = true;
        add(ME.name ? UI.hello.replace(/^(Halo|Hi) 👋/, "$1 lagi, " + esc(ME.name) + "! 👋").replace(" lagi,", EN ? " again," : " lagi,") : UI.hello, "bot");
        chips(true);
        try { offerGame(); } catch (e) { }
        if (LOG) { var nt = document.createElement("div"); nt.className = "mmh-note"; nt.textContent = EN ? "Chats are saved anonymously to help Kang Emem learn." : "Percakapan disimpan tanpa identitas untuk melatih Kang Emem."; log.appendChild(nt); }
        log.scrollTop = 0;
      }
    };
    root.querySelector(".mmh-x").onclick = function () { root.classList.remove("open"); pendamping(false); };
    // Pendamping 3D: setiap help desk dibuka, maskot keluar di samping jendela obrolan (ponsel: kecil di kepala obrolan)
    var PEND = null, pendEl = null, pendLoad = null;
    function bisa3d() {
      var cn = navigator.connection || {};
      if (matchMedia("(prefers-reduced-motion: reduce)").matches || cn.saveData || /2g/.test(cn.effectiveType || "") || (navigator.deviceMemory && navigator.deviceMemory < 2)) return false;
      try { var tc = document.createElement("canvas"); return !!(tc.getContext("webgl2") || tc.getContext("webgl")); } catch (e) { return false; }
    }
    function pendamping(on) {
      if (!on) {
        if (pendEl && pendEl.classList.contains("on")) {
          if (PEND) { PEND.face(0.9); PEND.walk(true); }
          pendEl.classList.add("pulang");
          setTimeout(function () { if (!root.classList.contains("open")) { pendEl.classList.remove("on", "pulang"); root.classList.remove("mmh-pd"); if (PEND) { PEND.walk(false); PEND.face(null); } } }, 900);
        }
        return;
      }
      if (innerWidth > 760 && innerWidth < 900) return; // ruang sempit di samping panel
      if (pendLoad === false) return;
      if (!pendEl) {
        if (!bisa3d()) { pendLoad = false; return; }
        pendEl = document.createElement("div"); pendEl.id = "mmh-pend"; pendEl.setAttribute("aria-hidden", "true"); document.body.appendChild(pendEl);
        pendLoad = import(DIR + "maskot/maskot3d.min.js").then(function (m) {
          PEND = m.mount(pendEl, { headset: true }); return PEND;
        }).catch(function () { pendLoad = false; });
      }
      Promise.resolve(pendLoad).then(function (a) {
        if (!a || !root.classList.contains("open")) return;
        pendEl.classList.remove("pulang"); pendEl.classList.add("on"); root.classList.add("mmh-pd");
        a.walk(false); a.face(null); setTimeout(function () { a.wave(); }, 350);
      });
    }
    API.pendamping = function () { return !!PEND; };
    // Tautan dari medsos: ?tanya=1 membuka Kang Emem otomatis; ?tanya=<teks> sekaligus menanyakannya
    var TQ = (location.search.match(/[?&]tanya=([^&#]*)/) || [])[1];
    if (TQ !== undefined) setTimeout(function () {
      root.querySelector(".mmh-launch").onclick();
      var tq = decodeURIComponent(TQ.replace(/\+/g, " ")).trim();
      if (tq && tq !== "1") ask(tq.slice(0, 200));
    }, 1200);
    (window.__mmdbg = window.__mmdbg || {}).tanya = TQ;
    root.querySelector("form").onsubmit = function (e) { e.preventDefault(); ask(input.value); input.value = ""; };

    // Sapaan maskot 3D: beranda saja, sekali per kunjungan (sessionStorage), lalu masuk ke tombol help desk
    function sapa() {
      var home = /^\/(en\/?)?$/.test(location.pathname) || (me && me.getAttribute("data-sapa") === "paksa");
      if (!home || TQ !== undefined) return;
      try { if (sessionStorage.getItem("mmh-sapa") && !(me && me.getAttribute("data-sapa") === "paksa")) return; sessionStorage.setItem("mmh-sapa", "1"); } catch (e) { return; }
      var P = EN ? "/en/admission/" : "/penerimaan/";
      var S = EN ? { j: "Hello, welcome!", i: "I'm Kang Emem, the UNIKU Master of Management mascot (MM, with the Sundanese greeting Kang). Ask me anything, I'm right here.", o: [["Ask me", "tanya", 1], ["Study paths", P + "#jalur"], ["Register", P + "#daftar"]], x: "Close" }
                 : { j: "Halo, selamat datang!", i: "Saya Kang Emem, maskot Magister Manajemen UNIKU. Mau tanya apa saja, saya siap bantu.", o: [["Tanya saya", "tanya", 1], ["Jalur Reguler & RPL", P + "#jalur"], ["Daftar", P + "#daftar"]], x: "Tutup" };
      var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches, cn = navigator.connection || {};
      var can3d = !reduce && !cn.saveData && !/2g/.test(cn.effectiveType || "") && !(navigator.deviceMemory && navigator.deviceMemory < 2);
      if (can3d) { try { var tc = document.createElement("canvas"); can3d = !!(tc.getContext("webgl2") || tc.getContext("webgl")); } catch (e) { can3d = false; } }
      var box = document.createElement("div"); box.id = "mmh-sapa"; box.lang = LANG;
      box.innerHTML = "<div class='mmh-sb' role='status'><button type='button' class='mmh-x2' aria-label='" + S.x + "'>×</button><b>" + S.j + "</b><p>" + S.i + "</p><div class='mmh-chips'></div></div>" +
        "<div class='mmh-stg'><img src='" + DIR + "maskot/headset.webp' alt='Kang Emem'></div>";
      var stg = box.querySelector(".mmh-stg"), ch = box.querySelector(".mmh-chips"), api = null, tm = 0, hov = false, gone = false;
      S.o.forEach(function (o) {
        var el = document.createElement(o[1] === "tanya" ? "button" : "a"); el.className = "mmh-chip" + (o[2] ? " u" : ""); el.textContent = o[0];
        if (o[1] === "tanya") { el.type = "button"; el.onclick = function () { logQ("sapa", o[0], "tanya"); pulang(true); }; }
        else { el.href = o[1]; el.onclick = function () { logQ("sapa", o[0], o[1]); }; }
        ch.appendChild(el);
      });
      function pulang(buka) {
        if (gone) return; gone = true; clearTimeout(tm);
        if (api) { api.face(0.9); api.walk(true); }
        box.classList.add("pulang");
        setTimeout(function () {
          box.remove(); if (api) api.destroy();
          root.classList.remove("mmh-hide"); root.classList.add("mmh-pop");
          if (buka) root.querySelector(".mmh-launch").onclick();
        }, reduce ? 0 : 1100);
      }
      function jadwal(ms) { clearTimeout(tm); tm = setTimeout(function () { hov ? jadwal(3000) : pulang(false); }, ms); }
      box.querySelector(".mmh-x2").onclick = function () { pulang(false); };
      box.addEventListener("pointerenter", function () { hov = true; });
      box.addEventListener("pointerleave", function () { hov = false; });
      root.classList.add("mmh-hide"); document.body.appendChild(box); jadwal(8000);
      if (can3d) import(DIR + "maskot/maskot3d.min.js").then(function (m) {
        if (gone) return;
        api = m.mount(stg, { headset: true, onTap: function () { } }); stg.classList.add("on");
        setTimeout(function () { if (api && !gone) api.wave(); }, 500);
      }).catch(function () { });
      DBG.sapa = can3d ? "3d" : "gambar";
    }
    var DBG = window.__mmdbg = window.__mmdbg || {};
    function mulaiSapa() { try { sapa(); } catch (e) { root.classList.remove("mmh-hide"); } }
    if (document.readyState === "complete") setTimeout(mulaiSapa, 600); else addEventListener("load", function () { setTimeout(mulaiSapa, 600); });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();

  // Animasi perjalanan mahasiswa: hanya di beranda ID/EN (atau halaman yang punya <div id="mmj-here">)
  var DBG = window.__mmdbg = window.__mmdbg || {};
  DBG.helper = DIR.replace(/^.*@([0-9a-f]{7}).*$/, "$1"); DBG.path = location.pathname; DBG.lang = LANG;
  function loadJourney() {
    var home = /^\/(en\/?)?$/.test(location.pathname) || /^\/(en\/)?index\.php$/.test(location.pathname);
    DBG.home = home;
    if (!home && !document.getElementById("mmj-here")) return;
    if (!me || document.getElementById("mmj-js")) return;
    var s = document.createElement("script");
    s.id = "mmj-js";
    s.src = DIR + "mm-journey.js";
    s.onload = function () { DBG.journeyLoaded = true; };
    s.onerror = function () { DBG.journeyLoaded = false; DBG.journeyError = true; };
    (document.head || document.body).appendChild(s);
    DBG.journeyRequested = true;
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", loadJourney); else loadJourney();

  // FAQ terstruktur (schema.org FAQPage) untuk mesin pencari dan asisten AI, hanya di /penerimaan/.
  // Jawaban diambil dari teks halaman itu sendiri (atribut data-fakta), jadi selalu sama dengan web.
  function faqLD() {
    if (!/^\/penerimaan\/?$/.test(location.pathname) || document.getElementById("mm-faq-ld")) return;
    function t(k) { var e = document.querySelector("[data-fakta='" + k + "']"); return e ? e.textContent.replace(/\s+/g, " ").trim() : ""; }
    var Q = [], base = location.origin + "/penerimaan/";
    function q(n, a) { if (a) Q.push({ "@type": "Question", name: n, acceptedAnswer: { "@type": "Answer", text: a } }); }
    q("Apa syarat jalur RPL Magister Manajemen UNIKU?", t("rpl-syarat"));
    var rm = t("rpl-masa"), gm = t("reg-masa");
    q("Berapa lama masa studi Magister Manajemen UNIKU?", (rm || gm) ? [rm && "Jalur RPL: " + rm.replace(/^Masa studi:\s*/i, ""), gm && "Jalur Reguler: " + gm.replace(/^Masa studi:\s*/i, "")].filter(Boolean).join(". ") + "." : "");
    var rb = t("rpl-biaya"), gb = t("reg-biaya"), ci = t("cicil");
    q("Berapa biaya kuliah Magister Manajemen UNIKU?", (rb || gb) ? [rb && "Jalur RPL, " + rb.replace(/^UKT:\s*/i, "UKT "), gb && "Jalur Reguler, " + gb.replace(/^UKT:\s*/i, "UKT ")].filter(Boolean).join(". ") + "." + (ci ? " " + ci : "") + " Rincian lengkap ada di " + base : "");
    q("Apa saja konsentrasi dan berapa SKS kurikulumnya?", t("kurikulum"));
    q("Apa akreditasi Magister Manajemen UNIKU?", t("akr-label") ? t("akr-label") + " (LAMEMBA)." : "");
    q("Bagaimana cara mendaftar Magister Manajemen UNIKU?", "Ikuti langkah Daftar dalam 3 langkah di " + base + "#daftar." + (t("layanan") ? " " + t("layanan") : ""));
    DBG.faqLD = Q.length;
    if (Q.length < 3) return;
    var s = document.createElement("script");
    s.type = "application/ld+json"; s.id = "mm-faq-ld";
    s.text = JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", url: base, inLanguage: "id", mainEntity: Q });
    document.head.appendChild(s);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", faqLD); else faqLD();

  // Mode diagnosis: buka halaman dengan ?mmdebug=1 untuk melihat status widget di layar
  if (/[?&]mmdebug=1/.test(location.search)) setTimeout(function () {
    var b = document.createElement("pre");
    DBG.vw = innerWidth + "x" + innerHeight; DBG.ua = navigator.userAgent.slice(0, 90);
    DBG.mmh = !!document.getElementById("mmh"); DBG.mmj = !!document.getElementById("mmj");
    b.textContent = JSON.stringify(DBG, null, 1);
    b.style.cssText = "position:fixed;left:8px;top:8px;right:8px;z-index:2147483647;background:#111;color:#0f0;font:12px/1.4 monospace;padding:10px;border-radius:8px;max-height:60vh;overflow:auto;white-space:pre-wrap;margin:0";
    b.onclick = function () { b.remove(); };
    document.body.appendChild(b);
  }, 8000);
})();
