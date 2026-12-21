/* MM Tycoon: Bangun Kuningan — versi ringan (4 masalah: usaha, karier, relasi, suasana baru)
   Pesan inti: tanpa ilmu, setiap jalan pintas menambah masalah; dengan ilmu dari kelas, masalah selesai.
   Fakta MM menginduk ke web (data-fakta di halaman 328/330/332), teks cadangan di FK. */
(function(){
var R=document.getElementById('ty'),IMG=R.getAttribute('data-img')||'img/',DAFTAR=R.getAttribute('data-daftar')||'/penerimaan/#daftar',LORONG=R.getAttribute('data-lorong')||'/adventure/';
document.documentElement.classList.add('mmw-on');
var Q=new URLSearchParams(location.search),PAMERAN=Q.get('pameran')==='1';
var $=function(id){return document.getElementById(id);};
var FNT='"Plus Jakarta Sans","Poppins",system-ui,sans-serif';

/* ---------- FAKTA dari web ---------- */
var FK={
 'kurikulum':[330,'Kurikulum lengkap 54 SKS dengan pilihan konsentrasi SDM, Pemasaran, atau Keuangan.'],
 'jadwal-jumat':[332,'Jumat 14.00–18.30 WIB'],
 'jadwal-pekan':[332,'Sabtu & Minggu 08.00–15.30 WIB'],
 'lapangan':[328,'Mahasiswa berdiskusi dengan pimpinan instansi pemerintah dan pelaku usaha di lokasi mereka.'],
 'tugas-akhir':[328,'Tugas akhir magister dapat berbentuk tesis atau non-tesis (publikasi ilmiah, karya, proyek pemberdayaan, magang berbasis proyek, atau prestasi lomba).'],
 'rpl-masa':[330,'Masa studi: 12 bulan (3 semester)'],
 'reg-masa':[330,'Masa studi: mulai 18 bulan'],
 'akr-label':[330,'Akreditasi Baik Sekali'],
 'rpl-syarat':[330,'Syarat RPL: ijazah S1, lulus S1 minimal 2 tahun, dan pengalaman kerja minimal 5 tahun.'],
 'global':[328,'Dr. Dede Djuniardi, dosen MM sekaligus Kepala KUIKH UNIKU, mendampingi 60 pelaku UKM dalam Hong Kong Business Collaboration Mission 2026.']};
var F={};Object.keys(FK).forEach(function(k){F[k]=FK[k][1];});
function f(k){return F[k]||'';}
function clean(t){return String(t||'').replace(/\s+/g,' ').trim();}
function loadF(){var key='mm-fakta-v1';try{var c=JSON.parse(sessionStorage.getItem(key)||'null');if(c&&Date.now()-c.t<36e5){Object.keys(FK).forEach(function(k){if(c.m[k])F[k]=c.m[k];});return;}}catch(e){}
 if(!window.fetch||!window.DOMParser||location.protocol==='file:'||!/uniku\.ac\.id$/.test(location.hostname))return;
 var ids=[];Object.keys(FK).forEach(function(k){if(ids.indexOf(FK[k][0])<0)ids.push(FK[k][0]);});
 Promise.all(ids.map(function(id){return fetch('/wp-json/wp/v2/pages/'+id+'?_fields=content',{credentials:'omit'}).then(function(r){return r.ok?r.json():null;}).catch(function(){return null;});})).then(function(js){
  var m={};js.forEach(function(j){if(!j||!j.content)return;var d=new DOMParser().parseFromString(j.content.rendered,'text/html');
   d.querySelectorAll('[data-fakta]').forEach(function(e){var k=e.getAttribute('data-fakta'),t=clean(e.textContent);if(FK[k]&&t&&!m[k])m[k]=t;});});
  Object.keys(FK).forEach(function(k){if(m[k])F[k]=m[k];});});}
function fakta(judul,isi){return '<div class="fakta"><div class="kick">Fakta MM UNIKU · '+judul+'</div>'+isi+'<em>Sumber: mm.uniku.ac.id</em></div>';}

/* ---------- Analitik (hanya bila GA4 sudah aktif setelah izin) ---------- */
function T(ev,p){try{if(window.gtag)window.gtag('event','tyc_'+ev,p||{});}catch(e){}}


/* ---------- Suara (mulai setelah ketuk; tombol 🔊/🔇; mode pameran default mati) ---------- */
var SNDP=R.getAttribute('data-snd')||IMG.replace(/img\/$/,'snd/');
var SND=(function(){var on=true,A={},ok=false;try{var v=localStorage.getItem('mm-tyc-suara');if(v!==null)on=v==='1';else if(PAMERAN)on=false;}catch(e){if(PAMERAN)on=false;}
 var VAR=['v-waduh','v-nambah','v-beres','v-lulus'],LG=['id','su','jv','en'],last='';
 var K=['s-koin','s-turun','s-kartu','s-langkah','s-tepuk','s-klakson','v-sepi','v-rame'];VAR.forEach(function(v){LG.forEach(function(l){K.push(v+'-'+l);});});
 var AC=null,B={},G=null;
 function ctx(){try{if(!AC){var C=window.AudioContext||window.webkitAudioContext;if(C){AC=new C();G=AC.createGain();G.connect(AC.destination);}}if(AC&&AC.state!=='running'&&AC.resume)AC.resume();}catch(e){}}
 function unlock(){ctx();if(!AC)return;try{var b=AC.createBuffer(1,1,22050),s=AC.createBufferSource();s.buffer=b;s.connect(G);s.start(0);}catch(e){}}
 function html(k){var a=new Audio(SNDP+k+'.mp3');a.preload='auto';A[k]=a;}
 function load(k){if(!AC){html(k);return;}fetch(SNDP+k+'.mp3').then(function(r){if(!r.ok)throw 0;return r.arrayBuffer();}).then(function(buf){var done=function(d){B[k]=d;},fail=function(){html(k);};var pr=AC.decodeAudioData(buf,done,fail);if(pr&&pr.then)pr.then(done,fail);}).catch(function(){html(k);});}
 function siap(){try{if(navigator.audioSession)navigator.audioSession.type='playback';}catch(e){}unlock();if(ok)return;ok=true;K.forEach(load);
  ['pointerdown','touchend','click'].forEach(function(ev){document.addEventListener(ev,function(){if(on)unlock();},{passive:true});});}
 function p(k){if(VAR.indexOf(k)>-1){var c=LG.filter(function(l){return l!==last;});last=c[Math.floor(Math.random()*c.length)];k=k+'-'+last;}if(!on)return;var vol=k.charAt(0)==='v'?1:.55;
  if(AC&&B[k]){try{ctx();var s=AC.createBufferSource(),g=AC.createGain();g.gain.value=vol;s.buffer=B[k];s.connect(g);g.connect(G);s.start(0);}catch(e){}return;}
  if(!A[k])return;try{var a=A[k];a.currentTime=0;a.volume=vol;var pr=a.play();if(pr&&pr.catch)pr.catch(function(){});}catch(e){}}
 function btn(){var b=$('snd');if(b){b.textContent=on?'🔊':'🔇';b.setAttribute('aria-label',on?'Matikan suara':'Nyalakan suara');}}
 function tog(){on=!on;try{localStorage.setItem('mm-tyc-suara',on?'1':'0');}catch(e){}btn();if(on){siap();p('s-koin');}}
 return {siap:siap,p:p,tog:tog,btn:btn};})();
/* ---------- Latar + berjalan ---------- */
var RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
var NAMA={'warung-sepi':'Warung Nasi Ceu Imas','toko-kosong':'Toko oleh-oleh Rasa Kuningan',r2:'Kelas hybrid',r1:'Ruang diskusi',r3:'Ruang sidang','karier-mentok':'Kantor','karier-terbuka':'Kantor','relasi-sepi':'Meja kerja','relasi-hidup':'Ruang diskusi kantor',jenuh:'Meja kerja',segar:'Meja kerja'};
var POS={'karier-mentok':'40%','karier-terbuka':'40%','relasi-sepi':'35%','relasi-hidup':'40%',jenuh:'40%',segar:'45%'};
['w1','w2','w3','w4','warung-bangkit','toko-tertata'].forEach(function(k){var i=new Image();i.src=IMG+k+'.webp';});
function setBg(k,pos){var b=$('bg'),b2=$('bg2'),tag=$('tag');b.style.backgroundImage='url('+IMG+k+'.webp)';b.style.backgroundPosition=(pos||POS[k]||'50%')+' 50%';
 b2.style.transition='none';b2.style.opacity=0;b2.style.backgroundImage='';void b2.offsetWidth;b2.style.transition='';
 tag.hidden=!/^r\d/.test(k);tag.textContent='Ilustrasi ruangan';}
function bangkit(k,o){var b2=$('bg2');b2.style.backgroundImage='url('+IMG+k+'.webp)';b2.style.backgroundPosition=$('bg').style.backgroundPosition;requestAnimationFrame(function(){b2.style.opacity=o;});}
function jalan(k,cb){setBg(k,'0%');if(RM){setBg(k);return cb();}
 var st=$('stg'),w=$('wk'),fr=0,done=false,lb=document.createElement('div'),sk=document.createElement('button');
 lb.className='wlbl';lb.textContent='Menuju '+(NAMA[k]||'');sk.className='skip';sk.textContent='Lewati ›';st.appendChild(lb);st.appendChild(sk);
 w.hidden=false;w.style.transition='none';w.style.left='-30%';w.src=IMG+'w1.webp';void w.offsetWidth;w.style.transition='';st.classList.add('walking');
 var iv=setInterval(function(){fr=(fr+1)%4;w.src=IMG+'w'+(fr+1)+'.webp';},150);SND.p('s-langkah');var sv=setInterval(function(){SND.p('s-langkah');},620);
 requestAnimationFrame(function(){requestAnimationFrame(function(){w.style.left='62%';$('bg').style.backgroundPosition=(POS[k]||'50%')+' 50%';});});
 function end(){if(done)return;done=true;clearInterval(iv);clearInterval(sv);st.classList.remove('walking');w.hidden=true;lb.remove();sk.remove();cb();}
 sk.addEventListener('click',end);setTimeout(end,2500);}
function emem(pose,txt){var e=$('emem');e.src=IMG+pose+'.webp';e.classList.remove('hop');void e.offsetWidth;e.classList.add('hop');$('say').innerHTML=txt||'';}

/* ---------- Status ---------- */
var S,SNAP;
function baru(){S={b:{p:50,t:50,r:50},sem:0,stk:[],selesai:0,ilmu:[],jalan:[],sidang:0};}
function lbl(k){return CUR.L[k].split(' ')[0];}
function renderBars(hit){['p','t','r'].forEach(function(k){var el=R.querySelector('.bar[data-b="'+k+'"]'),v=S.b[k];el.querySelector('.l span').textContent=CUR.L[k];
 el.querySelector('b').textContent=v;el.querySelector('i').style.width=v+'%';el.classList.toggle('low',v<=20);
 if(hit&&hit[k]){el.classList.remove('hit');void el.offsetWidth;el.classList.add('hit');}});
 var t=S.b.t,face=t>=70?'😄':t>=45?'🙂':t>=25?'😟':'😫';$('crew').innerHTML='<small>'+CUR.crew+'</small>'+[0,1,2].map(function(i){return '<span>'+(i===2&&t>=45&&t<70?'😐':face)+'</span>';}).join('');
 var open=S.stk.filter(function(m){return !m.done;}).length,st=$('stk');st.innerHTML='';
 for(var i=0;i<Math.max(open,0);i++){var x=document.createElement('i');x.style.top=(16-i*6)+'px';st.appendChild(x);}
 st.classList.toggle('ok',open===0);$('stkt').textContent=open?('Masalah '+open):'Masalah beres';}
function efek(d){var hit={},pops=$('pops'),n=0;Object.keys(d).forEach(function(k){if(!d[k])return;S.b[k]=Math.max(0,Math.min(100,S.b[k]+d[k]));hit[k]=1;
 var p=document.createElement('span');p.className='pop '+(d[k]>0?'p':'n');p.textContent=(d[k]>0?'+':'')+d[k]+' '+lbl(k);p.style.left=(10+n*30)+'%';p.style.top='55%';p.style.animationDelay=(n*.15)+'s';pops.appendChild(p);n++;
 setTimeout(function(){p.remove();},2000);});renderBars(hit);
 var habis=Object.keys(S.b).filter(function(k){return S.b[k]<=0;});if(habis.length){setTimeout(function(){gameOver(habis[0]);},700);return true;}return false;}
function semLbl(){$('sem').textContent=S.sem<3?('Semester '+(S.sem+1)+' dari 3'):'Lulus';}
function sh(html){var s=$('sh');s.innerHTML=html;s.scrollTop=0;}
function on(sel,fn){R.querySelectorAll(sel).forEach(function(el){el.addEventListener('click',fn);});}
function dl(d){return Object.keys(d).filter(function(k){return d[k];}).map(function(k){return (d[k]>0?'+':'')+d[k]+' '+lbl(k);}).join('  ');}

/* ---------- Isi: 4 masalah, masing-masing 2 semester + tugas akhir ---------- */
function KL1(bg,txt){return {bg:'r2',judul:'Kelas Jumat sore (hybrid)',emem:['headset',txt||'Masuk kelas dulu, ya. Kelasnya hybrid, jadi tetap bisa sambil bekerja. Pilih 2 Kartu Ilmu.'],
 fakta:function(){return fakta('Jadwal kuliah',f('jadwal-jumat')+' dan '+f('jadwal-pekan')+', hybrid.');}};}
function KL2(txt){return {bg:'r1',judul:'Kuliah Lapangan',emem:['tablet',txt||'Minggu ini Kuliah Lapangan: belajar langsung dari pimpinan instansi dan pelaku usaha. Pilih 2 Kartu Ilmu.'],
 fakta:function(){return fakta('Kuliah Lapangan',f('lapangan'));}};}
function tutupKur(){return fakta('Kurikulum',f('kurikulum'))+'<p>Kartu Ilmu tadi sejalan dengan tiga konsentrasi MM UNIKU.</p>';}
var SC={
 usaha:{ic:'🏪',pilih:'Usahaku lesu',sub:'Omzet turun, bingung mulai dari mana',L:{p:'💰 Profit',t:'😊 Tim',r:'⭐ Reputasi'},crew:'Tim',balik:'Kembali ke usaha',vk:'v-sepi',vl:'v-rame',
  ta:'Data dan langkah yang sudah kamu jalankan di warung dan toko oleh-oleh kamu susun menjadi tugas akhir, lalu dipresentasikan di depan penguji.',
  gelar:{p:'Manajer Paling Cuan se-Kuningan',t:'Manajer Paling Disayang Karyawan',r:'Manajer Paling Dipercaya Pelanggan'},
  sem:[
 {judul:'Selamatkan Warung',bg:'warung-sepi',after:'warung-bangkit',masalah:'Omzet turun 30%',
  cerita:'Kamu mengelola <b>Warung Nasi Ceu Imas</b> sambil mulai kuliah S2 MM. Tiga bulan terakhir omzet turun 30%, padahal harga bahan baku naik. Apa yang kamu lakukan?',
  emem:['pikir','Waduh, omzet turun. Pilih cepat, ya. Kita lihat hasilnya.'],
  pintas:[
   {t:'Potong biaya: kurangi porsi dan rumahkan 1 karyawan',d:{p:10,t:-20,r:-10},baru:'Karyawan kesal, porsi dikeluhkan pelanggan'},
   {t:'Naikkan harga semua menu Rp3.000',d:{p:5,t:-5,r:-20},baru:'Pelanggan pindah ke warung sebelah'}],
  kelas:KL1(0,'Masuk kelas dulu, ya. Kelasnya hybrid, jadi tetap bisa sambil mengurus warung. Pilih 2 Kartu Ilmu.'),
  ilmu:[
   {id:'k1',bd:'Keuangan',ic:'💰',t:'Hitung untung tiap menu',s:'Sering ada menu yang laris tapi ternyata rugi.',solusi:'Hitung modal tiap menu. Dua menu yang ternyata rugi dihapus, harga menu lain tetap.',d:{p:15,t:5,r:5}},
   {id:'m1',bd:'Pemasaran',ic:'📣',t:'Kenali pelangganmu',s:'Siapa yang datang, jam berapa, dan apa yang mereka cari?',solusi:'Ternyata banyak pekerja kantor. Kamu buat paket makan siang yang bisa dipesan lewat WhatsApp.',d:{p:15,t:0,r:15}},
   {id:'s1',bd:'SDM',ic:'🤝',t:'Libatkan tim',s:'Orang yang diajak memutuskan akan ikut menjaga hasilnya.',solusi:'Karyawan diajak mencari pemborosan bersama. Ide terbaik dapat bonus kecil.',d:{p:10,t:20,r:5}}],
  tutup:tutupKur},
 {judul:'Naik Kelas',bg:'toko-kosong',after:'toko-tertata',masalah:'Stok habis saat rombongan datang',sfx:'s-klakson',
  cerita:'Warungmu kini punya etalase oleh-oleh <b>Rasa Kuningan</b>. Sabtu pagi, bus rombongan wisata berhenti: 40 orang ingin memborong tape dan kue, padahal stok tinggal 10 paket!',
  emem:['pikir','Rombongan sudah antre! Cepat, ambil keputusan.'],
  pintas:[
   {t:'Ambil stok cepat dari pemasok yang belum dikenal, harga 2 kali lipat',d:{p:-15,t:-10,r:-5},baru:'Kualitas tidak terjamin, tim lembur dadakan'},
   {t:'Tolak saja, bilang stok habis',d:{p:-10,t:0,r:-15},baru:'Rombongan kecewa, ulasan bintang 2'}],
  kelas:KL2('Minggu ini Kuliah Lapangan: belajar langsung dari pelaku usaha. Pilih 2 Kartu Ilmu.'),
  ilmu:[
   {id:'k2',bd:'Keuangan',ic:'📦',t:'Stok pengaman',s:'Catat pola penjualan, siapkan cadangan untuk hari ramai.',solusi:'Penjualan dicatat. Stok cadangan disiapkan untuk akhir pekan dan musim libur.',d:{p:15,t:5,r:10}},
   {id:'m2',bd:'Pemasaran',ic:'🛒',t:'Sistem pre-order',s:'Pesanan besar tidak harus ditolak.',solusi:'Rombongan memesan di muka. Paket diantar ke penginapan mereka besok pagi.',d:{p:15,t:0,r:15}},
   {id:'s2',bd:'SDM',ic:'🧩',t:'Kemitraan dan bagi tugas',s:'Usaha kecil bisa tumbuh bersama tetangganya.',solusi:'Tiga perajin tape tetangga jadi pemasok tetap. Tim dibagi per tugas, tidak ada lembur dadakan.',d:{p:5,t:15,r:15}}],
  tutup:function(){return '<p>Masalah di lapangan dibawa ke kelas, lalu ilmunya dibawa pulang lagi ke usaha.</p>';}}],
  soal:[
 {q:'Omzet usaha turun. Langkah pertama yang paling tepat?',o:['Langsung naikkan harga semua produk','Cek dulu data biaya dan data pelanggan','Kurangi jumlah karyawan'],a:1,x:'Keputusan yang baik dimulai dari data, bukan dari panik.'},
 {q:'Kenapa karyawan diajak mencari solusi bersama?',o:['Supaya pekerjaan mereka bertambah','Supaya manajer bisa santai','Supaya mereka ikut memiliki dan menjaga hasilnya'],a:2,x:'Orang yang dilibatkan cenderung mendukung perubahan.'},
 {q:'Pelajaran dari rombongan turis yang memborong stok?',o:['Siapkan sistem stok dan pesanan untuk hari ramai','Tolak saja pesanan besar','Ambil stok apa saja asal cepat'],a:0,x:'Masalah yang berulang diselesaikan dengan sistem, bukan dengan tambal sulam.'}]},

 karier:{ic:'📈',pilih:'Karier mentok karena gelar',sub:'Kerja bagus, tapi gugur di syarat pendidikan',L:{p:'📈 Kinerja',t:'😊 Tim',r:'⭐ Reputasi'},crew:'Tim',balik:'Kembali ke kantor',vk:'v-waduh',vl:'v-beres',
  ta:'Proyek perbaikan yang kamu pimpin di kantor kamu susun menjadi tugas akhir, lalu dipresentasikan di depan penguji.',
  gelar:{p:'Calon Pemimpin Paling Siap',t:'Pemimpin Paling Disayang Tim',r:'Profesional Paling Dipercaya'},
  sem:[
 {judul:'Pintu yang Tertutup',bg:'karier-mentok',after:'karier-terbuka',masalah:'Gugur di syarat pendidikan',
  cerita:'Sudah 8 tahun bekerja, kinerjamu paling bagus di bagian. Saat ada lowongan kepala bagian, berkasmu gugur karena syarat pendidikan. Apa yang kamu lakukan?<br><small style="color:#6B604C">Kisah fiktif. Syarat jabatan mengikuti aturan instansi masing-masing.</small>',
  emem:['pikir','Waduh, kinerjanya bagus tapi pintunya tertutup. Pilih langkahmu.'],
  pintas:[
   {t:'Pasrah, tunggu saja kesempatan berikutnya',d:{p:-15,t:-5,r:-10},baru:'Motivasi turun, kerja jadi asal selesai'},
   {t:'Pindah kerja ke mana saja asal ada jabatan',d:{p:5,t:-20,r:-10},baru:'Mulai dari nol, jaringan lama hilang'}],
  kelas:KL1(0,'Lewat jalur RPL, pengalaman kerjamu diakui. Kelasnya hybrid, tetap bisa sambil bekerja. Pilih 2 Kartu Ilmu.'),
  kfakta:function(){return fakta('Jalur RPL',f('rpl-syarat')+' '+f('rpl-masa')+'.');},
  ilmu:[
   {id:'ks1',bd:'SDM',ic:'🧭',t:'Pimpin tanpa menunggu jabatan',s:'Kepemimpinan terlihat dari tindakan, bukan dari kursi.',solusi:'Kamu memimpin proyek lintas bagian. Atasan melihat langsung kemampuanmu memimpin.',d:{p:15,t:15,r:10}},
   {id:'kk1',bd:'Keuangan',ic:'📊',t:'Bicara dengan angka',s:'Usulan yang berhitung lebih mudah disetujui.',solusi:'Laporanmu kini memuat biaya dan manfaat. Usulanmu disetujui pimpinan.',d:{p:20,t:0,r:10}},
   {id:'km1',bd:'Pemasaran',ic:'🎯',t:'Kenali kebutuhan "pelanggan" internal',s:'Bagian lain juga pelangganmu.',solusi:'Kamu memetakan kebutuhan bagian lain dan menawarkan solusi. Namamu mulai dikenal.',d:{p:10,t:5,r:20}}],
  tutup:tutupKur},
 {judul:'Dipercaya Memimpin',bg:'karier-terbuka',masalah:'Tim menolak cara kerja baru',
  cerita:'Kamu ditunjuk memimpin tim sementara. Kamu ingin memakai cara kerja baru, tapi tim terbiasa dengan cara lama dan mulai menolak.',
  emem:['pikir','Ujian kepemimpinan pertama. Hati-hati, ya.'],
  pintas:[
   {t:'Paksakan aturan baru lewat surat teguran',d:{p:5,t:-20,r:-10},baru:'Tim diam-diam menolak'},
   {t:'Biarkan saja cara lama',d:{p:-15,t:5,r:-10},baru:'Target bagian meleset'}],
  kelas:KL2(),
  ilmu:[
   {id:'ks2',bd:'SDM',ic:'🤝',t:'Libatkan tim dan uji coba kecil',s:'Perubahan diterima bila tim ikut merancangnya.',solusi:'Tim diajak merancang dan mencoba cara baru di satu kegiatan kecil dulu. Hasilnya meyakinkan.',d:{p:10,t:20,r:10}},
   {id:'kk2',bd:'Keuangan',ic:'📏',t:'Ukur hasil dengan data',s:'Data menenangkan perdebatan.',solusi:'Kamu tunjukkan data sebelum dan sesudah. Tim melihat sendiri manfaatnya.',d:{p:15,t:5,r:10}},
   {id:'km2',bd:'Pemasaran',ic:'💬',t:'Komunikasikan manfaatnya',s:'Orang bertanya: apa untungnya bagi saya?',solusi:'Kamu jelaskan manfaat cara baru bagi tiap anggota tim, bukan hanya bagi atasan.',d:{p:5,t:15,r:15}}],
  tutup:function(){return '<p>Gelar membuka pintu syarat. Kemampuanlah yang membuatmu dipilih.</p>';}}],
  soal:[
 {q:'Gelar S2 paling bermanfaat untuk karier bila…',o:['Hanya dipajang di profil','Disertai kemampuan memimpin dan bicara dengan data','Dipakai untuk menuntut jabatan'],a:1,x:'Gelar membuka pintu, kemampuan yang membuatmu dipilih.'},
 {q:'Tim menolak cara kerja baru. Langkah terbaik?',o:['Paksakan dengan teguran','Biarkan saja cara lama','Libatkan tim dan uji coba kecil dulu'],a:2,x:'Perubahan lebih mudah diterima bila tim ikut merancangnya.'},
 {q:'Di jalur RPL, pengalaman kerjamu…',o:['Diakui dan dikaitkan dengan kuliah','Tidak ada artinya','Membuat tugas akhir tidak perlu'],a:0,x:'RPL mengakui pengalaman kerja, tapi tugas akhir tetap wajib.'}]},

 relasi:{ic:'🤝',pilih:'Relasiku itu-itu saja',sub:'Butuh mitra dan peluang baru',L:{p:'💰 Peluang',t:'😊 Semangat',r:'🤝 Jejaring'},crew:'Rasa',balik:'Kembali ke keseharian',vk:'v-waduh',vl:'v-beres',
  ta:'Pengalaman membangun kerja sama yang sudah kamu jalankan kamu susun menjadi tugas akhir, lalu dipresentasikan di depan penguji.',
  gelar:{p:'Pemburu Peluang se-Kuningan',t:'Kolaborator Paling Asyik',r:'Raja Jejaring Kuningan'},
  sem:[
 {judul:'Lingkaran yang Sempit',bg:'relasi-sepi',after:'relasi-hidup',masalah:'Relasi itu-itu saja',
  cerita:'Usaha dan pekerjaanmu jalan, tapi setiap butuh mitra, info peluang, atau teman diskusi, kamu selalu mentok di lingkar kenalan yang sama.',
  emem:['pikir','Hmm, mau cari relasi baru dari mana, ya?'],
  pintas:[
   {t:'Gabung 20 grup WhatsApp sekaligus',d:{p:0,t:-10,r:-10},baru:'Notifikasi banjir, tapi tidak ada yang kenal kamu'},
   {t:'Andalkan satu kenalan "orang dalam"',d:{p:5,t:-5,r:-20},baru:'Semua peluang bergantung pada satu orang'}],
  kelas:KL1(),
  ilmu:[
   {id:'rm1',bd:'Pemasaran',ic:'✨',t:'Bangun citra diri',s:'Orang mengingat yang memberi nilai.',solusi:'Kamu berbagi studi kasus usahamu di kelas. Teman sekelas yang berbeda profesi mulai bertanya dan mengajak diskusi.',d:{p:10,t:5,r:20}},
   {id:'rs1',bd:'SDM',ic:'👥',t:'Kolaborasi lintas profesi',s:'Kelompok yang beragam melihat lebih banyak sisi.',solusi:'Tugas kelompok bersama teman berbeda latar belakang membuka cara pandang dan kenalan baru.',d:{p:10,t:15,r:15}},
   {id:'rk1',bd:'Keuangan',ic:'🧮',t:'Nilai kerja sama dengan angka',s:'Kerja sama yang sehat untung untuk kedua pihak.',solusi:'Kamu belajar menilai tawaran kerja sama dengan hitungan, bukan sekadar sungkan.',d:{p:20,t:5,r:5}}],
  tutup:tutupKur},
 {judul:'Bertemu Calon Mitra',bg:'relasi-hidup',masalah:'Gugup di depan calon mitra',
  cerita:'Saat Kuliah Lapangan, kamu bertemu pimpinan yang sedang mencari pemasok. Kesempatan emas, tapi kamu gugup.',
  emem:['pikir','Ini kesempatan! Mau ambil langkah apa?'],
  pintas:[
   {t:'Diam saja, nanti juga ada kesempatan lain',d:{p:-10,t:-10,r:-5},baru:'Kesempatan diambil orang lain'},
   {t:'Langsung sodorkan brosur dan minta order',d:{p:-5,t:0,r:-15},baru:'Kesannya terlalu memaksa'}],
  kelas:KL2(),
  ilmu:[
   {id:'rm2',bd:'Pemasaran',ic:'👂',t:'Dengarkan kebutuhannya dulu',s:'Tanya sebelum menawarkan.',solusi:'Kamu bertanya soal kebutuhan mereka. Diskusi berlanjut ke pertemuan berikutnya.',d:{p:15,t:5,r:15}},
   {id:'rs2',bd:'SDM',ic:'🌱',t:'Rawat hubungan jangka panjang',s:'Relasi tumbuh dari tindak lanjut.',solusi:'Kamu menindaklanjuti dengan sopan dan menawarkan bantuan kecil lebih dulu.',d:{p:5,t:10,r:20}},
   {id:'rk2',bd:'Keuangan',ic:'📄',t:'Tawaran yang jelas angkanya',s:'Mitra suka kepastian.',solusi:'Proposal kerja sama singkat dengan hitungan jelas. Mudah dipelajari dan disetujui.',d:{p:20,t:5,r:10}}],
  tutup:function(){return fakta('Kiprah MM',f('global'));}}],
  soal:[
 {q:'Jejaring yang kuat dibangun dengan…',o:['Memberi nilai dan menjaga hubungan','Gabung grup sebanyak-banyaknya','Mengandalkan satu orang dalam'],a:0,x:'Relasi bertahan karena saling memberi manfaat.'},
 {q:'Bertemu calon mitra penting. Langkah pertama?',o:['Langsung sodorkan brosur','Diam menunggu','Dengarkan dulu kebutuhannya'],a:2,x:'Tawaran yang tepat berawal dari memahami kebutuhan.'},
 {q:'Kenapa belajar bersama teman beda profesi bermanfaat?',o:['Supaya bisa titip absen','Membuka cara pandang dan peluang kerja sama','Tidak ada manfaatnya'],a:1,x:'Kelas yang beragam adalah jejaring pertama di S2.'}]},

 segar:{ic:'🌿',pilih:'Jenuh, butuh suasana baru',sub:'Rutinitas sama tiap hari, ide mandek',L:{p:'⚡ Energi',t:'😊 Semangat',r:'💡 Ide'},crew:'Rasa',balik:'Kembali ke meja kerja',vk:'v-waduh',vl:'v-beres',
  ta:'Ide-ide baru yang kamu bawa dari kelas dan lapangan ke tempat kerja kamu susun menjadi tugas akhir, lalu dipresentasikan di depan penguji.',
  gelar:{p:'Manajer Paling Bertenaga',t:'Manajer Paling Ceria',r:'Gudang Ide Kuningan'},
  sem:[
 {judul:'Terjebak Rutinitas',bg:'jenuh',after:'segar',masalah:'Jenuh dengan rutinitas',
  cerita:'Setiap hari sama: datang, kerjakan laporan, pulang malam. Ilmu terasa mandek dan ide makin jarang muncul.',
  emem:['pikir','Kelihatannya capek sekali. Mau coba apa?'],
  pintas:[
   {t:'Ambil cuti, liburan sebentar',d:{p:5,t:-10,r:-10},baru:'Pulang liburan, kerjaan menumpuk, jenuh lagi'},
   {t:'Scroll medsos sampai larut malam',d:{p:-20,t:-5,r:-5},baru:'Kurang tidur, makin lelah'}],
  kelas:KL1(),
  ilmu:[
   {id:'gs1',bd:'SDM',ic:'⏱️',t:'Kelola energi dan waktu',s:'Bukan kerja lebih lama, tapi lebih tertata.',solusi:'Kamu menata ulang jadwal mingguan. Kerja lebih fokus dan tidak lembur sampai larut.',d:{p:20,t:10,r:5}},
   {id:'gm1',bd:'Pemasaran',ic:'🔍',t:'Lihat dari kacamata pelanggan',s:'Sudut pandang baru memunculkan ide baru.',solusi:'Kasus nyata di kelas memberimu ide segar untuk pekerjaanmu.',d:{p:5,t:10,r:20}},
   {id:'gk1',bd:'Keuangan',ic:'✂️',t:'Ukur yang penting saja',s:'Tidak semua laporan perlu dibuat.',solusi:'Kamu pangkas laporan yang tidak pernah dipakai. Waktu kerja lebih lega.',d:{p:15,t:10,r:10}}],
  tutup:tutupKur},
 {judul:'Tenggat Bertabrakan',bg:'segar',masalah:'Tugas kuliah bertabrakan dengan tenggat kantor',
  cerita:'Kuliah Lapangan dan tugas kelompok jatuh di minggu yang sama dengan tenggat laporan kantor.',
  emem:['pikir','Minggu yang padat! Atur langkahmu.'],
  pintas:[
   {t:'Bolos Kuliah Lapangan',d:{p:5,t:-10,r:-15},baru:'Ketinggalan diskusi, ide kering lagi'},
   {t:'Begadang, kerjakan semuanya sendiri',d:{p:-20,t:-5,r:0},baru:'Badan drop'}],
  kelas:KL2(),
  ilmu:[
   {id:'gs2',bd:'SDM',ic:'🧩',t:'Bagi tugas kelompok',s:'Tim yang baik saling menopang.',solusi:'Tugas kelompok dibagi sesuai kekuatan tiap anggota. Semua selesai tepat waktu.',d:{p:10,t:15,r:10}},
   {id:'gk2',bd:'Keuangan',ic:'🗂️',t:'Urutkan prioritas',s:'Dampak besar dan tenggat dekat lebih dulu.',solusi:'Kamu urutkan tugas berdasarkan dampak dan tenggat. Tidak ada yang tercecer.',d:{p:20,t:5,r:5}},
   {id:'gm2',bd:'Pemasaran',ic:'💡',t:'Bawa ide dari lapangan',s:'Yang dilihat di lapangan bisa dicoba di kantor.',solusi:'Ide dari Kuliah Lapangan kamu terapkan di kantor. Atasan terkesan.',d:{p:5,t:10,r:20}}],
  tutup:function(){return '<p>Keluar dari rutinitas, pulang membawa ilmu.</p>';}}],
  soal:[
 {q:'Cara mengatasi jenuh yang paling bertahan lama?',o:['Liburan, lalu kembali ke pola yang sama','Belajar hal baru dan menata ulang cara kerja','Scroll medsos'],a:1,x:'Suasana baru yang produktif lebih awet daripada pelarian sesaat.'},
 {q:'Tugas menumpuk. Langkah terbaik?',o:['Urutkan prioritas dan bagi tugas','Begadang sendirian','Tunda semuanya'],a:0,x:'Prioritas dan kerja tim membuat beban terasa ringan.'},
 {q:'Kuliah Lapangan bermanfaat karena…',o:['Bisa jalan-jalan saja','Tidak ada kelas','Melihat langsung praktik di instansi dan usaha'],a:2,x:'Belajar dari praktik nyata memunculkan ide baru.'}]}
};
var CUR=SC.usaha,SEM=CUR.sem,SOAL=CUR.soal;

/* ---------- Layar ---------- */
function mulai(key){CUR=SC[key]||SC.usaha;SEM=CUR.sem;SOAL=CUR.soal;$('start').style.display='none';SND.siap();baru();renderBars();T('mulai',{pameran:PAMERAN?1:0,masalah:key});semester(0);}
function semester(i){S.sem=i;semLbl();SNAP=JSON.parse(JSON.stringify(S));if(i===2)return tugasAkhir();
 var M=SEM[i];sh('');jalan(M.bg,function(){S.stk.push({t:M.masalah,done:false});renderBars();emem(M.emem[0],M.emem[1]);if(M.sfx)SND.p(M.sfx);setTimeout(function(){SND.p(i===0?CUR.vk:'v-waduh');},M.sfx?900:150);
 sh('<div class="kick">Semester '+(i+1)+' · '+M.judul+'</div><h2>'+M.masalah+'!</h2><p>'+M.cerita+'</p>'+
  M.pintas.map(function(o,k){return '<button class="opt bad" data-k="'+k+'">'+o.t+'<small>Jalan pintas: cepat diputuskan</small></button>';}).join(''));
 on('.opt',function(){var o=M.pintas[+this.getAttribute('data-k')];S.jalan.push(o.t);T('pintas',{sem:i+1,pilih:+this.getAttribute('data-k')});
  var mati=efek(o.d);S.stk.push({t:o.baru,done:false});renderBars();if(mati)return;SND.p('s-turun');setTimeout(function(){SND.p('v-nambah');},600);
  emem('tunjuk','Masalah lama belum beres, sekarang <b>tambah satu</b>. Jalan pintas sering begitu.');
  sh('<div class="kick">Akibatnya</div><div class="akibat">'+dl(o.d)+'<br><b>Masalah baru:</b> '+o.baru+'</div>'+
   '<div class="mstack">'+S.stk.map(function(m){return '<div>'+m.t+'</div>';}).join('')+'</div>'+
   '<p>Tanpa ilmu, setiap pilihan ada ruginya. Yuk cari jalan keluarnya di kelas.</p><button class="btn dk" id="kls">Masuk kelas →</button>');
  on('#kls',function(){kelas(i);});});});}
function kelas(i){var M=SEM[i],K=M.kelas,pick=[];sh('');jalan(K.bg,function(){emem(K.emem[0],K.emem[1]);
 sh('<div class="kick">'+K.judul+'</div><h2>Pilih 2 Kartu Ilmu</h2>'+(M.kfakta?M.kfakta():K.fakta())+
  '<div class="ilmu">'+M.ilmu.map(function(c){return '<div class="kartu" data-id="'+c.id+'"><span class="ic">'+c.ic+'</span><span class="bd">'+c.bd+'</span><b>'+c.t+'</b>'+c.s+'</div>';}).join('')+'</div>'+
  '<button class="btn" id="bawa" disabled>Bawa 2 kartu ini pulang</button>');
 on('.kartu',function(){SND.p('s-kartu');var id=this.getAttribute('data-id'),x=pick.indexOf(id);if(x>-1)pick.splice(x,1);else{if(pick.length>=2)pick.shift();pick.push(id);}
  R.querySelectorAll('.kartu').forEach(function(el){el.classList.toggle('on',pick.indexOf(el.getAttribute('data-id'))>-1);});$('bawa').disabled=pick.length<2;});
 on('#bawa',function(){S.ilmu=S.ilmu.concat(pick);T('ilmu',{sem:i+1,kartu:pick.join(',')});terapkan(i,pick);});});}
function terapkan(i,pick){var M=SEM[i],dipakai=0;sh('');jalan(M.bg,function(){emem('headset','Kamu kembali dengan ilmu baru. <b>Terapkan</b> kedua kartumu!');
 var C=M.ilmu.filter(function(c){return pick.indexOf(c.id)>-1;});
 function draw(){var open=S.stk.filter(function(m){return !m.done;});
  sh('<div class="kick">'+CUR.balik+'</div><h2>Sekarang ada jalan keluar</h2>'+
   '<div class="mstack">'+S.stk.map(function(m){return '<div class="'+(m.done?'done':'')+'">'+m.t+'</div>';}).join('')+'</div>'+
   C.map(function(c,k){return '<button class="opt'+(c.used?' ok':'')+'" data-k="'+k+'"'+(c.used?' disabled':'')+'>'+c.ic+' '+c.solusi+'<small>'+(c.used?'Diterapkan · '+dl(c.d):'Kartu Ilmu '+c.bd+': '+c.t)+'</small></button>';}).join('')+
   (open.length?'':'<div class="akibat g"><b>Semua masalah semester ini selesai.</b></div>'+M.tutup()+'<button class="btn" id="lanjut">'+(i<1?'Lanjut ke Semester 2 →':'Lanjut ke Semester 3 →')+'</button>'));
  on('.opt:not([disabled])',function(){var c=C[+this.getAttribute('data-k')];c.used=true;dipakai++;
   var m=S.stk.filter(function(x){return !x.done;})[0];if(m){m.done=true;S.selesai++;}
   efek(c.d);if(M.after)bangkit(M.after,dipakai<2?.5:1);SND.p('s-koin');if(dipakai>=2)setTimeout(function(){SND.p(i===0?CUR.vl:'v-beres');},500);emem('jempol',dipakai<2?'Satu masalah beres! Terapkan kartu berikutnya.':'Lihat itu: masalahnya <b>berkurang</b>, bukan bertambah.');draw();});
  on('#lanjut',function(){S.stk=[];C.forEach(function(c){delete c.used;});T('semester',{sem:i+1,p:S.b.p,t:S.b.t,r:S.b.r});semester(i+1);});}
 draw();});}
function tugasAkhir(){sh('');jalan('r1',function(){S.stk.push({t:'Tugas akhir',done:false});renderBars();emem('tunjuk','Masalah yang sudah kamu selesaikan bisa jadi <b>bahan tugas akhir</b>.');
 sh('<div class="kick">Semester 3 · Tugas Akhir</div><h2>Masalahmu jadi bahan tugas akhir</h2><p>Kamu tidak perlu mencari masalah baru. '+CUR.ta+'</p>'+
  fakta('Tugas akhir',f('tugas-akhir'))+'<button class="btn dk" id="sid">Masuk ruang sidang →</button>');
 on('#sid',function(){sidang();});});}
function sidang(ulang){if(!ulang){sh('');return jalan('r3',function(){sidang(true);});}S.sidang=0;var hasil=[],i=0;emem('tablet','Tenang. Jawab dari pengalamanmu di semester 1 dan 2.');
 function tanya(){var s=SOAL[i];
  sh('<div class="kick">Sidang Akhir · Pertanyaan '+(i+1)+' dari 3</div><div class="prog">'+SOAL.map(function(_,k){return '<i class="'+(k<hasil.length?(hasil[k]?'ok':'no'):k===i?'on':'')+'"></i>';}).join('')+'</div>'+
   '<h2>'+s.q+'</h2>'+s.o.map(function(o,k){return '<button class="opt" data-k="'+k+'">'+o+'</button>';}).join(''));
  on('.opt',function(){var k=+this.getAttribute('data-k'),ok=k===s.a;hasil.push(ok);if(ok)S.sidang++;SND.p(ok?'s-koin':'s-turun');
   R.querySelectorAll('.opt').forEach(function(b,j){b.disabled=true;if(j===s.a)b.classList.add('ok');else if(j===k)b.classList.add('no');});
   if(efek(ok?{r:5}:{r:-8}))return;emem(ok?'jempol':'pikir',(ok?'Tepat! ':'Belum tepat. ')+s.x);
   var nx=document.createElement('button');nx.className='btn dk';nx.textContent=i<2?'Pertanyaan berikutnya →':'Lihat keputusan penguji →';$('sh').appendChild(nx);nx.scrollIntoView({behavior:'smooth',block:'nearest'});
   nx.addEventListener('click',function(){i++;if(i<3)tanya();else putus();});});}
 function putus(){T('sidang',{benar:S.sidang});if(S.sidang>=2){var m=S.stk.filter(function(x){return !x.done;})[0];if(m){m.done=true;S.selesai++;}renderBars();return lulus();}
  emem('pikir','Penguji minta kamu presentasi ulang. Tidak apa-apa, revisi itu bagian dari belajar.');
  sh('<div class="kick">Keputusan penguji</div><h2>Presentasi ulang</h2><p>Kamu menjawab benar '+S.sidang+' dari 3. Lulus butuh minimal 2 jawaban benar.</p><button class="btn" id="ul">Coba sidang lagi</button>');on('#ul',function(){sidang(true);});}
 tanya();}
function judul(){var b=S.b,top=['p','t','r'].sort(function(x,y){return b[y]-b[x];})[0];
 return CUR.gelar[top];}
function lulus(){S.sem=3;semLbl();setBg('r3');emem('toga','Selamat! Kamu lulus jadi <b>Manajer Kuningan</b>.');confetti();SND.p('s-tepuk');setTimeout(function(){SND.p('v-lulus');},700);
 var sem=S.sidang===3?'Lulus sempurna':'Lulus dengan revisi',nm='';try{if(!PAMERAN)nm=localStorage.getItem('mm-tyc-nama')||'';}catch(e){}
 T('lulus',{predikat:S.sidang,selesai:S.selesai,masalah:CUR.pilih});
 sh('<div class="kick">'+sem+' · '+S.selesai+' masalah selesai</div><h2>Kuliah tidak menambah masalah. Kuliah menyelesaikannya.</h2>'+
  '<div class="cert"><input id="nm" maxlength="40" placeholder="Tulis namamu untuk sertifikat (opsional)" value="'+nm.replace(/"/g,'&quot;')+'"><img id="cimg" alt="Sertifikat Manajer Kuningan"></div>'+
  '<div class="row2"><button class="btn dk" id="bagi">Bagikan</button><button class="btn ln" id="simpan">Simpan gambar</button></div>'+
  '<a class="btn" id="daftar" href="'+DAFTAR+'">Daftar MM UNIKU</a>'+
  '<p class="note">'+f('akr-label')+' · RPL '+f('rpl-masa').replace(/^Masa studi:\s*/i,'')+' · Reguler '+f('reg-masa').replace(/^Masa studi:\s*/i,'')+'</p>'+
  '<div class="row2" style="margin-top:8px"><a class="btn ln" href="'+LORONG+'" id="lor">Jelajahi Lorong MM</a><button class="btn ln" id="lagi">'+(PAMERAN?'Pemain berikutnya':'Main lagi')+'</button></div>'+
  (document.querySelector('.mmh-launch')?'<button class="btn ln" id="tanya" style="margin-top:8px">Tanya Kang Emem</button>':'')+'<p class="note">Kisah dan usaha dalam game ini fiktif. Sertifikat permainan, bukan dokumen resmi.</p>');
 var cv=null,BL=null;function gambar(){cDraw($('nm').value.trim(),function(c){cv=c;BL=null;try{$('cimg').src=c.toDataURL('image/jpeg',.9);c.toBlob(function(b){BL=b;},'image/jpeg',.92);}catch(e){if(window.console)console.warn('[Tycoon] sertifikat',e);}});}
 gambar();var tm;$('nm').addEventListener('input',function(){clearTimeout(tm);tm=setTimeout(function(){try{if(!PAMERAN)localStorage.setItem('mm-tyc-nama',$('nm').value.trim());}catch(e){}gambar();},350);});
 function simpan(){if(!BL)return;var a=document.createElement('a');a.download='sertifikat-manajer-kuningan.jpg';a.href=URL.createObjectURL(BL);document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();},1500);}
 on('#simpan',function(){T('sertifikat',{aksi:'simpan'});simpan();});
 on('#bagi',function(){T('sertifikat',{aksi:'bagikan'});var txt='Aku lulus jadi Manajer Kuningan di MM Tycoon! Kuliah tidak menambah masalah, kuliah menyelesaikannya. Coba main: https://mm.uniku.ac.id/tycoon/';
  var fl=null;try{if(BL)fl=new File([BL],'sertifikat-manajer-kuningan.jpg',{type:'image/jpeg'});}catch(e){}
  if(fl&&navigator.canShare&&navigator.canShare({files:[fl]}))navigator.share({files:[fl],text:txt}).catch(function(){});
  else if(navigator.share)navigator.share({text:txt}).catch(function(){});
  else{simpan();window.open('https://wa.me/?text='+encodeURIComponent(txt),'_blank');}});
 on('#daftar',function(){T('daftar',{dari:'sertifikat'});});
 on('#lagi',function(){T('ulang',{});reset();});
 on('#lor',function(){T('cta',{ke:'lorong'});});
 on('#tanya',function(){T('cta',{ke:'helpdesk'});var l=document.querySelector('.mmh-launch');if(l)l.click();});
 if(PAMERAN){clearTimeout(window._tyIdle);window._tyIdle=setTimeout(reset,120000);}}
function gameOver(k){T('gameover',{sem:S.sem+1,bar:k});SND.p('s-turun');var nm=CUR.L[k].replace(/^\S+\s/,'');
 $('ovb').innerHTML='<div class="big">'+lbl(k)+'</div><h3>Bar '+nm+' habis</h3><p>Semuanya goyah karena terlalu banyak jalan pintas. Ulangi semester ini, coba pilih dengan lebih hati-hati.</p><button class="btn" id="ulang">Ulang semester ini</button>';
 $('ov').classList.add('on');on('#ulang',function(){$('ov').classList.remove('on');S=JSON.parse(JSON.stringify(SNAP));S.stk=S.stk.slice(0);renderBars();semester(S.sem);});}
function confetti(){var c=$('conf');c.innerHTML='';for(var i=0;i<40;i++){var x=document.createElement('i');x.style.left=Math.random()*100+'%';x.style.background=['#C9A23F','#F4E3B5','#8A6A1F','#fff'][i%4];x.style.animationDelay=(Math.random()*.8)+'s';c.appendChild(x);}setTimeout(function(){c.innerHTML='';},3600);}

/* ---------- Sertifikat 1080x1350 ---------- */
var LOGO=null;function cLogo(cb){if(LOGO)return cb(LOGO);var i=new Image();i.crossOrigin='anonymous';i.onload=function(){LOGO=i;cb(i);};i.onerror=function(){cb(null);};i.src=IMG+'logo-mm.png?c=1';}
var TOGA=null;function cToga(cb){if(TOGA)return cb(TOGA);var i=new Image();i.crossOrigin='anonymous';i.onload=function(){TOGA=i;cb(i);};i.onerror=function(){cb(null);};i.src=IMG+'toga.webp?c=1';}
function rr(x,a,b,w,h,r){x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath();}
function cDraw(name,cb){cLogo(function(lg){cToga(function(tg){var c=document.createElement('canvas'),W=1080,H=1350;c.width=W;c.height=H;var x=c.getContext('2d');
 x.fillStyle='#FAF6EC';x.fillRect(0,0,W,H);x.strokeStyle='#C9A23F';x.lineWidth=10;x.strokeRect(30,30,W-60,H-60);x.lineWidth=2;x.strokeRect(50,50,W-100,H-100);
 x.fillStyle='#231E15';x.fillRect(66,66,W-132,260);x.textAlign='center';
 if(lg){var lh=58,lw=lg.width/lg.height*lh,pw=lw+44;x.fillStyle='#fff';rr(x,W/2-pw/2,88,pw,lh+22,16);x.fill();x.drawImage(lg,W/2-lw/2,99,lw,lh);}
 x.fillStyle='#fff';x.font='800 68px '+FNT;x.fillText('Selamat! Kamu lulus jadi',W/2,240);x.fillStyle='#C9A23F';x.font='800 64px '+FNT;x.fillText('Manajer Kuningan',W/2,306);
 if(tg){var th=430,tw=tg.width/tg.height*th;x.drawImage(tg,W-120-tw,360,tw,th);}
 x.textAlign='left';x.fillStyle='#6B604C';x.font='600 30px '+FNT;x.fillText('Diberikan kepada',110,410);
 var nm=name||'Calon Manajer Kuningan',fs=58;do{x.font='800 '+fs+'px '+FNT;fs-=2;}while(x.measureText(nm).width>620&&fs>28);x.fillStyle='#231E15';x.fillText(nm,110,480);x.fillStyle='#6B604C';x.font='600 24px '+FNT;x.fillText('Masalah yang diselesaikan: '+CUR.pilih,110,520);
 x.fillStyle='#8A6A1F';x.font='800 34px '+FNT;x.fillText('Gelar kehormatan:',110,560);x.fillStyle='#231E15';x.font='800 40px '+FNT;
 var w=judul().split(' '),l1=w.slice(0,3).join(' '),l2=w.slice(3).join(' ');x.fillText(l1,110,612);x.fillText(l2,110,660);
 [[CUR.L.p,'p'],[CUR.L.t,'t'],[CUR.L.r,'r']].forEach(function(b,i){var y=720+i*62;x.fillStyle='#3A3226';x.font='700 28px '+FNT;x.fillText(b[0],110,y+24);
  x.fillStyle='#E6DAC0';rr(x,330,y,330,24,12);x.fill();x.fillStyle='#C9A23F';rr(x,330,y,Math.max(24,330*S.b[b[1]]/100),24,12);x.fill();x.fillStyle='#231E15';x.font='800 26px '+FNT;x.fillText(String(S.b[b[1]]),676,y+22);});
 x.fillStyle='#fff';rr(x,110,920,W-220,150,22);x.fill();x.strokeStyle='#E6DAC0';x.lineWidth=3;x.stroke();x.textAlign='center';
 x.fillStyle='#2f7d43';x.font='800 40px '+FNT;x.fillText(S.selesai+' masalah selesai · '+(S.sidang===3?'Lulus sempurna':'Lulus dengan revisi'),W/2,985);
 x.fillStyle='#3A3226';x.font='600 30px '+FNT;x.fillText('Kuliah tidak menambah masalah, kuliah menyelesaikannya.',W/2,1035);
 x.fillStyle='#231E15';x.fillRect(66,1110,W-132,170);x.fillStyle='#F4E3B5';x.font='700 32px '+FNT;x.fillText('Main MM Tycoon dan kenali S2 MM di',W/2,1178);
 x.fillStyle='#C9A23F';x.font='800 46px '+FNT;x.fillText('mm.uniku.ac.id/tycoon',W/2,1238);
 x.fillStyle='#8A6A1F';x.font='600 20px '+FNT;x.fillText('Sertifikat permainan, bukan dokumen resmi · '+new Date().toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'}),W/2,1093);
 cb(c);});});}

/* ---------- Layar awal ---------- */
function reset(){clearTimeout(window._tyIdle);CUR=SC.usaha;baru();renderBars();$('sem').textContent='MM Tycoon';$('say').innerHTML='';$('ov').classList.remove('on');startScreen();}
function startScreen(lewat){var s=$('start');s.style.display='flex';var md=Q.get('mode');
 if(!lewat&&md!=='cepat'){if(md==='santai'){santai();return;}
  s.innerHTML='<div class="lg"><img src="'+IMG+'logo-mm.png" alt="Magister Manajemen UNIKU"></div>'+
  '<h1>MM Tycoon<span>Bangun Kuningan</span></h1><div class="tl">Kuliah tidak menambah masalah.<br>Kuliah menyelesaikannya.</div>'+
  '<img class="em" src="'+IMG+'sambut.webp" alt="Kang Emem">'+
  '<div class="ask">Mau main yang mana?</div><div class="pick">'+
  '<button class="pk" data-mode="cepat"><span>⚡</span><b>Main cepat · ±5 menit</b><small>Pilih masalahmu, selesaikan dengan Kartu Ilmu, dapat sertifikat.</small></button>'+
  '<button class="pk" data-mode="santai"><span>🏪</span><b>Main santai · ±6 menit</b><small>Kelola warung Ceu Imas, ikut kuliah, lihat warungnya berubah.</small></button></div>'+
  '<div class="fic">Kisah dalam game ini fiktif.</div>';
  on('.pk',function(){var m=this.getAttribute('data-mode');T('mode',{m:m});if(m==='santai')santai();else startScreen(1);});return;}
 s.innerHTML='<div class="lg"><img src="'+IMG+'logo-mm.png" alt="Magister Manajemen UNIKU"></div>'+
 '<h1>MM Tycoon<span>Bangun Kuningan</span></h1><div class="tl">Kuliah tidak menambah masalah.<br>Kuliah menyelesaikannya.</div>'+
 '<img class="em" src="'+IMG+'sambut.webp" alt="Kang Emem">'+
 '<div class="ask">Apa masalahmu sekarang?</div><div class="pick">'+Object.keys(SC).map(function(k){var c=SC[k];return '<button class="pk" data-m="'+k+'"><span>'+c.ic+'</span><b>'+c.pilih+'</b><small>'+c.sub+'</small></button>';}).join('')+'</div>'+
 '<div class="fic">±5 menit · 🎓 Kartu Ilmu dari kelas · 📜 sertifikat di akhir<br>Kisah dalam game ini fiktif.</div>';
 on('.pk',function(){mulai(this.getAttribute('data-m'));});}
/* Mode santai: dimuat dari folder santai/ (CSS+markup lalu santai.js) */
function santai(){var S0=R.getAttribute('data-santai')||IMG.replace(/img\/$/,'santai/'),w=$('tyw')||R.parentNode;
 $('start').innerHTML='<div class="tl">Membuka warung Ceu Imas...</div>';
 fetch(S0+'santai-wp.html').then(function(r){if(!r.ok)throw 0;return r.text();}).then(function(h){w.innerHTML=h.split('__S__').join(S0);
  var sc=document.createElement('script');sc.src=S0+'santai.js';document.body.appendChild(sc);
  try{history.replaceState(null,'',location.pathname+'?mode=santai'+location.hash);}catch(e){}}).catch(function(){startScreen(1);});}
loadF();baru();renderBars();SND.btn();on('#snd',function(){SND.tog();});setBg('warung-sepi');$('emem').src=IMG+'sambut.webp';startScreen();
})();
