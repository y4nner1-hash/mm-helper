/*!
 * MM Journey — animasi 5 tahap perjalanan mahasiswa Magister Manajemen UNIKU (ID & EN)
 * Dimuat otomatis oleh mm-helper.js di beranda. Gambar ada di folder journey/ di samping script ini.
 * Angka-angka (gelombang PMB, jadwal kuliah, SKS, konsentrasi, tugas akhir, alumni) mengikuti data
 * hasil sinkron mm-helper.js dari website (window.MMHelper.data / event "mmh:data").
 */
(function () {
  "use strict";
  if (document.getElementById("mmj")) return;
  var me = document.currentScript;
  var BASE = (me && me.src ? me.src.replace(/[?#].*$/, "").replace(/[^\/]*$/, "") : "") + "journey/";
  var EN = /^\/en(\/|$)/.test(location.pathname) || (window.MMHelper && window.MMHelper.lang === "en");
  var STEP_MS = 5200;

  var TX = {
    id: {
      eb: "Perjalanan studi", h: "Dari pendaftaran sampai wisuda",
      sub: "Lima tahap yang akan Anda lalui sebagai mahasiswa Magister Manajemen UNIKU.",
      stage: "Tahap", prev: "Tahap sebelumnya", next: "Tahap berikutnya", pause: "Jeda animasi", play: "Putar animasi",
      aria: "Perjalanan studi Magister Manajemen",
      waveOpen: function (n, end) { return "Gelombang " + n + " dibuka s.d. " + end; },
      waves: function (n) { return n + " gelombang PMB"; },
      steps: [
        { title: "Pendaftaran", text: "Daftar online lewat PMB UNIKU, pilih jalur Reguler atau RPL, lalu ikuti seleksi dan registrasi.", fixed: ["Reguler & RPL"], cta: "Daftar sekarang" },
        { title: "Perkuliahan", text: "Kuliah hybrid di akhir pekan, online maupun tatap muka. Presensi, materi, dan FRS bisa diakses dari mana saja." },
        { title: "Konsultasi akademik", text: "Dosen pembimbing dan layanan akademik siap mendampingi. Bimbingan juga bisa dilakukan lewat aplikasi.", fixed: ["Dosen pembimbing", "Bimbingan via aplikasi", "Layanan akademik"] },
        { title: "Penelitian & tesis", text: "Dari proposal sampai sidang.", checks: ["Proposal", "Penelitian", "Penulisan", "Sidang"] },
        { title: "Wisuda", text: "Kenakan toga, terima ijazah, dan raih gelar M.M." }
      ],
      curr: function (d) { return "Kurikulum " + (d.kur || "OBE 2024") + " · " + (d.sks || "54") + " SKS"; },
      conc: function (n) { return n + " konsentrasi"; },
      taText: function (n) { return "Dari proposal sampai sidang. Selain tesis, tersedia " + (n - 1) + " jalur lain: publikasi, karya, proyek, atau prestasi."; },
      gradText: function (a) { return "Kenakan toga, terima ijazah, dan raih gelar M.M. Bergabung bersama " + a.n + "+ alumni yang berkarya di berbagai bidang."; },
      gradChips: function (a) { return ["Gelar M.M.", a.ipk ? "IPK rata-rata alumni " + a.ipk : null, a.pujian ? a.pujian + " lulus dengan pujian/sangat memuaskan" : null]; }
    },
    en: {
      eb: "Study journey", h: "From admission to graduation",
      sub: "Five stages you'll go through as a Master of Management student at UNIKU.",
      stage: "Stage", prev: "Previous stage", next: "Next stage", pause: "Pause animation", play: "Play animation",
      aria: "Master of Management study journey",
      waveOpen: function (n, end) { return "Wave " + n + " open until " + end; },
      waves: function (n) { return n + " admission waves"; },
      steps: [
        { title: "Admission", text: "Apply online through UNIKU admissions, choose the Regular or RPL pathway, then complete selection and enrollment.", fixed: ["Regular & RPL"], cta: "Apply now" },
        { title: "Coursework", text: "Weekend hybrid classes, online and on campus. Attendance, course materials, and registration are available from anywhere." },
        { title: "Academic advising", text: "Supervisors and academic services are there to support you. Supervision can also take place through the app.", fixed: ["Thesis supervisors", "App-based supervision", "Academic services"] },
        { title: "Research & thesis", text: "From proposal to defense.", checks: ["Proposal", "Research", "Writing", "Defense"] },
        { title: "Graduation", text: "Put on your gown, receive your diploma, and earn your M.M. degree." }
      ],
      curr: function (d) { return (d.kur || "OBE 2024") + " curriculum · " + (d.sks || "54") + " credits"; },
      conc: function (n) { return n + " concentrations"; },
      taText: function (n) { return "From proposal to defense. Besides a thesis, there are " + (n - 1) + " other options: publication, creative work, project, or achievement."; },
      gradText: function (a) { return "Put on your gown, receive your diploma, and earn your M.M. degree. Join " + a.n + "+ alumni making an impact in many fields."; },
      gradChips: function (a) { return ["M.M. degree", a.ipk ? "Average alumni GPA " + a.ipk.replace(",", ".") : null, a.pujian ? a.pujian + " graduated with honors" : null]; }
    }
  }[EN ? "en" : "id"];

  // Nilai bawaan (dipakai sampai data dari website masuk)
  var DEF = {
    kuliah: EN ? ["Friday 14.00–18.30 WIB", "Saturday & Sunday 08.00–15.30 WIB"] : ["Jumat 14.00–18.30 WIB", "Sabtu & Minggu 08.00–15.30 WIB"],
    pmbCount: 3, concCount: 3, taCount: 5, alumni: { n: "115", ipk: "3,69" }
  };

  var IMGS = ["1-daftar.jpg", "2-kuliah.jpg", "3-konsultasi.jpg", "4-riset.jpg", "5-wisuda.jpg"];
  var ICON_KEYS = ["user", "video", "chat", "search", "cap"];
  var ICONS = {
    user: "<circle cx='12' cy='8' r='4'/><path d='M4 21c0-4 4-6 8-6s8 2 8 6'/>",
    video: "<rect x='3' y='6' width='13' height='12' rx='2'/><path d='M16 10l5-3v10l-5-3z'/>",
    chat: "<path d='M4 5h16v11H9l-5 4z'/><circle cx='9' cy='10.5' r='.6'/><circle cx='12' cy='10.5' r='.6'/><circle cx='15' cy='10.5' r='.6'/>",
    search: "<circle cx='11' cy='11' r='6'/><path d='M20 20l-4.5-4.5'/>",
    cap: "<path d='M2 9l10-5 10 5-10 5z'/><path d='M6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5'/><path d='M21 9v6'/>"
  };
  function icon(n) { return "<svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' aria-hidden='true'>" + ICONS[n] + "</svg>"; }
  function esc(s) { return String(s).replace(/[<>&"']/g, function (c) { return { "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;", "'": "&#39;" }[c]; }); }

  // ---- Tanggal PMB: cari gelombang yang sedang dibuka ----
  var MON = { jan: 0, feb: 1, mar: 2, apr: 3, mei: 4, may: 4, jun: 5, jul: 6, agu: 7, agt: 7, aug: 7, sep: 8, okt: 9, oct: 9, nov: 10, des: 11, dec: 11 };
  function parseRange(s) {
    var parts = String(s).split(/\s*[–-]\s*/); if (parts.length < 2) return null;
    function pd(x, fbY, fbM) {
      var m = x.trim().match(/^(\d{1,2})(?:\s+([A-Za-z]+))?(?:\s+(\d{4}))?$/); if (!m) return null;
      var mon = m[2] ? MON[m[2].slice(0, 3).toLowerCase()] : fbM; if (mon == null) return null;
      return { d: +m[1], m: mon, y: m[3] ? +m[3] : fbY };
    }
    var e = pd(parts[1]); if (!e || !e.y) return null;
    var b = pd(parts[0], e.y, e.m); if (!b) return null;
    if (b.y === e.y && b.m > e.m) b.y--;
    return { start: new Date(b.y, b.m, b.d), end: new Date(e.y, e.m, e.d, 23, 59), endText: parts[1].trim() };
  }
  function openWave(pmb) {
    var now = new Date();
    for (var i = 0; i < (pmb || []).length; i++) {
      var r = parseRange(pmb[i].daftar);
      if (r && now >= r.start && now <= r.end) return { n: pmb[i].n, end: r.endText };
    }
    return null;
  }

  // ---- Susun isi tiap tahap dari data ----
  function stepsFrom(d) {
    d = d || {};
    var S = TX.steps.map(function (s) { return JSON.parse(JSON.stringify(s)); });
    var w = openWave(d.pmb);
    S[0].chips = [w ? TX.waveOpen(w.n, w.end) : TX.waves(d.pmb ? d.pmb.length : DEF.pmbCount)].concat(S[0].fixed, d.syarat && d.syarat[0] ? [d.syarat[0]] : []);
    var conc = d.konsentrasi ? d.konsentrasi.filter(function (x) { return x.indexOf("·") < 0; }).length : DEF.concCount;
    S[1].chips = (d.kuliah || DEF.kuliah).concat([TX.curr(d), TX.conc(conc)]);
    S[2].chips = S[2].fixed;
    S[3].text = TX.taText(d.ta && d.ta.items ? d.ta.items.length : DEF.taCount);
    var a = d.alumni && d.alumni.n ? d.alumni : DEF.alumni;
    S[4].text = TX.gradText(a); S[4].chips = TX.gradChips(a).filter(Boolean); S[4].confetti = true;
    S.forEach(function (s, i) { s.img = IMGS[i]; s.icon = ICON_KEYS[i]; });
    return S;
  }

  var css = "" +
"#mmj{--ink:#231E15;--navy:#1D2733;--gold:#C9A23F;--gold2:#8A6A1F;--soft:#FBF6EA;padding:64px 24px 40px;font-family:'Plus Jakarta Sans',system-ui,sans-serif;color:var(--ink)}" +
"#mmj *{box-sizing:border-box}" +
"#mmj ul,#mmj ol{list-style:none!important;margin-left:0}#mmj li{list-style:none!important;padding-left:0}#mmj li::before,#mmj li::marker{content:none!important;display:none!important}" +
".mmj-in{max-width:1120px;margin:0 auto}" +
".mmj-eb{font-size:13px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--gold2)}" +
".mmj-h{font-size:32px;font-weight:800;line-height:1.2;margin:8px 0 6px;color:var(--ink)}" +
".mmj-sub{margin:0 0 28px;color:#5b5446;font-size:16px;line-height:1.6}" +
".mmj-stage{display:grid;grid-template-columns:1.1fr 1fr;gap:36px;align-items:center}" +
".mmj-frame{position:relative;height:0;padding-top:75%;border-radius:24px;overflow:hidden;background:var(--soft);box-shadow:0 18px 40px rgba(35,30,21,.14);border:3px solid #fff;outline:1px solid #eadfc4}" +
".mmj-slide{position:absolute;top:0;left:0;right:0;bottom:0;opacity:0;transition:opacity .8s ease}" +
".mmj-slide img{width:100%;height:100%;object-fit:contain;display:block;margin:0;max-width:none;background:#fff;transform:scale(1.04)}" +
".mmj-slide.on{opacity:1}" +
".mmj-slide.on img{animation:mmjZoom 5.6s ease-out forwards}" +
"@keyframes mmjZoom{from{transform:scale(1.04) translateY(4px)}to{transform:scale(1.12) translateY(-6px)}}" +
".mmj-badge{position:absolute;left:16px;top:16px;background:var(--navy);color:#fff;font-weight:800;font-size:14px;padding:7px 14px;border-radius:999px;z-index:3;letter-spacing:.04em}" +
".mmj-conf{position:absolute;top:0;left:0;right:0;bottom:0;pointer-events:none;z-index:2;overflow:hidden}" +
".mmj-conf i{position:absolute;top:-12px;width:9px;height:14px;border-radius:2px;opacity:0;animation:mmjFall 2.8s linear infinite}" +
"@keyframes mmjFall{0%{opacity:0;transform:translateY(0) rotate(0)}10%{opacity:1}100%{opacity:0;transform:translateY(340px) rotate(540deg)}}" +
".mmj-text{min-height:260px}" +
".mmj-num{font-size:64px;font-weight:800;line-height:1;color:transparent;-webkit-text-stroke:2px var(--gold)}" +
".mmj-title{display:flex;align-items:center;gap:12px;font-size:28px;font-weight:800;margin:10px 0 12px;color:var(--ink)}" +
".mmj-title span{width:44px;height:44px;border-radius:50%;background:var(--gold);color:var(--navy);display:grid;place-items:center;flex:none}" +
".mmj-title svg{width:22px;height:22px}" +
".mmj-desc{font-size:17px;line-height:1.65;color:#4a4436;margin:0 0 16px}" +
".mmj-chips{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 16px;padding:0}" +
".mmj-chips li{background:var(--soft);border:1px solid #eadfc4;color:var(--gold2);font-weight:700;font-size:13px;padding:6px 12px;border-radius:999px;margin:0}" +
".mmj-checks{margin:0 0 16px;padding:0;display:grid;gap:8px}" +
".mmj-checks li{display:flex;align-items:center;gap:10px;font-weight:700;font-size:15px;margin:0;opacity:.35;transition:opacity .4s}" +
".mmj-checks li b{width:22px;height:22px;border-radius:6px;border:2px solid var(--gold);display:grid;place-items:center;color:#fff;font-size:13px;transition:background .3s}" +
".mmj-checks li.ok{opacity:1}.mmj-checks li.ok b{background:var(--gold)}" +
".mmj-cta{display:inline-block;background:var(--gold);color:var(--navy)!important;font-weight:800;padding:11px 20px;border-radius:999px;text-decoration:none!important}" +
".mmj-cta:hover{background:#b8912f}" +
".mmj-anim>*{animation:mmjUp .55s ease both}" +
".mmj-anim>*:nth-child(2){animation-delay:.08s}.mmj-anim>*:nth-child(3){animation-delay:.16s}.mmj-anim>*:nth-child(4){animation-delay:.24s}.mmj-anim>*:nth-child(5){animation-delay:.32s}" +
"@keyframes mmjUp{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}" +
".mmj-line{position:relative;display:grid;grid-template-columns:repeat(5,1fr);margin:40px 0 0;padding:0}" +
".mmj-track{position:absolute;left:10%;right:10%;top:24px;height:4px;background:#eadfc4;border-radius:4px}" +
".mmj-fill{position:absolute;left:0;top:0;bottom:0;width:0;background:var(--gold);border-radius:4px}" +
".mmj-walker{position:absolute;top:-30px;width:26px;height:26px;margin-left:-13px;border-radius:50%;background:var(--navy);border:3px solid var(--gold);box-shadow:0 4px 10px rgba(0,0,0,.2)}" +
".mmj-walker:after{content:'';position:absolute;left:50%;bottom:-9px;margin-left:-5px;border:5px solid transparent;border-top-color:var(--gold)}" +
".mmj-node{position:relative;z-index:1;text-align:center;margin:0}" +
".mmj-node button{all:unset;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:8px;width:100%}" +
".mmj-dot{width:52px;height:52px;border-radius:50%;background:#fff;border:3px solid #eadfc4;color:#b9ab86;display:grid;place-items:center;transition:all .35s}" +
".mmj-dot svg{width:22px;height:22px}" +
".mmj-node small{font-size:13px;font-weight:700;color:#8b8370;transition:color .3s;line-height:1.3}" +
".mmj-node.done .mmj-dot{border-color:var(--gold);color:var(--gold)}" +
".mmj-node.on .mmj-dot{background:var(--gold);border-color:var(--gold);color:var(--navy);transform:scale(1.12);box-shadow:0 0 0 7px rgba(201,162,63,.22)}" +
".mmj-node.on small{color:var(--ink)}" +
".mmj-node button:focus-visible .mmj-dot{outline:3px solid var(--navy);outline-offset:3px}" +
".mmj-ctrl{display:flex;gap:8px;margin-top:6px}" +
".mmj-ctrl button{all:unset;cursor:pointer;width:38px;height:38px;border-radius:50%;border:1px solid #d9caa3;display:grid;place-items:center;color:var(--gold2);font-size:15px;background:#fff}" +
".mmj-ctrl button:hover{background:var(--soft)}" +
"@media (max-width:860px){.mmj-stage{grid-template-columns:1fr;gap:20px}.mmj-text{min-height:0}.mmj-h{font-size:26px}.mmj-num{font-size:44px}.mmj-title{font-size:22px}.mmj-node small{font-size:11px}.mmj-dot{width:42px;height:42px}.mmj-track{top:19px}.mmj-line{margin-right:64px}}" +
"@media (prefers-reduced-motion:reduce){#mmj *{animation:none!important;transition:none!important}}";

  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }

  function build() {
    var STEPS = stepsFrom(window.MMHelper && window.MMHelper.data);
    var st = el("style"); st.textContent = css; document.head.appendChild(st);
    var root = el("section"); root.id = "mmj"; root.lang = EN ? "en" : "id"; root.setAttribute("aria-label", TX.aria);
    root.innerHTML =
      "<div class='mmj-in'>" +
      "<span class='mmj-eb'>" + TX.eb + "</span>" +
      "<h2 class='mmj-h'>" + TX.h + "</h2>" +
      "<p class='mmj-sub'>" + TX.sub + "</p>" +
      "<div class='mmj-stage'><div class='mmj-frame'></div><div><div class='mmj-text' aria-live='polite'></div>" +
      "<div class='mmj-ctrl'><button type='button' data-a='prev' aria-label='" + TX.prev + "'>&#10094;</button><button type='button' data-a='play' aria-label='" + TX.pause + "'>&#10073;&#10073;</button><button type='button' data-a='next' aria-label='" + TX.next + "'>&#10095;</button></div></div></div>" +
      "<ol class='mmj-line'><div class='mmj-track'><div class='mmj-fill'></div><div class='mmj-walker' aria-hidden='true'></div></div></ol>" +
      "</div>";

    var frame = root.querySelector(".mmj-frame"), text = root.querySelector(".mmj-text"),
        line = root.querySelector(".mmj-line"), fill = root.querySelector(".mmj-fill"),
        walker = root.querySelector(".mmj-walker"), playBtn = root.querySelector("[data-a=play]");

    var badge = el("span", "mmj-badge", TX.stage + " 1/5"); frame.appendChild(badge);
    var conf = el("div", "mmj-conf"); frame.appendChild(conf);
    var colors = ["#C9A23F", "#1D2733", "#E8C766", "#ffffff"];
    for (var c = 0; c < 18; c++) {
      var p = el("i"); p.style.left = (Math.random() * 100) + "%"; p.style.background = colors[c % 4];
      p.style.animationDelay = (Math.random() * 2.8) + "s"; conf.appendChild(p);
    }
    var slides = STEPS.map(function (s) {
      var d = el("div", "mmj-slide", "<img src='" + BASE + s.img + "' alt='" + esc(s.title) + "' loading='lazy'>");
      frame.appendChild(d); return d;
    });
    var nodes = STEPS.map(function (s, i) {
      var li = el("li", "mmj-node", "<button type='button' aria-label='" + TX.stage + " " + (i + 1) + ": " + esc(s.title) + "'><span class='mmj-dot'>" + icon(s.icon) + "</span><small>" + esc(s.title) + "</small></button>");
      li.firstChild.onclick = function () { go(i); };
      line.appendChild(li); return li;
    });

    var cur = 0, paused = false, visibleFn = function () { return true; }, checkTimers = [], lastNow = 0, elapsed = 0;

    function render(i) {
      var s = STEPS[i];
      var h = "<div class='mmj-num'>0" + (i + 1) + "</div>" +
        "<div class='mmj-title'><span>" + icon(s.icon) + "</span>" + esc(s.title) + "</div>" +
        "<p class='mmj-desc'>" + esc(s.text) + "</p>";
      if (s.chips && s.chips.length) h += "<ul class='mmj-chips'>" + s.chips.map(function (c) { return "<li>" + esc(c) + "</li>"; }).join("") + "</ul>";
      if (s.checks) h += "<ul class='mmj-checks'>" + s.checks.map(function (c) { return "<li><b>&#10003;</b>" + esc(c) + "</li>"; }).join("") + "</ul>";
      if (s.cta) h += "<div><a class='mmj-cta' href='https://pmb.uniku.ac.id' target='_blank' rel='noopener'>" + esc(s.cta) + " &rarr;</a></div>";
      text.className = "mmj-text"; text.innerHTML = h; void text.offsetWidth; text.className = "mmj-text mmj-anim";
      checkTimers.forEach(clearTimeout); checkTimers = [];
      if (s.checks) text.querySelectorAll(".mmj-checks li").forEach(function (li, k) {
        checkTimers.push(setTimeout(function () { li.classList.add("ok"); }, 600 + k * 900));
      });
    }

    function go(i) {
      i = (i + STEPS.length) % STEPS.length;
      cur = i; elapsed = 0;
      slides.forEach(function (s, k) { s.classList.toggle("on", k === i); if (k === i) { var im = s.firstChild; im.style.animation = "none"; void im.offsetWidth; im.style.animation = ""; } });
      nodes.forEach(function (n, k) { n.classList.toggle("on", k === i); n.classList.toggle("done", k < i); });
      badge.textContent = TX.stage + " " + (i + 1) + "/5";
      conf.style.display = STEPS[i].confetti ? "block" : "none";
      render(i);
    }

    function loop(now) {
      requestAnimationFrame(loop);
      var dt = lastNow ? now - lastNow : 0; lastNow = now;
      if (dt > 1000) dt = 0; // abaikan jeda panjang (tab tersembunyi)
      if (!paused && visibleFn()) elapsed += dt;
      if (elapsed >= STEP_MS) go(cur + 1);
      var frac = Math.min((cur + Math.min(elapsed / STEP_MS, 1)) / (STEPS.length - 1), 1);
      fill.style.width = (frac * 100) + "%";
      walker.style.left = (frac * 100) + "%";
    }

    root.querySelector("[data-a=prev]").onclick = function () { go(cur - 1); };
    root.querySelector("[data-a=next]").onclick = function () { go(cur + 1); };
    playBtn.onclick = function () {
      paused = !paused;
      playBtn.innerHTML = paused ? "&#9654;" : "&#10073;&#10073;";
      playBtn.setAttribute("aria-label", paused ? TX.play : TX.pause);
    };

    // Data baru dari website: perbarui isi tanpa mengulang animasi
    document.addEventListener("mmh:data", function (e) {
      STEPS = stepsFrom(e.detail);
      render(cur);
    });

    go(0);
    // "Terlihat" = sebagian seksi ada di layar DAN tab sedang aktif. Dihitung ulang tiap frame,
    // jadi animasi lanjut lagi setelah pengunjung kembali dari aplikasi/tab lain.
    var onScreen = true;
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (es) { onScreen = es[es.length - 1].isIntersecting; }, { threshold: 0, rootMargin: "-15% 0px -15% 0px" }).observe(root);
    }
    visibleFn = function () { return onScreen && !document.hidden; };
    requestAnimationFrame(loop);
    return root;
  }

  // Posisi: setelah seksi "Kenapa MM UNIKU" / "Why MM UNIKU", sebelum "Investasi Pendidikan" / "Your education investment"
  var DBG = window.__mmdbg = window.__mmdbg || {};
  DBG.journeyRan = true;
  function place(root) {
    var target = document.getElementById("mmj-here");
    if (target) { target.appendChild(root); DBG.placedBy = "mmj-here"; return true; }
    var secs = [].slice.call(document.querySelectorAll("section"));
    DBG.sections = secs.length;
    // textContent tidak bergantung pada tata letak/terlihat atau tidaknya elemen
    var txt = function (s) { return (s.textContent || "").replace(/\s+/g, " ").trim(); };
    var find = function (re) { return secs.filter(function (s) { return s !== root && !root.contains(s) && re.test(txt(s)); })[0]; };
    var after = find(/^(KENAPA|WHY) MM UNIKU/i);
    if (after) { after.parentNode.insertBefore(root, after.nextSibling); DBG.placedBy = "after-why"; return true; }
    var before = find(/^(INVESTASI PENDIDIKAN|YOUR EDUCATION INVESTMENT)/i);
    if (before) { before.parentNode.insertBefore(root, before); DBG.placedBy = "before-investment"; return true; }
    DBG.firstSections = secs.slice(0, 8).map(function (s) { return txt(s).slice(0, 24); });
    return false;
  }

  function init() {
    var r = build(), tries = 0;
    (function attempt() {
      tries++; DBG.placeTries = tries;
      if (place(r)) { DBG.placed = true; return; }
      if (tries < 40) setTimeout(attempt, 250); // tunggu sampai ±10 detik bila tema memuat seksi belakangan
      else { DBG.placed = false; r.remove(); }
    })();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
