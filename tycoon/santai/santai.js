/* MM Tycoon · Mode Santai — simulasi warung piksel (tester)
   Pesan inti: jalan pintas menambah masalah, ilmu dari kelas menyelesaikannya.
   Tokoh & warung fiktif. Fakta MM menginduk ke web (data-fakta), teks cadangan di FK. */
(function(){
var R=document.getElementById('ts'),IMG=R.getAttribute('data-img')||'img/',SNDP=R.getAttribute('data-snd')||'../snd/';
var DAFTAR=R.getAttribute('data-daftar')||'/penerimaan/#daftar',CEPAT=R.getAttribute('data-cepat')||'/tycoon/';
document.documentElement.classList.add('mmw-on');
var $=function(id){return document.getElementById(id);};
function T(ev,p){try{if(window.gtag)window.gtag('event','tycs_'+ev,p||{});}catch(e){}}

/* ---------- Fakta dari web ---------- */
var FK={'jadwal-jumat':[332,'Jumat 14.00–18.30 WIB'],'jadwal-pekan':[332,'Sabtu & Minggu 08.00–15.30 WIB'],
 'kurikulum':[330,'Kurikulum lengkap 54 SKS dengan pilihan konsentrasi SDM, Pemasaran, atau Keuangan.'],
 'rpl-masa':[330,'Masa studi: 12 bulan (3 semester)'],'reg-masa':[330,'Masa studi: mulai 18 bulan'],
 'tugas-akhir':[328,'Tugas akhir magister dapat berbentuk tesis atau non-tesis (publikasi ilmiah, karya, proyek pemberdayaan, magang berbasis proyek, atau prestasi lomba).'],
 'lapangan':[328,'Mahasiswa berdiskusi dengan pimpinan instansi pemerintah dan pelaku usaha di lokasi mereka.']};
var F={};Object.keys(FK).forEach(function(k){F[k]=FK[k][1];});
function clean(t){return String(t||'').replace(/\s+/g,' ').trim();}
(function loadF(){var key='mm-fakta-v1';try{var c=JSON.parse(sessionStorage.getItem(key)||'null');if(c&&Date.now()-c.t<36e5){Object.keys(FK).forEach(function(k){if(c.m[k])F[k]=c.m[k];});return;}}catch(e){}
 if(!window.fetch||!window.DOMParser||!/uniku\.ac\.id$/.test(location.hostname))return;
 var ids=[];Object.keys(FK).forEach(function(k){if(ids.indexOf(FK[k][0])<0)ids.push(FK[k][0]);});
 Promise.all(ids.map(function(id){return fetch('/wp-json/wp/v2/pages/'+id+'?_fields=content',{credentials:'omit'}).then(function(r){return r.ok?r.json():null;}).catch(function(){return null;});})).then(function(js){
  js.forEach(function(j){if(!j||!j.content)return;var d=new DOMParser().parseFromString(j.content.rendered,'text/html');
   d.querySelectorAll('[data-fakta]').forEach(function(e){var k=e.getAttribute('data-fakta'),t=clean(e.textContent);if(FK[k]&&t)F[k]=t;});});});})();
function fakta(j,i){return '<div class="fakta"><b>FAKTA MM UNIKU · '+j+'</b>'+i+'<em>Sumber: mm.uniku.ac.id</em></div>';}

/* ---------- Suara (Web Audio; pakai file yang sama dengan versi cepat) ---------- */
var SND=(function(){var on=true,A={},B={},ok=false,AC=null,G=null,last='';try{var v=localStorage.getItem('mm-tyc-suara');if(v!==null)on=v==='1';}catch(e){}
 var VAR=['v-waduh','v-nambah','v-beres','v-lulus'],LG=['id','su','jv','en'];
 var K=['s-koin','s-turun','s-kartu','s-langkah','s-tepuk','v-sepi','v-rame'];VAR.forEach(function(v){LG.forEach(function(l){K.push(v+'-'+l);});});
 function ctx(){try{if(!AC){var C=window.AudioContext||window.webkitAudioContext;if(C){AC=new C();G=AC.createGain();G.connect(AC.destination);}}if(AC&&AC.state!=='running'&&AC.resume)AC.resume();}catch(e){}}
 function unlock(){ctx();if(!AC)return;try{var b=AC.createBuffer(1,1,22050),s=AC.createBufferSource();s.buffer=b;s.connect(G);s.start(0);}catch(e){}}
 function html(k){var a=new Audio(SNDP+k+'.mp3');a.preload='auto';A[k]=a;}
 function load(k){if(!AC){html(k);return;}fetch(SNDP+k+'.mp3').then(function(r){if(!r.ok)throw 0;return r.arrayBuffer();}).then(function(buf){var d=function(x){B[k]=x;},f=function(){html(k);};var p=AC.decodeAudioData(buf,d,f);if(p&&p.then)p.then(d,f);}).catch(function(){html(k);});}
 function siap(){try{if(navigator.audioSession)navigator.audioSession.type='playback';}catch(e){}unlock();if(ok)return;ok=true;K.forEach(load);
  ['pointerdown','touchend','click'].forEach(function(ev){document.addEventListener(ev,function(){if(on)unlock();},{passive:true});});}
 function p(k,vol){if(VAR.indexOf(k)>-1){var c=LG.filter(function(l){return l!==last;});last=c[Math.floor(Math.random()*c.length)];k=k+'-'+last;}if(!on)return;vol=vol||(k.charAt(0)==='v'?1:.5);
  if(AC&&B[k]){try{ctx();var s=AC.createBufferSource(),g=AC.createGain();g.gain.value=vol;s.buffer=B[k];s.connect(g);g.connect(G);s.start(0);}catch(e){}return;}
  if(!A[k])return;try{var a=A[k];a.currentTime=0;a.volume=Math.min(1,vol);var pr=a.play();if(pr&&pr.catch)pr.catch(function(){});}catch(e){}}
 function btn(){$('snd').textContent=on?'🔊':'🔇';}
 function tog(){on=!on;try{localStorage.setItem('mm-tyc-suara',on?'1':'0');}catch(e){}btn();if(on){siap();p('s-koin');}}
 return {siap:siap,p:p,tog:tog,btn:btn};})();

/* ---------- Peta warung (koordinat gambar 941x990) ---------- */
var W=941,H=990;
var MEJA={sepi:[[260,495],[630,495],[466,712]],ramai:[[276,445],[643,445],[276,600],[643,600],[276,760],[643,760]]};
var PINTU=[[38,930],[905,930]],KASIR=[700,478],KASIR_PEG=[840,452],IMAS_DIAM=[560,340];
var world=$('world'),stage=$('stage');
function fit(){var w=stage.clientWidth||R.clientWidth,hud=R.querySelector('.hud').offsetHeight,pn=R.querySelector('.panel'),need=$('tx').scrollHeight+$('acts').scrollHeight+$('cards').offsetHeight+46,avail=R.clientHeight-hud-Math.min(R.clientHeight*.62,Math.max(R.clientHeight<700?200:260,need)),k=Math.min(w/W,Math.max(140,avail)/H);stage.style.height=Math.round(H*k)+'px';world.style.left=Math.round((w-W*k)/2)+'px';world.style.transform='scale('+k+')';}
window.addEventListener('resize',fit);

/* ---------- Sprite ---------- */
function Sprite(src,h){var d=document.createElement('div');d.className='sp';var im=new Image();im.src=IMG+src;im.alt='';d.appendChild(im);d.style.height=h+'px';world.appendChild(d);
 var o={el:d,img:im,x:0,y:0,h:h,w:h*.55};o.put=function(x,y){o.x=x;o.y=y;d.style.transitionDuration='0s';place();};
 function place(){d.style.left=(o.x-o.w/2)+'px';d.style.top=(o.y-o.h)+'px';d.style.zIndex=Math.round(o.y);}
 o.go=function(x,y,cb){var dist=Math.hypot(x-o.x,y-o.y),dur=dist/(SPD*o.v)*1000/S.kali;d.classList.add('walk');d.classList.toggle('flip',x<o.x);
  d.style.transitionDuration=(dur/1000)+'s';o.x=x;o.y=y;place();clearTimeout(o.t);o.t=setTimeout(function(){d.classList.remove('walk');cb&&cb();},dur+30);};
 o.bub=function(ic,ms){o.nob();var b=new Image();b.src=IMG+ic+'.webp';b.className='bub';d.appendChild(b);o.b=b;if(ms)setTimeout(function(){if(o.b===b)o.nob();},ms/S.kali);};
 o.nob=function(){if(o.b){o.b.remove();o.b=null;}};
 o.kill=function(){clearTimeout(o.t);d.remove();};o.v=1;return o;}
var SPD=380; /* piksel/detik pada 1x */
function fx(x,y,html,col){var e=document.createElement('div');e.className='fx';e.style.left=(x-30)+'px';e.style.top=(y-40)+'px';e.style.zIndex=2000;if(col)e.style.color=col;e.innerHTML=html;world.appendChild(e);setTimeout(function(){e.remove();},1400);}
function rp(n){return 'Rp '+Math.round(n).toLocaleString('id-ID');}

/* ---------- Data semester ---------- */
var SEM=[
 {judul:'Antrean panjang',masalah:'Pelanggan <b>kabur karena menunggu lama</b>. Ceu Imas sendirian: masak, antar, sekaligus jaga kasir.',
  pintas:[{t:'Suruh Ceu Imas bergerak lebih cepat',s:'Gratis, langsung jalan.',hasil:'Ceu Imas kelelahan. Seminggu kemudian ia justru makin lambat dan pesanan sering salah.',fx:function(){S.imasV=.7;S.tim-=22;}},
         {t:'Kasih diskon 30% supaya pelanggan sabar',s:'Biar mereka mau menunggu.',hasil:'Pelanggan tetap kabur, sekarang margin juga tipis. Masalahnya bertambah: rugi.',fx:function(){S.harga=24500;}}],
  kelas:'Manajemen SDM',ajar:'Pembagian kerja: satu orang satu peran. Ceu Imas fokus mengantar, Asep pegang kasir, meja ditata ulang supaya jalur antar pendek.',
  konsep:'Desain pekerjaan dan alur layanan',soal:{q:'Ceu Imas memasak, mengantar, dan jaga kasir sendirian. Apa akar masalah antreannya?',o:['Ceu Imas kurang cepat bergerak','Satu orang memegang terlalu banyak peran','Harga makanannya terlalu mahal'],a:1,hint:'Coba lihat siapa yang mengerjakan apa. Kalau satu orang memegang semua peran, secepat apa pun ia bergerak, antrean tetap menumpuk.'},proyek:['Catat berapa lama pelanggan menunggu','Bagi peran: Ceu Imas mengantar, Asep jaga kasir','Tata ulang meja supaya jalur antar pendek'],
  kartu:{id:'alur',ic:'i-alur',t:'Alur Layanan'},fakta:['Masa studi','{rpl-masa} (RPL) · {reg-masa} (Reguler)']},
 {judul:'Lauk sering habis',masalah:'Jam makan siang belum lewat, <b>lauk sudah habis</b>. Pelanggan datang lalu pulang lagi.',
  pintas:[{t:'Belanja lauk dua kali lipat',s:'Biar pasti cukup.',hasil:'Sebagian lauk basi dan terbuang. Uang habis untuk belanja. Masalahnya bertambah.',fx:function(){S.uang-=250000;S.basi=true;}},
         {t:'Tutup lebih cepat kalau habis',s:'Tidak perlu repot.',hasil:'Pelanggan kecewa dan pindah ke warung lain. Reputasi turun.',fx:function(){S.rep-=18;S.tutup=true;}}],
  kelas:'Manajemen Keuangan',ajar:'Catat penjualan harian, hitung pola hari ramai, lalu siapkan stok pengaman secukupnya. Tidak kurang, tidak berlebih.',
  konsep:'Pencatatan penjualan dan pengendalian persediaan',soal:{q:'Lauk habis sebelum siang, tapi kalau belanja dua kali lipat malah basi. Solusi yang tepat?',o:['Tebak jumlah belanja dari perasaan','Hitung rata-rata penjualan harian, lalu tambah stok pengaman','Kurangi jumlah menu'],a:1,hint:'Keputusan stok yang baik berangkat dari data penjualan, bukan perasaan.'},proyek:['Catat penjualan tiap lauk setiap hari','Hitung rata-rata dan kenali hari ramai','Tetapkan stok pengaman untuk tiap lauk'],
  kartu:{id:'stok',ic:'i-stok',t:'Stok Pengaman'},fakta:['Tugas akhir','{tugas-akhir}']},
 {judul:'Warung kurang dikenal',masalah:'Warung sudah rapi, tetapi <b>pelanggannya itu-itu saja</b>. Orang baru belum tahu ada warung Ceu Imas.',
  pintas:[{t:'Pinjam uang untuk spanduk raksasa',s:'Biar kelihatan dari jalan.',hasil:'Spanduk terpasang, cicilan datang tiap minggu, pelanggan baru tetap sedikit. Masalahnya bertambah: utang.',fx:function(){S.utang=true;}},
         {t:'Banting harga besar-besaran',s:'Biar orang penasaran.',hasil:'Ramai sebentar, lalu rugi. Pelanggan baru pergi lagi saat harga naik.',fx:function(){S.harga=21000;}}],
  kelas:'Manajemen Pemasaran',ajar:'Kenali pelanggan sasaran (pekerja kantor, mahasiswa, keluarga), buat paket makan siang, dan promosi lewat media sosial dan komunitas sekitar.',
  konsep:'Segmentasi, target pasar, dan positioning',soal:{q:'Warung sudah rapi, tapi pelanggan barunya sedikit. Langkah pertama yang tepat?',o:['Pasang spanduk sebesar mungkin','Kenali siapa pelanggan sasaran dan apa kebutuhannya','Turunkan harga serendah mungkin'],a:1,hint:'Promosi baru efektif kalau tahu siapa yang dituju dan apa yang mereka butuhkan.'},proyek:['Tentukan sasaran: pekerja kantor di sekitar warung','Buat paket makan siang yang cepat dan hemat','Promosikan lewat media sosial dan komunitas sekitar'],
  kartu:{id:'promo',ic:'i-promo',t:'Promo Lokal'},fakta:['Kuliah lapangan','{lapangan}']}];

/* ---------- State ---------- */
var S,cust=[],imas,asep,timer=null,tugas=[];
var HARI_MS=/[?&]uji=1/.test(location.search)?700:2200,MG_HARI=7,MG_SEM=4;
function baru(){S={sem:0,mg:1,hari:1,uang:1500000,harga:35000,tim:60,rep:45,prof:50,imasV:1,kartu:{},pas:0,pintasDipakai:[],tanyaHari:3,bonus:0,kali:1,jalan:false,
 lap:[],cur:{omzet:0,layan:0,kabur:0,biaya:0},hariOmzet:0,hariBiaya:0,stok:0,basi:false,tutup:false,utang:false,pasang:-1,habis:false,mgTanya:1,akhir:false};}

/* ---------- Render HUD ---------- */
function clamp(v){return Math.max(0,Math.min(100,v));}
function hud(){S.tim=clamp(S.tim);S.rep=clamp(S.rep);S.prof=clamp(S.prof);
 $('uang').textContent=rp(S.uang);$('wk').textContent='Sem '+(S.sem+1)+' · Mg '+S.mg;$('clock').textContent='Hari '+S.hari;
 [['bP',S.prof],['bT',S.tim],['bR',S.rep]].forEach(function(b){var e=$(b[0]);e.style.width=b[1]+'%';e.style.background=b[1]<30?'#e0735c':b[0]==='bP'?'#8fd17f':b[0]==='bT'?'#C9A23F':'#9ec5d6';});
 $('cards').innerHTML=SEM.map(function(m){var on=S.kartu[m.kartu.id];return '<div class="cd'+(on?' on':'')+'"><img src="'+IMG+m.kartu.ic+'.webp" alt="">'+m.kartu.t+'</div>';}).join('');}
function emem(pose,html,acts){$('emP').src=IMG+'e-'+pose+'.webp';$('tx').innerHTML=html;var a=$('acts');a.innerHTML='';(acts||[]).forEach(function(x){var b=document.createElement('button');b.type='button';b.className='act'+(x.go?' go':'');b.innerHTML=x.t+(x.s?'<small>'+x.s+'</small>':'');b.onclick=function(){SND.p('s-kartu');x.f();};a.appendChild(b);});fit();}

/* ---------- Parameter warung per kondisi ---------- */
function meja(){return S.kartu.alur?MEJA.ramai:MEJA.sepi;}
function kursi(){var k=[];meja().forEach(function(m,i){k.push({x:m[0]-52,y:m[1]+22,t:i},{x:m[0]+52,y:m[1]+22,t:i});});return k;}
var KURSI=[];
function jedaDatang(){var m=S.sem===0?1500:S.sem===1?1050:2400;if(S.kartu.promo)m=850;if(S.harga<30000)m*=.8;if(S.tutup&&!S.kartu.stok)m*=1.15;return m*(1.25-S.rep/200)*HARI_MS/2200;}
function stokHarian(){return S.sem>=1&&!S.kartu.stok?1:99;}

/* ---------- Pelanggan ---------- */
function datang(){if(!S.jalan)return;S.dtg=(S.dtg||0)+1;var id=1+Math.floor(Math.random()*4),pt=PINTU[Math.random()<.5?0:1];
 var c=Sprite('p'+id+'.webp',100);c.id=id;c.put(pt[0],pt[1]);c.pintu=pt;cust.push(c);
 if(S.stok<=0){c.go(pt[0]<400?200:740,830,function(){c.bub('i-sedih',1400);S.cur.kabur++;S.rep-=1.2;pergi(c,900);});return;}
 var kosong=KURSI.filter(function(k){return !k.c;});
 if(!kosong.length){c.go(pt[0]<400?150:800,860,function(){c.bub('i-keringat',1300);S.cur.kabur++;S.rep-=1;pergi(c,900);});return;}
 var k=kosong[Math.floor(Math.random()*kosong.length)];k.c=c;c.k=k;S.stok--;
 c.go(k.x,k.y+30,function(){duduk(c);});}
function duduk(c){c.img.src=IMG+'s'+c.id+'.webp';c.el.style.height='74px';c.h=74;c.put(c.k.x,c.k.y);c.tunggu=Date.now();
 c.sabar=later(function(){if(c.st||c.ok)return;c.bub('i-sedih');later(function(){if(c.ok)return;if(c.st)return;batal(c);c.st='kabur';S.cur.kabur++;S.rep-=3;S.tim-=.6;berdiri(c);pergi(c,0);},900);},(S.sem===0?4500:6500));
 c.bub('i-keringat');tugas.push({j:'antar',c:c});kerja();}
function batal(c){tugas=tugas.filter(function(t){return t.c!==c;});}
function berdiri(c){if(c.k){c.k.c=null;c.k=null;}c.img.src=IMG+'p'+c.id+'.webp';c.el.style.height='100px';c.h=100;c.nob();}
function pergi(c,ms){setTimeout(function(){c.go(c.pintu[0],c.pintu[1]+40,function(){c.kill();cust.splice(cust.indexOf(c),1);});},ms/S.kali);}
function makan(c){c.ok=1;c.st='makan';c.bub('i-senang',1200);later(function(){if(!c.el.isConnected)return;berdiri(c);c.go(KASIR[0]-(Math.random()*40),KASIR[1]+10,function(){
  c.st='bayar';if(S.kartu.alur){later(function(){bayar(c);},500);}else{tugas.push({j:'kasir',c:c});kerja();}});},HARI_MS*.9);}
function bayar(c){var h=S.harga;S.uang+=h;S.hariOmzet+=h;S.cur.omzet+=h;S.cur.layan++;S.rep+=.6;fx(c.x,c.y-100,'<img src="'+IMG+'i-koin.webp" alt="">+'+Math.round(h/1000)+'rb','#F4E3B5');SND.p('s-koin',.35);pergi(c,200);}

/* ---------- Ceu Imas (dan Asep setelah Kartu Alur Layanan) ---------- */
var sibuk=false,fr=0,frT=null;
function langkahImas(on){clearInterval(frT);if(!on){imas.img.src=IMG+'imas1.webp';return;}frT=setInterval(function(){fr=(fr+1)%4;imas.img.src=IMG+'imas'+(fr+1)+'.webp';},140);}
function kerja(){if(sibuk||!S.jalan)return;var t=tugas.shift();if(!t)return;if(!t.c.el.isConnected||t.c.st==='kabur'){kerja();return;}sibuk=true;imas.v=S.imasV*(S.kartu.alur?1.25:1);
 var tx=t.j==='antar'?[t.c.x+(t.c.x<470?60:-60),t.c.y+8]:[KASIR[0]+70,KASIR[1]-26];langkahImas(true);
 imas.go(tx[0],tx[1],function(){langkahImas(false);setTimeout(function(){if(t.j==='antar'){if(t.c.st!=='kabur'&&t.c.el.isConnected){t.c.nob();makan(t.c);}}else{bayar(t.c);}
   sibuk=false;if(!tugas.length){langkahImas(true);imas.go(IMAS_DIAM[0],IMAS_DIAM[1],function(){langkahImas(false);kerja();});}else kerja();},(S.kartu.alur?350:700)/S.kali);});}

/* ---------- Waktu ---------- */
var tDatang=0,tHari=0,lastT=0;
function loop(now){if(!S.jalan){lastT=0;return;}if(!lastT)lastT=now;var dt=Math.min(120,now-lastT)*S.kali;lastT=now;tDatang+=dt;tHari+=dt;
 if(tDatang>jedaDatang()){tDatang=0;datang();}
 $('dayline').style.width=(tHari/HARI_MS*100)+'%';
 if(tHari>=HARI_MS){tHari=0;hariBaru();}
 if(S.jalan)requestAnimationFrame(loop);}
function mulaiJalan(){if(S.jalan||S.akhir)return;S.jalan=true;lastT=0;requestAnimationFrame(loop);kerja();}
function later(fn,ms){setTimeout(function w(){if(S.jalan||S.akhir)fn();else setTimeout(w,300);},ms/S.kali);}
function stop(){S.jalan=false;}
function hariBaru(){var biaya=30000+(S.utang&&!S.kartu.promo?20000:0)+(S.basi&&!S.kartu.stok?15000:0);S.uang-=biaya;S.cur.biaya+=biaya;
 var net=S.hariOmzet-biaya;fx(470,170,(net>=0?'+':'')+Math.round(net/1000)+'rb/hari',net>=0?'#8fd17f':'#ef7d66');
 $('delta').textContent=(net>=0?'▲ +':'▼ ')+Math.round(net/1000)+'rb/hari';$('delta').className=net>=0?'up':'dn';
 S.prof+=net>=0?3:-3;if(tugas.length>3)S.tim-=1.5;else if(S.kartu.alur)S.tim+=1.2;
 S.hariOmzet=0;S.stok=stokHarian();tagHabis();S.hari++;
 if(S.hari>MG_HARI){S.hari=1;mingguBaru();}hud();}
function tagHabis(){var t=$('tagH');if(S.sem>=1&&!S.kartu.stok){if(!t){t=document.createElement('div');t.id='tagH';t.className='tag';t.textContent='LAUK HABIS!';t.style.display='none';t.style.zIndex=1500;world.appendChild(t);}}else if(t)t.remove();}
setInterval(function(){var t=$('tagH');if(t)t.style.display=S.stok<=0?'block':'none';},300);
function mingguBaru(){S.mg++;var M=SEM[S.sem];
 if(S.mg>MG_SEM&&S.kartu[M.kartu.id]&&S.mg-S.pasang>=2){laporan();return;}
 if(!S.kartu[M.kartu.id]){tanya();return;}
 emem('jempol','Minggu '+S.mg+'. '+(S.sem===0?'Antrean lancar, Ceu Imas tidak lagi lari ke sana kemari.':S.sem===1?'Lauk cukup sampai sore, tidak ada yang terbuang.':'Wajah-wajah baru mulai berdatangan.'),[]);}

/* ---------- Masalah & pilihan ---------- */
function tanya(){stop();var M=SEM[S.sem],sisa=M.pintas.filter(function(p,i){return S.pintasDipakai.indexOf(S.sem+'-'+i)<0;});
 var awal=S.pintasDipakai.filter(function(x){return x.indexOf(S.sem+'-')===0;}).length===0;
 var txt=(awal?'<b>Masalah semester '+(S.sem+1)+': '+M.judul+'.</b> '+M.masalah:'Masalahnya <b>malah bertambah</b>. '+M.masalah)+'<small>Apa yang kamu lakukan?</small>';
 var acts=[];if(S.mg<=MG_SEM)M.pintas.forEach(function(p,i){if(S.pintasDipakai.indexOf(S.sem+'-'+i)<0)acts.push({t:'⚡ '+p.t,s:p.s,f:function(){pintas(i);}});});
 acts.push({go:1,t:'🎓 Ikut kelas '+M.kelas,s:'Kuliah sambil tetap mengurus warung.',f:kelas});
 if(S.mg>MG_SEM)txt='Semester hampir selesai dan masalahnya masih ada. Saatnya pakai ilmu.';
 SND.p(awal?'v-waduh':'v-nambah');emem(awal?'tunjuk':'diam',txt,acts);T('masalah',{sem:S.sem+1,awal:awal?1:0});}
function pintas(i){var M=SEM[S.sem],p=M.pintas[i];S.pintasDipakai.push(S.sem+'-'+i);p.fx();SND.p('s-turun');hud();
 emem('diam','⚡ '+p.t+'. <small>Kita lihat seminggu ke depan...</small>',[]);T('pintas',{sem:S.sem+1,i:i});
 S.akibat=p.hasil;mulaiJalan();}
var _mb=mingguBaru;mingguBaru=function(){if(S.akibat){var a=S.akibat;S.akibat=null;S.mg++;stop();SND.p('s-turun');
  var M=SEM[S.sem];emem('diam','<b>Akibatnya:</b> '+a,[{t:'Lanjut',go:1,f:function(){tanya();}}]);fx(470,300,'MASALAH +1','#ef7d66');return;}_mb();};
function kelas(){stop();var M=SEM[S.sem];T('kelas',{sem:S.sem+1});kelasHadir(M);}
function tahap(n){return '<div class="thp">'+['1 Hadir kelas','2 Diskusi kasus','3 Tugas proyek'].map(function(t,i){return '<span class="'+(i<n?'ok':i===n?'on':'')+'">'+t+'</span>';}).join('')+'</div>';}
function adegan(pose,cap){return '<div class="kls"><img class="klsbg" src="'+IMG+'kelas.webp" alt=""><img class="dsn" src="'+IMG+'dosen'+(1+S.sem%2)+'.webp" alt="Dosen">'+
 [1,2,3,4].map(function(i){return '<img class="mh m'+i+'" src="'+IMG+'m'+i+'.webp" alt="">';}).join('')+(pose==='kartu'?'<img class="mhs" src="'+IMG+'e-kartu.webp" alt="">':'')+'<span>'+cap+'</span></div>';}
function isi(t){return t.replace(/\{([^}]+)\}/g,function(_,k){return F[k]||'';});}
function kelasHadir(M){SND.p('s-kartu');
 box(tahap(0)+adegan('diam','Jumat sore · Kelas '+M.kelas)+'<p>Warungmu sedang bermasalah, dan kuliahnya bisa diikuti tanpa meninggalkan pekerjaan. Mau ikut kelas dengan cara apa minggu ini?</p>'+
  fakta('Kelas hybrid',isi('Kelas {jadwal-jumat} serta {jadwal-pekan}.'))+
  '<div class="row2"><button class="btn" data-m="tatap">🏫 Tatap muka</button><button class="btn" data-m="daring">💻 Daring</button></div>');
 [].forEach.call(document.querySelectorAll('#box [data-m]'),function(b){b.onclick=function(){T('kelas_mode',{m:b.getAttribute('data-m')});kelasMateri(M,b.getAttribute('data-m'));};});}
function kelasMateri(M,mode){SND.p('s-kartu');
 box(tahap(0)+adegan('tunjuk',(mode==='daring'?'Ikut dari warung lewat laptop':'Di kelas bersama teman seangkatan')+' · '+M.konsep)+
  '<p><b>Materi hari ini: '+M.konsep+'.</b> '+M.ajar+'</p><button class="btn" id="kl1">Bawa masalah warung ke diskusi</button>');
 $('kl1').onclick=function(){kelasDiskusi(M,0);};}
function kelasDiskusi(M,salah){var q=M.soal;
 box(tahap(1)+adegan('diam','Sabtu · Diskusi kasus bersama dosen dan teman kelas')+'<p><b>'+q.q+'</b></p>'+(salah?'<div class="akibat">💡 Dosen: '+q.hint+'</div>':'')+
  q.o.map(function(o,i){return '<button class="opt" data-i="'+i+'">'+o+'</button>';}).join('')+fakta(M.fakta[0],isi(M.fakta[1])));
 [].forEach.call(document.querySelectorAll('#box .opt'),function(b){b.onclick=function(){var i=+b.getAttribute('data-i');
  if(i===q.a){SND.p('s-koin');b.classList.add('ok');setTimeout(function(){kelasProyek(M,[]);},650);}else{SND.p('s-turun');b.classList.add('no');setTimeout(function(){kelasDiskusi(M,1);},650);}};});}
function kelasProyek(M,urut){var acak=M._acak||(M._acak=M.proyek.map(function(t,i){return i;}).sort(function(){return Math.random()-.5;}));
 if(acak.join()==='0,1,2')acak.reverse();
 box(tahap(2)+adegan('jempol','Minggu · Tugas proyek: rencana untuk warung')+'<p>Susun rencana kerja untuk warung. <b>Ketuk langkahnya sesuai urutan.</b></p>'+
  '<ol class="urut">'+urut.map(function(i){return '<li>'+M.proyek[i]+'</li>';}).join('')+'</ol>'+
  acak.filter(function(i){return urut.indexOf(i)<0;}).map(function(i){return '<button class="opt" data-i="'+i+'">'+M.proyek[i]+'</button>';}).join(''));
 [].forEach.call(document.querySelectorAll('#box .opt'),function(b){b.onclick=function(){var i=+b.getAttribute('data-i');
  if(i===urut.length){SND.p('s-kartu');urut.push(i);if(urut.length===3)setTimeout(function(){kelasNilai(M);},400);else kelasProyek(M,urut);}
  else{SND.p('s-turun');b.classList.add('no');setTimeout(function(){b.classList.remove('no');},500);}};});}
function kelasNilai(M){SND.p('s-tepuk',.35);
 box(tahap(3)+adegan('kartu','Presentasi rencana · Nilai: A')+'<p>Dosen menyetujui rencanamu. Ilmunya sekarang siap dipakai di warung, bukan berhenti di kelas.</p>'+
  '<div class="kart"><img src="'+IMG+M.kartu.ic+'.webp" alt="">Kartu Ilmu: '+M.kartu.t+'</div><button class="btn" id="pasang">Pasang di warung</button>');
 $('pasang').onclick=function(){tutup();pasang();};}
function pasang(){var M=SEM[S.sem],id=M.kartu.id;S.kartu[id]=1;S.pasang=S.mg;SND.p('v-beres');SND.p('s-tepuk',.3);
 if(id==='alur'){S.imasV=1;$('bg2').style.opacity=1;$('bg1').style.opacity=0;ulangKursi();asepMasuk();if(S.harga<35000)S.harga=35000;S.tim+=12;}
 if(id==='stok'){S.basi=false;S.tutup=false;S.stok=99;tagHabis();}
 if(id==='promo'){S.utang=false;S.harga=35000;S.rep+=10;}
 for(var i=0;i<6;i++)(function(i){setTimeout(function(){fx(120+Math.random()*700,250+Math.random()*600,'<img src="'+IMG+'i-kilau.webp" alt="">');},i*140);})(i);
 hud();emem('jempol','Kartu Ilmu <b>'+M.kartu.t+'</b> terpasang. Lihat warungnya: masalahnya <b>berkurang</b>, bukan bertambah.',[]);T('pasang',{sem:S.sem+1,kartu:id});
 setTimeout(function(){SND.p('v-rame');},900);mulaiJalan();}
function ulangKursi(){cust.slice().forEach(function(c){if(c.k){batal(c);c.ok=1;berdiri(c);c.st='kabur';pergi(c,0);}});KURSI=kursi();}
function asepMasuk(){if(asep)return;asep=Sprite('koki1.webp',100);asep.put(PINTU[1][0],PINTU[1][1]);var f=0,iv=setInterval(function(){f=(f+1)%4;asep.img.src=IMG+'koki'+(f+1)+'.webp';},140);
 asep.go(KASIR_PEG[0],KASIR_PEG[1],function(){clearInterval(iv);asep.img.src=IMG+'koki1.webp';asep.bub('i-senang',1500);});}

/* ---------- Laporan semester ---------- */
function laporan(){stop();var c=S.cur;S.lap.push(c);var M=SEM[S.sem],net=c.omzet-c.biaya;SND.p('s-tepuk',.4);
 var rows=S.lap.map(function(l,i){return '<tr><td>Sem '+(i+1)+'</td><td>'+l.layan+'</td><td>'+l.kabur+'</td><td>'+Math.round((l.omzet-l.biaya)/1000)+'rb</td></tr>';}).join('');
 box('<h3>Laporan Semester '+(S.sem+1)+'</h3><p>Masalah <b>'+M.judul.toLowerCase()+'</b> selesai dengan Kartu Ilmu <b>'+M.kartu.t+'</b>.</p>'+
  '<table class="lp"><tr><th>Semester</th><th>Dilayani</th><th>Kabur</th><th>Laba</th></tr>'+rows+'</table>'+
  '<p>Saldo warung: <b>'+rp(S.uang)+'</b></p><button class="btn" id="lanjut">'+(S.sem<2?'Lanjut ke Semester '+(S.sem+2):'Lihat hasil akhir')+'</button>');
 T('laporan',{sem:S.sem+1,layan:c.layan,kabur:c.kabur});
 $('lanjut').onclick=function(){tutup();if(S.sem<2){S.sem++;S.mg=1;S.hari=1;S.cur={omzet:0,layan:0,kabur:0,biaya:0};S.stok=stokHarian();tagHabis();hud();
   emem('diam','Semester '+(S.sem+1)+' dimulai. Perhatikan warungnya beberapa hari, masalah baru biasanya datang sendiri.',[]);mulaiJalan();setTimeout(function(){if(S.jalan&&!S.kartu[SEM[S.sem].kartu.id])tanya();},HARI_MS*2.5/S.kali);}else akhir();};}
function akhir(){S.akhir=true;stop();confetti();SND.p('v-lulus');
 var tot=S.lap.reduce(function(a,l){return {layan:a.layan+l.layan,kabur:a.kabur+l.kabur};},{layan:0,kabur:0}),bersih=S.pintasDipakai.length===0;
 var gelar=bersih?'Manajer Visioner':S.pintasDipakai.length<=2?'Manajer Pembelajar':'Manajer Tangguh';
 box('<img class="big" src="'+IMG+'e-jempol.webp" alt=""><h3>Lulus! '+gelar+'</h3><p>Warung Ceu Imas melayani <b>'+tot.layan+' pelanggan</b> dalam 3 semester, dengan saldo akhir <b>'+rp(S.uang)+'</b>.'+
  (bersih?' Tanpa satu pun jalan pintas.':' Jalan pintas yang sempat dicoba: '+S.pintasDipakai.length+'.')+'</p>'+
  '<p><b>Kuliah tidak menambah masalah. Kuliah menyelesaikannya.</b></p>'+fakta('Kurikulum',F['kurikulum'])+
  '<a class="btn" href="'+DAFTAR+'" id="daftar">Daftar S2 MM UNIKU</a><a class="btn dk" href="'+CEPAT+'">Main versi cepat (4 masalah)</a><button class="btn dk" id="ulang">Main lagi</button>'+
  '<div class="note">Tokoh dan warung dalam game ini fiktif.</div>');
 $('daftar').onclick=function(){T('daftar');};$('ulang').onclick=function(){location.reload();};T('lulus',{layan:tot.layan,pintas:S.pintasDipakai.length});}
function confetti(){var c=$('conf'),col=['#C9A23F','#FAF6EC','#8A6A1F','#9ec5d6','#8fd17f'];for(var i=0;i<50;i++){var e=document.createElement('i');e.style.left=Math.random()*100+'%';e.style.background=col[i%5];e.style.animationDelay=Math.random()*.8+'s';c.appendChild(e);}setTimeout(function(){c.innerHTML='';},3500);}
function box(h){fit();$('box').innerHTML=h;$('ov').classList.add('on');$('box').scrollTop=0;}
function tutup(){$('ov').classList.remove('on');}

/* ---------- Start ---------- */
function start(){$('start').innerHTML='<div class="lg"><img src="'+IMG+'logo-mm.png" alt="Magister Manajemen UNIKU"></div><h1>MM Tycoon<span>Mode Santai: Warung Ceu Imas</span></h1>'+
 '<div class="row"><img src="'+IMG+'imas1.webp" alt=""><img src="'+IMG+'e-diam.webp" alt="" style="height:96px"><img src="'+IMG+'p4.webp" alt=""></div>'+
 '<p>Bantu Ceu Imas membesarkan warungnya selama 3 semester. Masalah akan datang. Jalan pintas biasanya menambah masalah, ilmu dari kelas menyelesaikannya.</p>'+
 '<button class="btn" id="mulai" style="max-width:300px">Mulai buka warung</button><div class="note">±4 menit · tokoh & warung fiktif · ketuk ⏩ untuk mempercepat</div>';
 $('mulai').onclick=function(){SND.siap();$('start').style.display='none';T('mulai');go();};}
function go(){fit();KURSI=kursi();imas=Sprite('imas1.webp',100);imas.put(IMAS_DIAM[0],IMAS_DIAM[1]);S.stok=stokHarian();hud();SND.p('v-sepi');
 emem('diam','Ini warung Ceu Imas. Masakannya enak, tapi warungnya sepi dan berantakan. Coba perhatikan beberapa hari dulu.',[]);mulaiJalan();
 setTimeout(function(){if(S.jalan)tanya();},HARI_MS*5/S.kali);}

$('bg1').src=IMG+'warung-sepi.webp';$('bg2').src=IMG+'warung-ramai.webp';
$('spd').onclick=function(){S.kali=S.kali===1?2:1;this.textContent='⏩'+S.kali+'x';};
$('snd').onclick=function(){SND.tog();};
baru();SND.btn();hud();fit();start();if(/[?&]uji=/.test(location.search))window.__ts=function(){return {S:S,n:cust.length,t:tugas.length};};
})();
