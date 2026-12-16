/* MM Tycoon: Bangun Kuningan — versi ringan (tester 1 tokoh)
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
 'akr-label':[330,'Akreditasi Baik Sekali']};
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

/* ---------- Latar + berjalan ---------- */
var RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
var NAMA={'warung-sepi':'Warung Nasi Ceu Imas','toko-kosong':'Toko oleh-oleh Rasa Kuningan',r2:'Kelas hybrid',r1:'Ruang diskusi',r3:'Ruang sidang'};
['w1','w2','w3','w4','warung-bangkit','toko-tertata'].forEach(function(k){var i=new Image();i.src=IMG+k+'.webp';});
function setBg(k,pos){var b=$('bg'),b2=$('bg2'),tag=$('tag');b.style.backgroundImage='url('+IMG+k+'.webp)';b.style.backgroundPosition=(pos||'50%')+' 50%';
 b2.style.transition='none';b2.style.opacity=0;b2.style.backgroundImage='';void b2.offsetWidth;b2.style.transition='';
 tag.hidden=!/^r\d/.test(k);tag.textContent='Ilustrasi ruangan';}
function bangkit(k,o){var b2=$('bg2');b2.style.backgroundImage='url('+IMG+k+'.webp)';b2.style.backgroundPosition=$('bg').style.backgroundPosition;requestAnimationFrame(function(){b2.style.opacity=o;});}
function jalan(k,cb){setBg(k,'0%');if(RM){setBg(k);return cb();}
 var st=$('stg'),w=$('wk'),fr=0,done=false,lb=document.createElement('div'),sk=document.createElement('button');
 lb.className='wlbl';lb.textContent='Menuju '+(NAMA[k]||'');sk.className='skip';sk.textContent='Lewati ›';st.appendChild(lb);st.appendChild(sk);
 w.hidden=false;w.style.transition='none';w.style.left='-30%';w.src=IMG+'w1.webp';void w.offsetWidth;w.style.transition='';st.classList.add('walking');
 var iv=setInterval(function(){fr=(fr+1)%4;w.src=IMG+'w'+(fr+1)+'.webp';},150);
 requestAnimationFrame(function(){requestAnimationFrame(function(){w.style.left='62%';$('bg').style.backgroundPosition='50% 50%';});});
 function end(){if(done)return;done=true;clearInterval(iv);st.classList.remove('walking');w.hidden=true;lb.remove();sk.remove();cb();}
 sk.addEventListener('click',end);setTimeout(end,2500);}
function emem(pose,txt){var e=$('emem');e.src=IMG+pose+'.webp';e.classList.remove('hop');void e.offsetWidth;e.classList.add('hop');$('say').innerHTML=txt||'';}

/* ---------- Status ---------- */
var S,SNAP;
function baru(){S={b:{p:50,t:50,r:50},sem:0,stk:[],selesai:0,ilmu:[],jalan:[],sidang:0};}
function lbl(k){return {p:'💰',t:'😊',r:'⭐'}[k];}
function renderBars(hit){['p','t','r'].forEach(function(k){var el=R.querySelector('.bar[data-b="'+k+'"]'),v=S.b[k];
 el.querySelector('b').textContent=v;el.querySelector('i').style.width=v+'%';el.classList.toggle('low',v<=20);
 if(hit&&hit[k]){el.classList.remove('hit');void el.offsetWidth;el.classList.add('hit');}});
 var t=S.b.t,face=t>=70?'😄':t>=45?'🙂':t>=25?'😟':'😫';$('crew').innerHTML='<small>Tim</small>'+[0,1,2].map(function(i){return '<span>'+(i===2&&t>=45&&t<70?'😐':face)+'</span>';}).join('');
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

/* ---------- Isi semester ---------- */
var SEM=[
 {judul:'Selamatkan Warung',bg:'warung-sepi',after:'warung-bangkit',masalah:'Omzet turun 30%',
  cerita:'Kamu mengelola <b>Warung Nasi Ceu Imas</b> sambil mulai kuliah S2 MM. Tiga bulan terakhir omzet turun 30%, padahal harga bahan baku naik. Apa yang kamu lakukan?',
  emem:['pikir','Waduh, omzet turun. Pilih cepat, ya. Kita lihat hasilnya.'],
  pintas:[
   {t:'Potong biaya: kurangi porsi dan rumahkan 1 karyawan',d:{p:10,t:-20,r:-10},baru:'Karyawan kesal, porsi dikeluhkan pelanggan'},
   {t:'Naikkan harga semua menu Rp3.000',d:{p:5,t:-5,r:-20},baru:'Pelanggan pindah ke warung sebelah'}],
  kelas:{bg:'r2',judul:'Kelas Jumat sore (hybrid)',emem:['headset','Masuk kelas dulu, ya. Kelasnya hybrid, jadi tetap bisa sambil mengurus warung. Pilih 2 Kartu Ilmu.'],
   fakta:function(){return fakta('Jadwal kuliah',f('jadwal-jumat')+' dan '+f('jadwal-pekan')+', hybrid.');}},
  ilmu:[
   {id:'k1',bd:'Keuangan',ic:'💰',t:'Hitung untung tiap menu',s:'Sering ada menu yang laris tapi ternyata rugi.',solusi:'Hitung modal tiap menu. Dua menu yang ternyata rugi dihapus, harga menu lain tetap.',d:{p:15,t:5,r:5}},
   {id:'m1',bd:'Pemasaran',ic:'📣',t:'Kenali pelangganmu',s:'Siapa yang datang, jam berapa, dan apa yang mereka cari?',solusi:'Ternyata banyak pekerja kantor. Kamu buat paket makan siang yang bisa dipesan lewat WhatsApp.',d:{p:15,t:0,r:15}},
   {id:'s1',bd:'SDM',ic:'🤝',t:'Libatkan tim',s:'Orang yang diajak memutuskan akan ikut menjaga hasilnya.',solusi:'Karyawan diajak mencari pemborosan bersama. Ide terbaik dapat bonus kecil.',d:{p:10,t:20,r:5}}],
  tutup:function(){return fakta('Kurikulum',f('kurikulum'))+'<p>Tiga kartu tadi sejalan dengan tiga konsentrasi MM UNIKU.</p>';}},
 {judul:'Naik Kelas',bg:'toko-kosong',after:'toko-tertata',masalah:'Stok habis saat rombongan datang',
  cerita:'Warungmu kini punya etalase oleh-oleh <b>Rasa Kuningan</b>. Sabtu pagi, bus rombongan wisata berhenti: 40 orang ingin memborong tape dan kue, padahal stok tinggal 10 paket!',
  emem:['pikir','Rombongan sudah antre! Cepat, ambil keputusan.'],
  pintas:[
   {t:'Ambil stok cepat dari pemasok yang belum dikenal, harga 2 kali lipat',d:{p:-15,t:-10,r:-5},baru:'Kualitas tidak terjamin, tim lembur dadakan'},
   {t:'Tolak saja, bilang stok habis',d:{p:-10,t:0,r:-15},baru:'Rombongan kecewa, ulasan bintang 2'}],
  kelas:{bg:'r1',judul:'Kuliah Lapangan',emem:['tablet','Minggu ini Kuliah Lapangan: belajar langsung dari pelaku usaha. Pilih 2 Kartu Ilmu.'],
   fakta:function(){return fakta('Kuliah Lapangan',f('lapangan'));}},
  ilmu:[
   {id:'k2',bd:'Keuangan',ic:'📦',t:'Stok pengaman',s:'Catat pola penjualan, siapkan cadangan untuk hari ramai.',solusi:'Penjualan dicatat. Stok cadangan disiapkan untuk akhir pekan dan musim libur.',d:{p:15,t:5,r:10}},
   {id:'m2',bd:'Pemasaran',ic:'🛒',t:'Sistem pre-order',s:'Pesanan besar tidak harus ditolak.',solusi:'Rombongan memesan di muka. Paket diantar ke penginapan mereka besok pagi.',d:{p:15,t:0,r:15}},
   {id:'s2',bd:'SDM',ic:'🧩',t:'Kemitraan dan bagi tugas',s:'Usaha kecil bisa tumbuh bersama tetangganya.',solusi:'Tiga perajin tape tetangga jadi pemasok tetap. Tim dibagi per tugas, tidak ada lembur dadakan.',d:{p:5,t:15,r:15}}],
  tutup:function(){return '<p>Masalah di lapangan dibawa ke kelas, lalu ilmunya dibawa pulang lagi ke usaha.</p>';}}
];
var SOAL=[
 {q:'Omzet usaha turun. Langkah pertama yang paling tepat?',o:['Langsung naikkan harga semua produk','Cek dulu data biaya dan data pelanggan','Kurangi jumlah karyawan'],a:1,x:'Keputusan yang baik dimulai dari data, bukan dari panik.'},
 {q:'Kenapa karyawan diajak mencari solusi bersama?',o:['Supaya pekerjaan mereka bertambah','Supaya manajer bisa santai','Supaya mereka ikut memiliki dan menjaga hasilnya'],a:2,x:'Orang yang dilibatkan cenderung mendukung perubahan.'},
 {q:'Pelajaran dari rombongan turis yang memborong stok?',o:['Siapkan sistem stok dan pesanan untuk hari ramai','Tolak saja pesanan besar','Ambil stok apa saja asal cepat'],a:0,x:'Masalah yang berulang diselesaikan dengan sistem, bukan dengan tambal sulam.'}];

/* ---------- Layar ---------- */
function mulai(){$('start').style.display='none';baru();renderBars();T('mulai',{pameran:PAMERAN?1:0});semester(0);}
function semester(i){S.sem=i;semLbl();SNAP=JSON.parse(JSON.stringify(S));if(i===2)return tugasAkhir();
 var M=SEM[i];sh('');jalan(M.bg,function(){S.stk.push({t:M.masalah,done:false});renderBars();emem(M.emem[0],M.emem[1]);
 sh('<div class="kick">Semester '+(i+1)+' · '+M.judul+'</div><h2>'+M.masalah+'!</h2><p>'+M.cerita+'</p>'+
  M.pintas.map(function(o,k){return '<button class="opt bad" data-k="'+k+'">'+o.t+'<small>Jalan pintas: cepat diputuskan</small></button>';}).join(''));
 on('.opt',function(){var o=M.pintas[+this.getAttribute('data-k')];S.jalan.push(o.t);T('pintas',{sem:i+1,pilih:+this.getAttribute('data-k')});
  var mati=efek(o.d);S.stk.push({t:o.baru,done:false});renderBars();if(mati)return;
  emem('tunjuk','Masalah lama belum beres, sekarang <b>tambah satu</b>. Jalan pintas sering begitu.');
  sh('<div class="kick">Akibatnya</div><div class="akibat">'+dl(o.d)+'<br><b>Masalah baru:</b> '+o.baru+'</div>'+
   '<div class="mstack">'+S.stk.map(function(m){return '<div>'+m.t+'</div>';}).join('')+'</div>'+
   '<p>Tanpa ilmu, setiap pilihan ada ruginya. Yuk cari jalan keluarnya di kelas.</p><button class="btn dk" id="kls">Masuk kelas →</button>');
  on('#kls',function(){kelas(i);});});});}
function kelas(i){var M=SEM[i],K=M.kelas,pick=[];sh('');jalan(K.bg,function(){emem(K.emem[0],K.emem[1]);
 sh('<div class="kick">'+K.judul+'</div><h2>Pilih 2 Kartu Ilmu</h2>'+K.fakta()+
  '<div class="ilmu">'+M.ilmu.map(function(c){return '<div class="kartu" data-id="'+c.id+'"><span class="ic">'+c.ic+'</span><span class="bd">'+c.bd+'</span><b>'+c.t+'</b>'+c.s+'</div>';}).join('')+'</div>'+
  '<button class="btn" id="bawa" disabled>Bawa 2 kartu ini pulang</button>');
 on('.kartu',function(){var id=this.getAttribute('data-id'),x=pick.indexOf(id);if(x>-1)pick.splice(x,1);else{if(pick.length>=2)pick.shift();pick.push(id);}
  R.querySelectorAll('.kartu').forEach(function(el){el.classList.toggle('on',pick.indexOf(el.getAttribute('data-id'))>-1);});$('bawa').disabled=pick.length<2;});
 on('#bawa',function(){S.ilmu=S.ilmu.concat(pick);T('ilmu',{sem:i+1,kartu:pick.join(',')});terapkan(i,pick);});});}
function terapkan(i,pick){var M=SEM[i],dipakai=0;sh('');jalan(M.bg,function(){emem('headset','Kamu kembali dengan ilmu baru. <b>Terapkan</b> kedua kartumu!');
 var C=M.ilmu.filter(function(c){return pick.indexOf(c.id)>-1;});
 function draw(){var open=S.stk.filter(function(m){return !m.done;});
  sh('<div class="kick">Kembali ke usaha</div><h2>Sekarang ada jalan keluar</h2>'+
   '<div class="mstack">'+S.stk.map(function(m){return '<div class="'+(m.done?'done':'')+'">'+m.t+'</div>';}).join('')+'</div>'+
   C.map(function(c,k){return '<button class="opt'+(c.used?' ok':'')+'" data-k="'+k+'"'+(c.used?' disabled':'')+'>'+c.ic+' '+c.solusi+'<small>'+(c.used?'Diterapkan · '+dl(c.d):'Kartu Ilmu '+c.bd+': '+c.t)+'</small></button>';}).join('')+
   (open.length?'':'<div class="akibat g"><b>Semua masalah semester ini selesai.</b></div>'+M.tutup()+'<button class="btn" id="lanjut">'+(i<1?'Lanjut ke Semester 2 →':'Lanjut ke Semester 3 →')+'</button>'));
  on('.opt:not([disabled])',function(){var c=C[+this.getAttribute('data-k')];c.used=true;dipakai++;
   var m=S.stk.filter(function(x){return !x.done;})[0];if(m){m.done=true;S.selesai++;}
   efek(c.d);bangkit(M.after,dipakai<2?.5:1);emem('jempol',dipakai<2?'Satu masalah beres! Terapkan kartu berikutnya.':'Lihat itu: masalahnya <b>berkurang</b>, bukan bertambah.');draw();});
  on('#lanjut',function(){S.stk=[];C.forEach(function(c){delete c.used;});T('semester',{sem:i+1,p:S.b.p,t:S.b.t,r:S.b.r});semester(i+1);});}
 draw();});}
function tugasAkhir(){sh('');jalan('r1',function(){S.stk.push({t:'Tugas akhir',done:false});renderBars();emem('tunjuk','Masalah yang sudah kamu selesaikan di usaha bisa jadi <b>bahan tugas akhir</b>.');
 sh('<div class="kick">Semester 3 · Tugas Akhir</div><h2>Masalahmu jadi bahan tugas akhir</h2><p>Kamu tidak perlu mencari masalah baru. Data dan langkah yang sudah kamu jalankan di warung dan toko oleh-oleh kamu susun menjadi tugas akhir, lalu dipresentasikan di depan penguji.</p>'+
  fakta('Tugas akhir',f('tugas-akhir'))+'<button class="btn dk" id="sid">Masuk ruang sidang →</button>');
 on('#sid',function(){sidang();});});}
function sidang(ulang){if(!ulang){sh('');return jalan('r3',function(){sidang(true);});}S.sidang=0;var hasil=[],i=0;emem('tablet','Tenang. Jawab dari pengalamanmu di semester 1 dan 2.');
 function tanya(){var s=SOAL[i];
  sh('<div class="kick">Sidang Akhir · Pertanyaan '+(i+1)+' dari 3</div><div class="prog">'+SOAL.map(function(_,k){return '<i class="'+(k<hasil.length?(hasil[k]?'ok':'no'):k===i?'on':'')+'"></i>';}).join('')+'</div>'+
   '<h2>'+s.q+'</h2>'+s.o.map(function(o,k){return '<button class="opt" data-k="'+k+'">'+o+'</button>';}).join(''));
  on('.opt',function(){var k=+this.getAttribute('data-k'),ok=k===s.a;hasil.push(ok);if(ok)S.sidang++;
   R.querySelectorAll('.opt').forEach(function(b,j){b.disabled=true;if(j===s.a)b.classList.add('ok');else if(j===k)b.classList.add('no');});
   if(efek(ok?{r:5}:{r:-8}))return;emem(ok?'jempol':'pikir',(ok?'Tepat! ':'Belum tepat. ')+s.x);
   var nx=document.createElement('button');nx.className='btn dk';nx.textContent=i<2?'Pertanyaan berikutnya →':'Lihat keputusan penguji →';$('sh').appendChild(nx);nx.scrollIntoView({behavior:'smooth',block:'nearest'});
   nx.addEventListener('click',function(){i++;if(i<3)tanya();else putus();});});}
 function putus(){T('sidang',{benar:S.sidang});if(S.sidang>=2){var m=S.stk.filter(function(x){return !x.done;})[0];if(m){m.done=true;S.selesai++;}renderBars();return lulus();}
  emem('pikir','Penguji minta kamu presentasi ulang. Tidak apa-apa, revisi itu bagian dari belajar.');
  sh('<div class="kick">Keputusan penguji</div><h2>Presentasi ulang</h2><p>Kamu menjawab benar '+S.sidang+' dari 3. Lulus butuh minimal 2 jawaban benar.</p><button class="btn" id="ul">Coba sidang lagi</button>');on('#ul',function(){sidang(true);});}
 tanya();}
function judul(){var b=S.b,top=['p','t','r'].sort(function(x,y){return b[y]-b[x];})[0];
 return {p:'Manajer Paling Cuan se-Kuningan',t:'Manajer Paling Disayang Karyawan',r:'Manajer Paling Dipercaya Pelanggan'}[top];}
function lulus(){S.sem=3;semLbl();setBg('r3');emem('toga','Selamat! Kamu lulus jadi <b>Manajer Kuningan</b>.');confetti();
 var sem=S.sidang===3?'Lulus sempurna':'Lulus dengan revisi',nm='';try{if(!PAMERAN)nm=localStorage.getItem('mm-tyc-nama')||'';}catch(e){}
 T('lulus',{predikat:S.sidang,selesai:S.selesai});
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
function gameOver(k){T('gameover',{sem:S.sem+1,bar:k});var nm={p:'Profit',t:'Tim',r:'Reputasi'}[k];
 $('ovb').innerHTML='<div class="big">'+lbl(k)+'</div><h3>Bar '+nm+' habis</h3><p>Usaha goyah karena terlalu banyak jalan pintas. Ulangi semester ini, coba pilih dengan lebih hati-hati.</p><button class="btn" id="ulang">Ulang semester ini</button>';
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
 var nm=name||'Calon Manajer Kuningan',fs=58;do{x.font='800 '+fs+'px '+FNT;fs-=2;}while(x.measureText(nm).width>620&&fs>28);x.fillStyle='#231E15';x.fillText(nm,110,480);
 x.fillStyle='#8A6A1F';x.font='800 34px '+FNT;x.fillText('Gelar kehormatan:',110,560);x.fillStyle='#231E15';x.font='800 40px '+FNT;
 var w=judul().split(' '),l1=w.slice(0,3).join(' '),l2=w.slice(3).join(' ');x.fillText(l1,110,612);x.fillText(l2,110,660);
 [['💰 Profit','p'],['😊 Tim','t'],['⭐ Reputasi','r']].forEach(function(b,i){var y=720+i*62;x.fillStyle='#3A3226';x.font='700 28px '+FNT;x.fillText(b[0],110,y+24);
  x.fillStyle='#E6DAC0';rr(x,330,y,330,24,12);x.fill();x.fillStyle='#C9A23F';rr(x,330,y,Math.max(24,330*S.b[b[1]]/100),24,12);x.fill();x.fillStyle='#231E15';x.font='800 26px '+FNT;x.fillText(String(S.b[b[1]]),676,y+22);});
 x.fillStyle='#fff';rr(x,110,920,W-220,150,22);x.fill();x.strokeStyle='#E6DAC0';x.lineWidth=3;x.stroke();x.textAlign='center';
 x.fillStyle='#2f7d43';x.font='800 40px '+FNT;x.fillText(S.selesai+' masalah selesai · '+(S.sidang===3?'Lulus sempurna':'Lulus dengan revisi'),W/2,985);
 x.fillStyle='#3A3226';x.font='600 30px '+FNT;x.fillText('Kuliah tidak menambah masalah, kuliah menyelesaikannya.',W/2,1035);
 x.fillStyle='#231E15';x.fillRect(66,1110,W-132,170);x.fillStyle='#F4E3B5';x.font='700 32px '+FNT;x.fillText('Main MM Tycoon dan kenali S2 MM di',W/2,1178);
 x.fillStyle='#C9A23F';x.font='800 46px '+FNT;x.fillText('mm.uniku.ac.id/tycoon',W/2,1238);
 x.fillStyle='#8A6A1F';x.font='600 20px '+FNT;x.fillText('Sertifikat permainan, bukan dokumen resmi · '+new Date().toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'}),W/2,1093);
 cb(c);});});}

/* ---------- Layar awal ---------- */
function reset(){clearTimeout(window._tyIdle);baru();renderBars();$('sem').textContent='MM Tycoon';$('say').innerHTML='';$('ov').classList.remove('on');startScreen();}
function startScreen(){var s=$('start');s.style.display='flex';
 s.innerHTML='<div class="lg"><img src="'+IMG+'logo-mm.png" alt="Magister Manajemen UNIKU"></div>'+
 '<h1>MM Tycoon<span>Bangun Kuningan</span></h1><div class="tl">Kuliah tidak menambah masalah.<br>Kuliah menyelesaikannya.</div>'+
 '<img class="em" src="'+IMG+'sambut.webp" alt="Kang Emem">'+
 '<ul><li>🏪 Selamatkan warung, besarkan jadi toko oleh-oleh</li><li>🎓 Bawa Kartu Ilmu dari kelas</li><li>📜 Lulus sidang, dapat sertifikat</li></ul>'+
 '<button class="btn" id="go">Mulai (±5 menit)</button><div class="fic">Kisah dan usaha dalam game ini fiktif.</div>';
 on('#go',mulai);}
loadF();baru();renderBars();setBg('warung-sepi');$('emem').src=IMG+'sambut.webp';startScreen();
})();
