/* Lorong MM versi piksel. Tahap a (gedung 2 lantai): geser layar, geser tokoh, masuk ruangan.
   Koordinat memakai ruang gambar gedung3.webp 2080x550. */
(function(){
'use strict';
var R=document.getElementById('lp'); if(!R) return;
var IMG=R.getAttribute('data-img')||'img/';
function src(f){return (window.LP_IMG&&window.LP_IMG['img/'+f])||IMG+f;}
var CAM=document.getElementById('lpCam'), ST=document.getElementById('lpSt'), SH=document.getElementById('lpSh'),
    OV=document.getElementById('lpOv'), HINT=document.getElementById('lpHint'),
    MM=document.getElementById('lpMm'), MMV=document.getElementById('lpMmV'), MMP=document.getElementById('lpMmP');
var W=2080,H=550;

/* ---------- Lantai, tangga, pintu taman ---------- */
function floorY(lv,x){
  if(lv==='g') return 500;
  if(lv==='l1') return 420;
  return (x<692)?262:(x<1430?242:258); /* l2: tiap blok sedikit beda */
}
var CONN=[ /* penghubung antarlantai: titik bawah (ax) dan atas (bx) */
  {a:'l1',b:'l2',ax:905,bx:955},   /* tangga dalam, antara TU dan Kaprodi */
  {a:'g',b:'l1',ax:432,bx:432},    /* tangga depan */
  {a:'g',b:'l1',ax:727,bx:727},
  {a:'g',b:'l1',ax:1700,bx:1700}
];
var ORD={g:0,l1:1,l2:2};

/* ---------- Ruangan ---------- */
function rm(id,n,x0,x1,y0,y1,lv,d,lk){return {id:id,n:n,r:[x0,y0,x1-x0,y1-y0],lv:lv,s:[Math.round((x0+x1)/2),0],d:d,lk:!!lk};}
var ROOMS=[
 rm('gazebo','Taman & Gazebo',150,290,385,520,'g','Taman depan dengan gazebo. Tempat diskusi santai sebelum dan sesudah kuliah.'),
 rm('musholla','Musholla',900,1006,392,528,'g','Musholla di depan ruang Kaprodi.'),
 rm('pemasaran','Kelas Pemasaran',15,197,85,268,'l2','Kelas bertema pemasaran, salah satu konsentrasi di Magister Manajemen.'),
 rm('keuangan','Kelas Keuangan',205,367,85,268,'l2','Kelas bertema keuangan, salah satu konsentrasi di Magister Manajemen.'),
 rm('sdm','Kelas SDM',375,532,85,268,'l2','Kelas bertema manajemen SDM, salah satu konsentrasi di Magister Manajemen.'),
 rm('hybrid','Kelas Hybrid',540,690,85,268,'l2','Kuliah tatap muka dan daring di ruang yang sama.'),
 rm('aula','Aula',700,975,80,248,'l2','Dua ruang yang tersambung menjadi aula. Tempat acara bersama.'),
 rm('publikasi','Ruang Publikasi',980,1125,80,248,'l2','Ruang kecil untuk urusan publikasi ilmiah.'),
 rm('strategi','Kelas Strategi',1130,1385,80,248,'l2','Papan penuh grafik: IFE, EFE, matriks IE, dan QSPM.'),
 rm('kepemimpinan','Kelas Kepemimpinan',1390,1702,85,264,'l2','Belajar memimpin tim dan mengelola perubahan.'),
 rm('metode','Kelas Metode Riset',1710,1985,85,264,'l2','Bekal menyusun tugas akhir.'),
 rm('perpus','Perpustakaan',15,307,272,428,'l1','Rak buku dan meja baca untuk mencari bahan tugas akhir.'),
 rm('direktur','Ruang Direktur',315,437,272,428,'l1','Ruang Direktur Sekolah Pascasarjana. Terbuka setelah kamu diwisuda: sertifikatmu diserahkan di sini.',1),
 rm('wadir','Ruang Wakil Direktur',445,557,272,428,'l1','Ruang kantor. Pintunya tertutup.',1),
 rm('gurubesar','Ruang Guru Besar',565,690,272,428,'l1','Ruang Guru Besar. Terbuka setelah kamu berkenalan dengan keenam dosen MM.',1),
 rm('tu','Tata Usaha',700,890,255,428,'l1','Layanan administrasi. Di game ini, meja Help Desk Kang Emem juga ada di sini.'),
 rm('kaprodi','Ruang Kaprodi',962,1197,255,428,'l1','Tempat konsultasi jalur studi: Reguler atau RPL.'),
 rm('dosen','Ruang Dosen',1205,1452,255,428,'l1','Para dosen sering keluar-masuk dari sini.'),
 rm('sidang','Ruang Sidang',1458,1702,265,428,'l1','Tujuan akhir sebelum wisuda.'),
 rm('gudang','Gudang',1710,1985,265,428,'l1','Gudang, sarang monster Malas, Jajan, dan Kesibukan. Mereka suka keluar saat kamu sedang kuliah. Pintunya tertutup.',1)
];
var RM={}; ROOMS.forEach(function(o){o.s[1]=floorY(o.lv,o.s[0]); RM[o.id]=o;});
RM.musholla.s=[953,500]; RM.gazebo.s=[220,500];

ROOMS.forEach(function(o){
  var e=document.createElement('div'); e.className='rm'+(o.lk?' lk':''); e.dataset.id=o.id;
  e.style.cssText='left:'+o.r[0]+'px;top:'+o.r[1]+'px;width:'+o.r[2]+'px;height:'+o.r[3]+'px';
  e.innerHTML='<span class="lb">'+(o.lk?'🔒 ':'')+o.n+'</span>';
  ST.appendChild(e); o.el=e;
});
function roomAt(x,y){
  for(var i=0;i<ROOMS.length;i++){var r=ROOMS[i].r; if(x>=r[0]&&x<=r[0]+r[2]&&y>=r[1]&&y<=r[1]+r[3]) return ROOMS[i];}
  return null;
}
document.getElementById('lpLbl').onclick=function(){R.classList.toggle('lbl');};

/* ---------- Kamera ---------- */
var SC=1, CX=0, OY=0, VW=0, VH=0;
function fit(){
  VW=R.clientWidth; VH=R.clientHeight;
  SC=Math.min((VH-110)/H, Math.max(VW/700, VH*0.62/H));
  OY=Math.max(48,(VH-H*SC)/2);
  setCam(CX);
}
function setCam(x){
  CX=Math.max(0,Math.min(W*SC-VW,x));
  if(W*SC<VW) CX=-(VW-W*SC)/2;
  CAM.style.transform='translate('+(-CX)+'px,'+OY+'px) scale('+SC+')';
  var mw=MM.clientWidth; MMV.style.left=(CX/(W*SC)*mw)+'px'; MMV.style.width=(VW/(W*SC)*mw)+'px';
}
function follow(){
  var px=P.x*SC-CX;
  if(px<VW*.28) setCam(P.x*SC-VW*.28); else if(px>VW*.72) setCam(P.x*SC-VW*.72);
}
function mmDot(){ if(P.el) MMP.style.left=(P.x/W*MM.clientWidth)+'px'; }
window.addEventListener('resize',fit);

/* ---------- Kang Emem di taman ---------- */
var EM=document.createElement('div'); EM.className='em'; EM.style.left='470px'; EM.style.top='500px'; ST.appendChild(EM);
var BB=null;
function say(x,y,t,ms){
  if(BB) BB.remove();
  BB=document.createElement('div'); BB.className='bb'; BB.textContent=t;
  BB.style.left=Math.max(6,Math.min(x-30,W-260))+'px'; BB.style.top=(y-150)+'px';
  ST.appendChild(BB); var b=BB;
  if(ms) setTimeout(function(){if(b===BB){b.remove();BB=null;}},ms);
}

/* ---------- Tokoh ---------- */
var P={el:null,x:380,y:500,lv:'g',room:'gazebo',kind:'p1',walk:null,frame:0,flip:false};
function setFrame(i){P.el.style.backgroundImage='url('+src('p/'+P.kind+i+'.webp')+')';}
function place(){P.el.style.left=P.x+'px'; P.el.style.top=P.y+'px'; P.el.classList.toggle('fl',P.flip); mmDot();}
function puff(x,y){var e=document.createElement('div'); e.className='pf'; e.style.left=x+'px'; e.style.top=y+'px'; ST.appendChild(e); setTimeout(function(){e.remove();},600);}
function preload(k){for(var i=0;i<9;i++){var im=new Image(); im.src=src('p/'+k+i+'.webp');}}

/* Jalur: berjalan di garis lantai, pindah lantai lewat penghubung terdekat */
function route(to,lv0,x0){
  var pts=[], lv=lv0||P.lv, x=(x0==null)?P.x:x0, guard=0;
  while(lv!==to.lv&&guard++<4){
    var up=ORD[to.lv]>ORD[lv], best=null, bd=1e9;
    CONN.forEach(function(c){
      var from=up?c.a:c.b; if(from!==lv) return;
      var cx=up?c.ax:c.bx, tx=up?c.bx:c.ax, d=Math.abs(cx-x)+Math.abs(tx-to.s[0]);
      if(d<bd){bd=d;best={fx:cx,tx:tx,nl:up?c.b:c.a};}
    });
    pts.push([best.fx,floorY(lv,best.fx),'h',lv]);
    pts.push([best.tx,floorY(best.nl,best.tx),'v',best.nl]);
    lv=best.nl; x=best.tx;
  }
  pts.push([to.s[0],to.s[1],'h',to.lv]);
  return pts;
}
var raf=0;
function walkTo(to){
  closeSheet(); cancelAnimationFrame(raf); if(window.LPS) LPS.play('s-langkah',.6);
  var pts=route(to), t0=null, i=0, sp=220;
  P.walk=to;
  function step(ts){
    if(t0===null) t0=ts;
    var dt=Math.min(.05,(ts-t0)/1000); t0=ts;
    var tg=pts[i], dx=tg[0]-P.x, mv=sp*dt;
    if(tg[2]==='v'){
      var dy=tg[1]-P.y, dist=Math.hypot(dx,dy); mv*=.75;
      if(dist<=mv){P.x=tg[0];P.y=tg[1];P.lv=tg[3];i++;} else {P.x+=dx/dist*mv;P.y+=dy/dist*mv;}
      setFrame(dy<0?4+(Math.floor(P.frame)%2):[1,2,3,2][Math.floor(P.frame)%4]); P.flip=dx<0;
    } else {
      if(Math.abs(dx)<=mv){P.x=tg[0];i++;} else P.x+=(dx>0?1:-1)*mv;
      P.y=floorY(P.lv,P.x); if(Math.abs(dx)>1) P.flip=dx<0;
      setFrame([1,2,3,2][Math.floor(P.frame)%4]);
    }
    P.frame+=dt*8; place(); follow();
    if(i>=pts.length){ P.walk=null; arrive(to); return; }
    raf=requestAnimationFrame(step);
  }
  raf=requestAnimationFrame(step);
}
function arrive(o){
  P.room=o.id; P.lv=o.lv; P.flip=false; setFrame(7); place(); follow();
  roomVisit(o);
  setTimeout(function(){ if(!P.walk&&!drag&&!busy) setFrame(0); },2600);
}

/* ---------- Sentuhan: geser tokoh, geser layar, ketuk ruangan ---------- */
var drag=null, pan=null, hv=null, edgeRaf=0;
function toStage(cx,cy){var b=R.getBoundingClientRect(); return [(cx-b.left+CX)/SC,(cy-b.top-OY)/SC];}
function setHv(o){ if(hv===o) return; if(hv) hv.el.classList.remove('hv'); hv=o; if(hv) hv.el.classList.add('hv'); }
function dragTo(cx,cy){
  var p=toStage(cx,cy);
  P.x=Math.max(20,Math.min(W-20,p[0]-drag.ox)); P.y=Math.max(60,Math.min(H-5,p[1]-drag.oy));
  P.flip=false; place(); setHv(roomAt(P.x,P.y-20));
}
function edgeLoop(){
  if(!drag) return;
  var b=R.getBoundingClientRect(), lx=drag.cx-b.left, v=0;
  if(lx<50) v=-8; else if(lx>VW-50) v=8;
  if(v){ setCam(CX+v); dragTo(drag.cx,drag.cy); }
  edgeRaf=requestAnimationFrame(edgeLoop);
}
R.addEventListener('pointerdown',function(ev){
  if(OV.style.display!=='none') return;
  if(ev.target.closest('.sh,.hud')) return;
  if(ev.target===MM||ev.target.parentNode===MM){
    var mb=MM.getBoundingClientRect(); setCam((ev.clientX-mb.left)/mb.width*W*SC-VW/2); return;
  }
  hideHint();
  if(P.el&&ev.target===P.el){
    ev.preventDefault(); cancelAnimationFrame(raf); P.walk=null; closeSheet();
    var p=toStage(ev.clientX,ev.clientY);
    drag={sx:P.x,sy:P.y,sl:P.lv,moved:false,id:ev.pointerId,ox:p[0]-P.x,oy:p[1]-P.y,cx:ev.clientX,cy:ev.clientY};
    try{R.setPointerCapture(ev.pointerId);}catch(e){}
    P.el.classList.add('dr'); setFrame(8); edgeLoop();
    return;
  }
  pan={id:ev.pointerId,x0:ev.clientX,y0:ev.clientY,c0:CX,moved:false,np:ev.target.closest('.np'),mo:ev.target.closest('.mo')};
  try{R.setPointerCapture(ev.pointerId);}catch(e){}
});
R.addEventListener('pointermove',function(ev){
  if(drag&&ev.pointerId===drag.id){ drag.cx=ev.clientX; drag.cy=ev.clientY; drag.moved=true; dragTo(ev.clientX,ev.clientY); return; }
  if(pan&&ev.pointerId===pan.id){
    var dx=ev.clientX-pan.x0; if(Math.abs(dx)>8) pan.moved=true;
    if(pan.moved) setCam(pan.c0-dx);
  }
});
function up(ev){
  if(drag&&ev.pointerId===drag.id){
    cancelAnimationFrame(edgeRaf); P.el.classList.remove('dr');
    var o=roomAt(P.x,P.y-20); setHv(null);
    if(o&&!o.lk){ P.x=o.s[0]; P.y=o.s[1]; P.lv=o.lv; puff(P.x,P.y); arrive(o); }
    else { P.x=drag.sx; P.y=drag.sy; P.lv=drag.sl; setFrame(0); place(); puff(P.x,P.y);
      if(o&&o.lk) openRoom(o); else if(!drag.moved) openRoom(RM[P.room]); }
    drag=null; return;
  }
  if(pan&&ev.pointerId===pan.id){
    if(!pan.moved&&pan.mo&&M){ if(M.ready) walkTo(RM[M.room]); pan=null; return; }
    if(!pan.moved&&pan.np){ meet(pan.np.npc); pan=null; return; }
    if(!pan.moved){
      var p=toStage(ev.clientX,ev.clientY), o=roomAt(p[0],p[1]);
      if(o){ if(o.lk) openRoom(o); else if(o.id===P.room&&!P.walk) openRoom(o); else walkTo(o); }
    }
    pan=null;
  }
}
R.addEventListener('pointerup',up);
R.addEventListener('pointercancel',up);
R.addEventListener('wheel',function(ev){ ev.preventDefault(); setCam(CX+(Math.abs(ev.deltaX)>Math.abs(ev.deltaY)?ev.deltaX:ev.deltaY)); },{passive:false});

/* ---------- Panel ruangan ---------- */
function openRoom(o,extra){
  if(BB){BB.remove();BB=null;}
  SH.innerHTML='<span class="tg">'+(o.lv==='g'?'Halaman depan':o.lv==='l1'?'Lantai 1':'Lantai 2')+'</span><h3>'+(o.lk?'🔒 ':'')+o.n+'</h3>'+
    '<p>'+o.d+'</p>'+(o.id==='dosen'?'<p class="sm">Para dosen sering berkeliling gedung. Ketuk dosen yang lewat untuk berkenalan.</p>':'')+(extra||'')+'<button class="btn g" type="button" id="lpTutup">'+(o.lk?'Kembali':'Lanjut jelajah')+'</button>';
  SH.classList.add('on');
  document.getElementById('lpTutup').onclick=closeSheet;
}
function closeSheet(){SH.classList.remove('on');}
function hideHint(){HINT.style.opacity='0';}


/* ================= TAHAP B: fakta dari web, Kartu MM, nilai, 3 semester ================= */
/* Fakta diambil dari atribut data-fakta di halaman web MM (328/330/332). Teks di bawah = cadangan. */
var FK={
 'akr-label':[330,'Akreditasi Baik Sekali'],
 'akr':[332,'Akreditasi LAMEMBA No. 2706/DE/A.5/AR.10/VIII/2025, berlaku s.d. Agustus 2030'],
 'akr-pt':[328,'Universitas Kuningan terakreditasi Baik Sekali (BAN-PT), berlaku s.d. 3 Mei 2028'],
 'kurikulum':[330,'Kurikulum lengkap 54 SKS dengan pilihan konsentrasi SDM, Pemasaran, atau Keuangan.'],
 'jadwal-jumat':[332,'Jumat 14.00–18.30 WIB'],
 'jadwal-pekan':[332,'Sabtu & Minggu 08.00–15.30 WIB'],
 'tugas-akhir':[328,'Tugas akhir magister dapat berbentuk tesis atau non-tesis (publikasi ilmiah, karya, proyek pemberdayaan, magang berbasis proyek, atau prestasi lomba).'],
 'rpl-syarat':[330,'Syarat RPL: ijazah S1, lulus S1 minimal 2 tahun, dan pengalaman kerja minimal 5 tahun.'],
 'rpl-masa':[330,'Masa studi: 12 bulan (3 semester)'],
 'reg-masa':[330,'Masa studi: mulai 18 bulan'],
 'rpl-biaya':[330,'UKT: ± Rp966 ribu per bulan'],
 'reg-biaya':[330,'UKT: ± Rp1,15 juta per bulan'],
 'cicil':[330,'Dapat dicicil 3 kali per semester: sebelum FRS, UTS, dan UAS.'],
 'lapangan':[328,'Mahasiswa berdiskusi dengan pimpinan instansi pemerintah dan pelaku usaha di lokasi mereka.'],
 'global':[328,'Dr. Dede Djuniardi, dosen MM sekaligus Kepala KUIKH UNIKU, mendampingi 60 pelaku UKM dalam Hong Kong Business Collaboration Mission 2026.'],
 'dosen-gb':[332,'1 Guru Besar'],
 'dosen-dr':[332,'dan 6 dosen bergelar doktor'],
 'layanan':[330,'Layanan pendaftaran Rabu–Minggu, 08.00–16.00 WIB.']};
var F={};Object.keys(FK).forEach(function(k){F[k]=FK[k][1];});var FSRC='cadangan';
function f(k){return F[k]||'';}
function clean(t){return String(t||'').replace(/\s+/g,' ').trim();}
function esc(t){return String(t).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function applyF(m){var n=0;Object.keys(FK).forEach(function(k){if(m[k]){F[k]=m[k];n++;}});FSRC=n?'web':'cadangan';
 var miss=Object.keys(FK).filter(function(k){return !m[k];});if(miss.length&&window.console)console.warn('[Lorong MM] data-fakta belum ada di web, pakai teks cadangan:',miss.join(', '));
 buildKartu(); if(window.LPB) LPB();}
function loadF(){var key='mm-fakta-v1';try{var c=JSON.parse(sessionStorage.getItem(key)||'null');if(c&&Date.now()-c.t<36e5){applyF(c.m);return;}}catch(e){}
 if(!window.fetch||!window.DOMParser||location.protocol==='file:')return;
 var ids=[];Object.keys(FK).forEach(function(k){if(ids.indexOf(FK[k][0])<0)ids.push(FK[k][0]);});
 Promise.all(ids.map(function(id){return fetch('/wp-json/wp/v2/pages/'+id+'?_fields=content',{credentials:'omit'}).then(function(r){return r.ok?r.json():null;}).catch(function(){return null;});})).then(function(js){
  var m={};js.forEach(function(j){if(!j||!j.content)return;var d=new DOMParser().parseFromString(j.content.rendered,'text/html');
   d.querySelectorAll('[data-fakta]').forEach(function(e){var k=e.getAttribute('data-fakta'),t=clean(e.textContent);if(FK[k]&&t&&!m[k])m[k]=t;});});
  try{sessionStorage.setItem(key,JSON.stringify({t:Date.now(),m:m}));}catch(e){}applyF(m);});}


var KARTU=[];
function buildKartu(){KARTU=[
 {id:'akreditasi',r:'aula',t:f('akr-label'),d:'Prodi: '+f('akr')+'. Kampus: '+f('akr-pt').replace(/\.$/,'')+'.'},
 {id:'kurikulum',r:'konsentrasi',t:'Kurikulum & konsentrasi',d:f('kurikulum')},
 {id:'hybrid',r:'hybrid',t:'Kuliah hybrid akhir pekan',d:f('jadwal-jumat')+' · '+f('jadwal-pekan')},
 {id:'tugasakhir',r:'metode',t:'Tugas akhir fleksibel',d:f('tugas-akhir')},
 {id:'rpl',r:'kaprodi',t:'Jalur RPL',d:f('rpl-masa')+'. '+f('rpl-syarat')},
 {id:'biaya',r:'tu',t:'Biaya kuliah',d:'RPL '+f('rpl-biaya').replace(/^UKT:\s*/,'')+', Reguler '+f('reg-biaya').replace(/^UKT:\s*/,'')+'. '+f('cicil')},
 {id:'lapangan',r:'kepemimpinan',t:'Kuliah Lapangan',d:f('lapangan')},
 {id:'global',r:'publikasi',t:'Kiprah internasional',d:f('global')},
 {id:'dosen',r:'dosen',t:'Tim dosen',d:f('dosen-gb')+' '+f('dosen-dr')}];}
buildKartu();

/* Hadiah tiap ruangan (sekali per semester): i=Ilmu, j=Jejaring, k=Karya */
var REW={pemasaran:{i:10},keuangan:{i:10},sdm:{i:10},hybrid:{i:10},strategi:{i:10,k:5},kepemimpinan:{i:5,j:10},metode:{i:10,k:5},
 perpus:{i:5,k:5},publikasi:{k:10},aula:{j:10},gazebo:{j:10},musholla:{j:3},tu:{j:3},kaprodi:{j:5},dosen:{i:5,k:5},sidang:{k:20}};
var KONS=['pemasaran','keuangan','sdm'];
var SEM=[
 {n:'Semester 1',t:[['kaprodi','Konsultasi jalur studi di Ruang Kaprodi'],['tu','Urus administrasi di Tata Usaha'],['hybrid','Ikuti Kelas Hybrid'],['konsentrasi','Masuk satu kelas konsentrasi']]},
 {n:'Semester 2',t:[['strategi','Ikuti Kelas Strategi'],['kepemimpinan','Ikuti Kelas Kepemimpinan'],['gazebo','Diskusi kelompok di gazebo'],['publikasi','Mampir ke Ruang Publikasi']]},
 {n:'Semester 3',t:[['metode','Ikuti Kelas Metode Riset'],['perpus','Cari bahan di Perpustakaan'],['dosen','Bimbingan di Ruang Dosen'],['sidang','Sidang akhir di Ruang Sidang'],['aula','Wisuda di Aula']]}
];
var KEY='mm-lorong-piksel-v1';
var G={sem:0,done:{},got:{},seen:{},i:0,j:0,k:0,jalur:''};
try{var g0=JSON.parse(localStorage.getItem(KEY)||'null'); if(g0&&typeof g0.sem==='number') G=g0;}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(G));}catch(e){}}
var STB=document.getElementById('lpSt2'), TGB=document.getElementById('lpTg');
function ic(n){return '<img src="'+src('i/'+n+'.webp')+'" alt="">';}
function hud(bump){
  STB.hidden=false;
  STB.innerHTML='<span id="lpSi">'+ic('ilmu')+'<em>Ilmu </em>'+G.i+'</span><span id="lpSj">'+ic('jejaring')+'<em>Jejaring </em>'+G.j+'</span><span id="lpSk">'+ic('karya')+'<em>Karya </em>'+G.k+'</span><span>'+ic('kartu')+'<em>Kartu </em>'+Object.keys(G.got).length+'/'+KARTU.length+'</span><span>👋<em>Dosen </em>'+kenalN()+'/'+DOSEN.length+'</span>';
  (bump||[]).forEach(function(x){var e=document.getElementById('lpS'+x); if(e) e.classList.add('bump');});
  var s=SEM[Math.min(G.sem,2)], min=TGB.classList.contains('min');
  TGB.hidden=false;
  TGB.innerHTML=G.sem>2?'<b>Lulus! 🎓</b>':'<b>'+s.n+' · '+s.t.filter(function(t){return G.done[G.sem+':'+t[0]];}).length+'/'+s.t.length+' '+(min?'▸':'▾')+'</b><ul>'+s.t.map(function(t){return '<li data-r="'+t[0]+'" class="'+(G.done[G.sem+':'+t[0]]?'ok':'')+'">'+(G.done[G.sem+':'+t[0]]?'✓ ':'○ ')+t[1]+'</li>';}).join('')+'</ul>';
}
TGB.addEventListener('pointerdown',function(ev){ev.stopPropagation();});
TGB.addEventListener('click',function(ev){
  if(ev.target.tagName==='B'){TGB.classList.toggle('min'); hud(); return;}
  var li=ev.target.closest('li'); if(!li) return;
  var r=li.getAttribute('data-r'); var o=RM[r==='konsentrasi'?(G.kons||'pemasaran'):r]; if(o) setCam(o.s[0]*SC-VW/2);
});
function taskKey(o){ return KONS.indexOf(o.id)>=0?'konsentrasi':o.id; }
function isTask(o){ if(G.sem>2) return false; var k=taskKey(o); return SEM[G.sem].t.some(function(t){return t[0]===k;}) && !G.done[G.sem+':'+k]; }
function gate(o){ /* ruang sidang dan wisuda di aula hanya di akhir semester 3 */
  if(o.id==='sidang'&&!(G.sem===2&&['metode','perpus','dosen'].every(function(k){return G.done['2:'+k];}))) return 'Ruang Sidang baru terbuka di Semester 3, setelah kelas Metode Riset, perpustakaan, dan bimbingan selesai.';
  if(o.id==='aula'&&G.sem===2&&G.done['2:sidang']===undefined&&isTask(o)) return 'Wisuda di aula setelah sidang akhir selesai.';
  return '';
}
function floatTxt(x,y,t,dl){setTimeout(function(){var e=document.createElement('div'); e.className='fl2'; e.textContent=t; e.style.left=(x-20)+'px'; e.style.top=(y-110)+'px'; ST.appendChild(e); setTimeout(function(){e.remove();},1500);},dl||0);}
var busy=false;
function activity(o,done){
  var b=document.createElement('div'); b.className='bar'; b.innerHTML='<i></i>'; b.style.left=P.x+'px'; b.style.top=P.y+'px'; ST.appendChild(b);
  setFrame(6); busy=true; var t0=performance.now(), dur=1600;
  (function tick(){var p=Math.min(1,(performance.now()-t0)/dur); b.firstChild.style.width=(p*100)+'%';
    if(p<1&&!drag) requestAnimationFrame(tick); else {b.remove(); busy=false; setFrame(7); done(p>=1);} })();
}
function roomVisit(o){
  if(M&&M.ready&&M.room===o.id){ fight(o); return; }
  var msg=gate(o); if(msg){ openRoom(o,'<p><b>Belum bisa.</b> '+msg+'</p>'); return; }
  var sk=G.sem+':'+o.id, task=isTask(o), first=!G.seen[sk];
  if(!first&&!task){ openRoom(o); return; }
  activity(o,function(ok){
    if(!ok){ openRoom(o); return; }
    var extra='', bump=[];
    if(first){ G.seen[sk]=1; if(window.LPS) LPS.play('s-koin',.7); var r=REW[o.id]||{}, dl=0;
      if(r.i){G.i+=r.i; floatTxt(P.x,P.y,'+'+r.i+' Ilmu',dl); dl+=250; bump.push('i');}
      if(r.j){G.j+=r.j; floatTxt(P.x,P.y,'+'+r.j+' Jejaring',dl); dl+=250; bump.push('j');}
      if(r.k){G.k+=r.k; floatTxt(P.x,P.y,'+'+r.k+' Karya',dl); bump.push('k');} }
    if(task){ var tk=taskKey(o); G.done[G.sem+':'+tk]=1; if(tk==='konsentrasi') G.kons=o.id; }
    var kid=KONS.indexOf(o.id)>=0?'konsentrasi':o.id, K=KARTU.filter(function(c){return c.r===kid&&!G.got[c.id];})[0];
    if(K){ G.got[K.id]=1; if(window.LPS) LPS.play('s-kartu'); extra+='<div class="kt">'+ic('kartu')+'<div><b>Kartu MM baru: '+esc(K.t)+'</b><p>'+esc(K.d)+'</p></div></div>'; }
    if(o.id==='kaprodi'&&!G.jalur) extra+='<p><b>Pilih jalurmu:</b></p><div class="ch"><button class="btn g" type="button" data-j="reg">Reguler</button><button class="btn g" type="button" data-j="rpl">RPL</button></div>';
    save(); hud(bump); openRoom(o,extra); semCheck();
  });
}
function semCheck(){
  setTimeout(spawnCheck,2600);
  if(G.sem>2) return;
  var s=SEM[G.sem]; if(!s.t.every(function(t){return G.done[G.sem+':'+t[0]];})) return;
  G.sem++; save();
  setTimeout(function(){ banner(G.sem>2?'Selamat, kamu lulus! 🎓<br><small>Ambil sertifikatmu di Ruang Direktur (lantai 1).</small>':SEM[G.sem-1].n+' selesai!<br><small>Lanjut '+SEM[G.sem].n+'</small>'); hud(); },700);
}
function banner(t){ if(window.LPS&&/selesai|lulus/i.test(t)) LPS.play('s-tepuk');var e=document.createElement('div'); e.className='ban'; e.innerHTML=t; R.appendChild(e); setTimeout(function(){e.remove();},2600);}
SH.addEventListener('click',function(ev){
  var j=ev.target.getAttribute&&ev.target.getAttribute('data-j'); if(!j) return;
  G.jalur=j; save();
  var t=j==='rpl'?f('rpl-masa')+'. '+f('rpl-syarat')+' '+f('rpl-biaya')+'.':f('reg-masa')+'. '+f('reg-biaya')+'.';
  ev.target.parentNode.outerHTML='<p><b>Jalur '+(j==='rpl'?'RPL':'Reguler')+'.</b> '+esc(t)+'</p>';
});

/* ================= TAHAP C: dosen berkeliling + kenalan =================
   Data dosen sama dengan versi Tur Foto: daftar dari SINTA (sinta/dosen.json), nama bergelar, bidang,
   dan petunjuk peran dari kartu Tim Dosen di web (halaman 328). Wajah TIDAK ditampilkan (sprite tanpa wajah). */
var DS_URL=R.getAttribute('data-dosen')||'https://cdn.jsdelivr.net/gh/y4nner1-hash/mm-helper@main/sinta/dosen.json';
var DCAD=[['5990843','DIKDIK HARJADI','Prof. Dr. H. Dikdik Harjadi, M.Si.','Manajemen Pemasaran'],['5983637','LILI KARMELA FITRIANI','Dr. Hj. Lili Karmela Fitriani, M.Si.','Manajemen Pemasaran & Operasional'],
 ['6661523','DEDE DJUNIARDI','Dr. Dede Djuniardi, M.M.','Manajemen Keuangan & Strategi'],['6798253','YANNERI ELFA KISWARA RAHMANTYA','Dr. Yanneri Elfa Kiswara Rahmantya, M.M.','Kepemimpinan, Inovasi & Kreativitas'],
 ['6003739','HERMA WIHARNO','Dr. Herma Wiharno, M.Si.','Manajemen Keuangan'],['6686320','RINA MASRUROH','Dr. Rina Masruroh, S.E., M.E.Sy.','Manajemen SDM & Kewirausahaan']];
/* Petunjuk peran (dicek 12 Des 2026): Dikdik Rektor UNIKU 2019-2020 (uny.ac.id, widyatama.ac.id); Lili Dekan FEB
   (feb.uniku.ac.id/struktural-2) + asesor LAMEMBA (lamemba.or.id pengumuman 005/2023, news.afebsi.or.id 25-3-2023); Dikdik reviewer
   Trikonomika SINTA 2 (journal.unpas.ac.id/index.php/trikonomika/reviewer); Herma Dekan FE 2019-2020 (uniku.ac.id, kuninganmass.com); Dede, Yanneri, Rina dari web MM.
   Petunjuk peran DIAMBIL DARI WEB: <span data-peran> di kartu Tim Dosen (halaman 328), dipisah " · ".
   DPERAN di bawah hanya cadangan bila web gagal dimuat. DKHUSUS = petunjuk tetap yang bukan dari web
   (permintaan Kaprodi 12 Des 2026: petunjuk untuk beliau hanya "baik hati", tanpa bidang). */
var DKHUSUS={'6798253':['Kaprodi Magister Manajemen saat ini yang baik hati.']};
var DPERAN={'5990843':['Pernah menjabat Rektor Universitas Kuningan.','Satu-satunya Guru Besar di tim dosen MM.','Reviewer jurnal Trikonomika (Universitas Pasundan) yang terakreditasi SINTA 2.'],'5983637':['Menjabat Dekan Fakultas Ekonomi dan Bisnis UNIKU.','Asesor LAMEMBA, lembaga akreditasi prodi ekonomi, manajemen, bisnis, dan akuntansi.'],
 '6003739':['Pernah menjabat Dekan Fakultas Ekonomi UNIKU.'],'6661523':['Kepala KUIKH UNIKU yang mendampingi 60 pelaku UKM dalam misi bisnis ke Hong Kong.'],
 '6686320':['Wakil Direktur Sekolah Pascasarjana UNIKU.','Tenaga Ahli KUNCI BERSAMA (kerja sama 10 kabupaten/kota).']};
function dPeran(id,web){return DKHUSUS[id]||(web||DPERAN[id]||[]);}
var DOSEN=DCAD.map(function(a){return {id:a[0],sinta:a[1],nama:a[2],bidang:a[3],peran:dPeran(a[0])};});
var KENAL={};try{(JSON.parse(localStorage.getItem('mm-dosen')||'[]')||[]).forEach(function(k){KENAL[k]=1;});}catch(e){}
function kenalN(){return DOSEN.filter(function(d){return KENAL[d.id];}).length;}
function dosen(id){return DOSEN.filter(function(d){return d.id===id;})[0];}
function tcase(t){return String(t).toLowerCase().replace(/(^|[\s'-])(\S)/g,function(m,a,b){return a+b.toUpperCase();});}
function tok(t){return String(t).toUpperCase().replace(/[^A-Z\s]/g,' ').split(/\s+/).filter(function(w){return w.length>2;});}
function loadD(){if(!window.fetch||location.protocol==='file:')return;var key='mm-dosen-v5';
 try{var c=JSON.parse(sessionStorage.getItem(key)||'null');if(c&&Date.now()-c.t<36e5){if(c.d&&c.d.length)DOSEN=c.d;return;}}catch(e){}
 var web=fetch('/wp-json/wp/v2/pages/328?_fields=content',{credentials:'omit'}).then(function(r){return r.ok?r.json():null;}).catch(function(){return null;});
 var sin=fetch(DS_URL,{credentials:'omit'}).then(function(r){return r.ok?r.json():null;}).catch(function(){return null;});
 Promise.all([sin,web]).then(function(v){var js=v[0],wb=[];
  if(v[1]&&v[1].content&&window.DOMParser){var d=new DOMParser().parseFromString(v[1].content.rendered,'text/html'),sec=d.getElementById('tim-dosen');
   if(sec)sec.querySelectorAll('b').forEach(function(b){var sp=[],e=b.nextElementSibling;while(e){if(e.tagName==='SPAN')sp.push(clean(e.textContent));e=e.nextElementSibling;}var pe=[];b.parentNode.querySelectorAll('[data-peran]').forEach(function(x){clean(x.textContent).split(' · ').forEach(function(t){t=clean(t);if(t)pe.push(t.replace(/\.?$/,'.'));});});
    wb.push({nama:clean(b.textContent),bidang:sp[0]||'',peran:pe});});}
  if(!js||!js.dosen||!js.dosen.length)return;
  var out=js.dosen.map(function(s){var tk=tok(s.nama),w=wb.filter(function(x){var u=tok(x.nama);return tk.every(function(t){return u.indexOf(t)>-1;});})[0],cad=dosen(s.id);
   var pr=dPeran(s.id,w&&w.peran.length?w.peran:null);
   return {id:s.id,sinta:s.nama,nama:w?w.nama:cad?cad.nama:tcase(s.nama),bidang:w?w.bidang:cad?cad.bidang:'',peran:pr};});
  DOSEN=out;try{sessionStorage.setItem(key,JSON.stringify({t:Date.now(),d:out}));}catch(e){}});}

var SPR={'6798253':'d1','5990843':'d2','6686320':'d3','5983637':'d4','6003739':'d5','6661523':'d6'};
var NPC=[], NPCLV={'6798253':'l2','5990843':'l1','6686320':'l2','5983637':'l1','6003739':'l2','6661523':'l1'};
var NX={'6798253':620,'5990843':1300,'6686320':1250,'5983637':400,'6003739':1800,'6661523':1600};
function npFrame(n,i){if(n.f!==i){n.f=i;n.el.style.backgroundPosition=(i*100/6)+'% 100%';}}
function makeNpc(){Object.keys(SPR).forEach(function(id){
  var n={id:id,s:SPR[id],lv:NPCLV[id],x:NX[id],tx:NX[id],wait:1+Math.random()*3,f:-1,stop:false,t:0};
  n.el=document.createElement('div'); n.el.className='np'; n.el.setAttribute('aria-label','Dosen MM'); n.el.npc=n;
  n.el.innerHTML='<i>?</i>'; n.el.style.backgroundImage='url('+src('p/'+n.s+'s.webp')+')'; ST.appendChild(n.el);
  npFrame(n,0); NPC.push(n);});}
function npDraw(n){n.el.style.left=n.x.toFixed(1)+'px'; n.el.style.top=(floorY(n.lv,n.x)-(n.bob||0)).toFixed(1)+'px'; n.el.classList.toggle('kn',!!KENAL[n.id]);}
var npT=0;
function npLoop(ts){
  var dt=npT?Math.min(.05,(ts-npT)/1000):0; npT=ts;
  NPC.forEach(function(n){
    if(n.stop){ npDraw(n); return; }
    if(n.wait>0){ n.wait-=dt; n.bob=0; npFrame(n,0); if(n.wait<=0){ n.tx=Math.max(40,Math.min(1960,n.x+(Math.random()<.5?-1:1)*(200+Math.random()*450))); } }
    else { var dx=n.tx-n.x, mv=44*dt;
      if(Math.abs(dx)<=mv){ n.x=n.tx; n.wait=1.5+Math.random()*3; }
      else { n.x+=(dx>0?1:-1)*mv; n.el.classList.toggle('fl',dx<0); n.t+=dt*7; npFrame(n,1+Math.floor(n.t)%4); n.bob=Math.abs(Math.sin(n.t*Math.PI))*1.5; } }
    npDraw(n);
  });
  requestAnimationFrame(npLoop);
}
function saveKenal(){try{localStorage.setItem('mm-dosen',JSON.stringify(Object.keys(KENAL)));}catch(e){}}
function shuf(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
var MEET=null;
function meet(n){
  if(MEET) MEET.stop=false; MEET=n; n.stop=true; n.el.classList.toggle('fl',n.x>P.x); npFrame(n,5);
  var d=dosen(n.id); if(!d) return;
  if(BB){BB.remove();BB=null;}
  var lv=n.lv==='l1'?'Lantai 1':'Lantai 2', h;
  if(KENAL[n.id]){ npFrame(n,6);
    h='<span class="tg">'+lv+' · Dosen MM</span><h3>'+esc(d.nama)+'</h3><p>Bidang: '+esc(d.bidang||'-')+'</p><p class="sm">Kamu sudah kenal beliau. Dosen MM kenal '+kenalN()+'/'+DOSEN.length+'.</p>';
  } else {
    var cl=dClues(d), c=cl.length?cl[Math.floor(Math.random()*cl.length)].t:'Dosen Magister Manajemen UNIKU.';
    var opt=shuf([d].concat(shuf(DOSEN.filter(function(x){return x.id!==d.id;})).slice(0,2)));
    h='<span class="tg">'+lv+' · Ada dosen lewat</span><h3>Siapa beliau?</h3><p class="cl">“'+esc(c)+'”</p><div class="ch v">'+
      opt.map(function(x){return '<button class="btn g" type="button" data-d="'+x.id+'">'+esc(x.nama)+'</button>';}).join('')+'</div>';
  }
  SH.innerHTML=h+'<button class="btn g" type="button" id="lpTutup">Lanjut jelajah</button>';
  SH.classList.add('on'); document.getElementById('lpTutup').onclick=closeSheet;
  setCam(n.x*SC-VW/2);
}
function dClues(d){var c=(d.peran||[]).map(function(p){return {t:p};});if(d.bidang&&!DKHUSUS[d.id])c.push({t:'Beliau mengampu bidang '+d.bidang+'.'});return c;}
SH.addEventListener('click',function(ev){
  var id=ev.target.getAttribute&&ev.target.getAttribute('data-d'); if(!id||!MEET) return;
  var d=dosen(MEET.id);
  if(id!==MEET.id){ if(window.LPS) LPS.play('s-turun'); ev.target.disabled=true; ev.target.textContent='Bukan, coba lagi'; return; }
  KENAL[MEET.id]=1; saveKenal(); if(window.LPS) LPS.play('s-kartu'); G.j+=5; save(); npFrame(MEET,6); npDraw(MEET);
  floatTxt(MEET.x,floorY(MEET.lv,MEET.x),'+5 Jejaring'); hud(['j']);
  ev.target.parentNode.outerHTML='<div class="kt">'+ic('jejaring')+'<div><b>Kenalan dengan '+esc(d.nama)+'</b><p>Bidang: '+esc(d.bidang||'-')+'</p></div></div>'+
    (kenalN()===DOSEN.length?'<p><b>🏅 Kenal Semua Dosen MM!</b></p>':'<p class="sm">Dosen MM kenal '+kenalN()+'/'+DOSEN.length+'.</p>');
});
var _close=closeSheet; closeSheet=function(){ _close(); if(MEET){ MEET.stop=false; MEET.wait=1.5; MEET=null; } };

/* ================= TAHAP D: monster Malas, Jajan, Kesibukan ================= */
var MON={
 malas:{n:'Malas',sem:0,w:78,walk:false,say:'Hoaaam... kuliahnya nanti saja, ya?',
  opt:[['Pasang target kecil: selesaikan satu tugas hari ini.',1],['Tidur dulu sebentar, nanti juga semangat.',0],['Tunggu sampai mood datang.',0]],
  win:'Target kecil mengalahkan rasa malas. Sedikit demi sedikit, tugas selesai.'},
 jajan:{n:'Jajan',sem:1,w:66,walk:true,say:'Boba dulu, yuk! Uang kuliahnya pakai dulu saja!',
  opt:[['Sisihkan biaya kuliah lebih dulu, jajan dari sisanya.',1],['Jajan sekarang, biaya kuliah dipikir nanti.',0],['Pinjam uang teman dulu.',0]],
  win:'Anggaran dulu, jajan belakangan. Ilmu keuangan langsung terpakai!'},
 sibuk:{n:'Kesibukan',sem:2,w:56,walk:true,say:'Kerjaan kantor menumpuk! Kuliahnya libur dulu saja!',
  opt:[['Susun prioritas dan jadwal: kuliah tetap jalan, pekerjaan dibagi.',1],['Bolos kuliah sampai pekerjaan beres.',0],['Kerjakan semuanya sekaligus sampai begadang.',0]],
  win:'Prioritas yang jelas membuat kerja dan kuliah sama-sama jalan.'}};
if(!G.mon) G.mon={};
var M=null;
function monSrc(k,i){return src('p/'+k+i+'.webp');}
function spawnCheck(){
  if(M||G.sem>2) return;
  var k=Object.keys(MON).filter(function(k){return MON[k].sem===G.sem&&!G.mon[k];})[0]; if(!k) return;
  var s=SEM[G.sem]; if(!s.t.some(function(t){return G.done[G.sem+':'+t[0]];})) return;
  var tg=s.t.filter(function(t){return !G.done[G.sem+':'+t[0]]&&['konsentrasi','sidang','aula'].indexOf(t[0])<0;})[0]; if(!tg) return;
  var o=RM[tg[0]], m=MON[k];
  M={k:k,room:o.id,ready:false,x:1850,lv:'l1',f:0,t:0};
  M.el=document.createElement('div'); M.el.className='mo'; M.el.style.width=m.w+'px'; M.el.style.marginLeft=(-m.w/2)+'px';
  for(var i=0;i<5;i++){var im=new Image(); im.src=monSrc(k,i);}
  ST.appendChild(M.el);
  if(window.LPS) LPS.voice('v-waduh'); banner('Awas! Monster '+m.n+' keluar dari gudang!<br><small>Ia menuju '+o.n+'.</small>');
  if(!m.walk){ M.x=o.s[0]+40; M.lv=o.lv; M.ready=true; monDraw(); puff(M.x,floorY(M.lv,M.x)); monIdle(); return; }
  M.pts=route(o,'l1',1850); M.pts[M.pts.length-1]=[o.s[0]+40,o.s[1],'h',o.lv]; M.i=0; M.y=floorY('l1',1850); monDraw();
  var t0=null; (function step(ts){ if(!M||M.ready) return; if(t0===null) t0=ts; var dt=Math.min(.05,(ts-t0)/1000); t0=ts;
    var tg=M.pts[M.i], dx=tg[0]-M.x, mv=70*dt;
    if(tg[2]==='v'){ var dy=tg[1]-M.y, d=Math.hypot(dx,dy); if(d<=mv){M.x=tg[0];M.y=tg[1];M.lv=tg[3];M.i++;} else {M.x+=dx/d*mv;M.y+=dy/d*mv;} }
    else { if(Math.abs(dx)<=mv){M.x=tg[0];M.i++;} else M.x+=(dx>0?1:-1)*mv; M.y=floorY(M.lv,M.x); }
    if(Math.abs(dx)>1) M.el.classList.toggle('fl',dx<0);
    M.t+=dt*7; M.f=Math.floor(M.t)%4; monDraw();
    if(M.i>=M.pts.length){ M.ready=true; M.el.classList.remove('fl'); monIdle(); return; }
    requestAnimationFrame(step); })(performance.now());
}
function monDraw(){ if(!M) return; M.el.style.left=M.x+'px'; M.el.style.top=(M.y==null?floorY(M.lv,M.x):M.y)+'px'; M.el.style.backgroundImage='url('+monSrc(M.k,M.f)+')'; }
function monIdle(){ if(!M||!M.ready) return; M.t+=1; M.f=Math.floor(M.t)%4; M.y=null; monDraw(); setTimeout(monIdle,350); }
function fight(o){
  var m=MON[M.k]; if(BB){BB.remove();BB=null;}
  SH.innerHTML='<span class="tg">Monster menghadang</span><h3>Si '+m.n+' menghalangi '+o.n+'!</h3><p class="cl">“'+esc(m.say)+'”</p><p><b>Apa jurusmu?</b></p><div class="ch v">'+
    shuf(m.opt.map(function(a,i){return [a[0],i];})).map(function(a){return '<button class="btn g" type="button" data-m="'+a[1]+'">'+esc(a[0])+'</button>';}).join('')+'</div>'+
    '<button class="btn" type="button" id="lpTutup">Nanti dulu</button>';
  SH.classList.add('on'); document.getElementById('lpTutup').onclick=closeSheet; setFrame(0);
}
SH.addEventListener('click',function(ev){
  var mi=ev.target.getAttribute&&ev.target.getAttribute('data-m'); if(mi==null||!M) return;
  var m=MON[M.k];
  if(!m.opt[+mi][1]){ if(window.LPS) LPS.play('s-turun'); ev.target.disabled=true; ev.target.textContent='Belum mempan. Coba jurus lain.'; return; }
  if(window.LPS) LPS.voice('v-beres'); var o=RM[M.room], mm=M; M=null; mm.ready=false; G.mon[mm.k]=1; G.k+=5; save();
  mm.el.style.backgroundImage='url('+monSrc(mm.k,4)+')'; mm.el.classList.add('kal'); setTimeout(function(){mm.el.remove();},1100);
  floatTxt(mm.x,floorY(mm.lv,mm.x),'+5 Karya'); setFrame(7); hud(['k']);
  ev.target.parentNode.outerHTML='<div class="kt">'+ic('kilau')+'<div><b>Si '+m.n+' kalah!</b><p>'+esc(m.win)+'</p></div></div><div class="ch"><button class="btn g" type="button" id="lpMasuk">Masuk '+esc(o.n)+'</button></div>';
  var t=document.getElementById('lpTutup'); if(t) t.textContent='Lanjut jelajah';
  document.getElementById('lpMasuk').onclick=function(){ closeSheet(); roomVisit(o); };
});

/* ================= TAHAP E: Ruang Guru Besar, Ruang Direktur, sertifikat ================= */
function unlock(id){var o=RM[id]; if(!o||!o.lk) return; o.lk=false; o.el.classList.remove('lk'); o.el.querySelector('.lb').textContent=o.n;}
function unlocks(){ if(G.sem>2) unlock('direktur'); if(DOSEN.length&&kenalN()>=DOSEN.length) unlock('gurubesar'); }
var _hud=hud; hud=function(b){ _hud(b); unlocks(); };
var _rv=roomVisit; roomVisit=function(o){
  if(o.id==='gurubesar'){ var ex='';
    if(!G.gb){ G.gb=1; G.k+=10; save(); floatTxt(P.x,P.y,'+10 Karya'); hud(['k']);
      ex='<div class="kt">'+ic('kartu')+'<div><b>Kartu bonus: Kenal Semua Dosen</b><p>Kamu sudah berkenalan dengan keenam dosen Magister Manajemen UNIKU. Jejaring adalah modal penting selama kuliah dan sesudahnya.</p></div></div>'; }
    openRoom(o,ex); return; }
  if(o.id==='direktur'){ certOpen(o); return; }
  _rv(o);
};
function jalurTx(){return G.jalur==='rpl'?'Jalur RPL':G.jalur==='reg'?'Jalur Reguler':'';}
function konsTx(){var o=RM[G.kons||''];return o?o.n.replace(/^Kelas\s*/,''):'';}
var CV=null, NM='';
try{NM=localStorage.getItem('mm-lp-nama')||'';}catch(e){}
function certOpen(o){
  if(window.LPS) LPS.voice('v-lulus');
  if(BB){BB.remove();BB=null;}
  SH.innerHTML='<span class="tg">Lantai 1 · Ruang Direktur</span><h3>Selamat, kamu lulus! 🎓</h3>'+
   '<p class="sm">Isi nama (boleh dikosongkan). Nama hanya tersimpan di perangkatmu.</p><input id="lpNm" maxlength="40" placeholder="Nama di sertifikat" value="'+esc(NM)+'">'+
   '<div class="cimg"><img id="lpCi" alt="Sertifikat Lulus Lorong MM"></div>'+
   '<div class="ch"><button class="btn g" type="button" id="lpShr">Bagikan</button><button class="btn" type="button" id="lpSv">Simpan gambar</button></div>'+
   '<div class="ch"><a class="btn g" id="lpWa" target="_blank" rel="noopener" href="#">💬 Minta dihubungi tim PMB</a><a class="btn" href="https://mm.uniku.ac.id/penerimaan/#daftar" target="_top">Daftar</a></div>'+
   '<p class="sm">Sertifikat permainan, bukan dokumen resmi.</p><button class="btn" type="button" id="lpTutup">Lanjut jelajah</button>';
  SH.classList.add('on'); document.getElementById('lpTutup').onclick=closeSheet;
  var IN=document.getElementById('lpNm'), CI=document.getElementById('lpCi'), WA=document.getElementById('lpWa');
  function upd(){ cDraw(NM,true,function(c){CV=c; CI.src=c.toDataURL('image/jpeg',.85);});
    WA.href='https://wa.me/6287723555665?text='+encodeURIComponent('Halo tim PMB MM UNIKU, saya '+(NM||'[nama]')+'. Saya baru lulus game Lorong MM'+(jalurTx()?' ('+jalurTx()+')':'')+'. Saya ingin dihubungi untuk informasi pendaftaran.'); }
  upd();
  IN.addEventListener('input',function(){NM=IN.value.trim(); try{localStorage.setItem('mm-lp-nama',NM);}catch(e){} clearTimeout(upd.t); upd.t=setTimeout(upd,250);});
  document.getElementById('lpSv').onclick=function(){ if(CV) CV.toBlob(function(b){var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='sertifikat-lorong-mm.png';document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();},800);},'image/png'); };
  document.getElementById('lpShr').onclick=function(){ if(!CV) return; var tx='Aku lulus Lorong MM UNIKU! Coba juga: https://mm.uniku.ac.id/adventure/';
    CV.toBlob(function(b){var fl;try{fl=new File([b],'sertifikat-lorong-mm.png',{type:'image/png'});}catch(e){}
      if(fl&&navigator.canShare&&navigator.canShare({files:[fl]})) navigator.share({files:[fl],title:'Sertifikat Lorong MM',text:tx}).catch(function(){});
      else if(navigator.share) navigator.share({title:'Sertifikat Lorong MM',text:tx}).catch(function(){});
      else document.getElementById('lpSv').click(); },'image/png'); };
}
var FNT='system-ui,-apple-system,"Segoe UI",Roboto,sans-serif', CIM={};
function cLoad(list,cb){var n=list.length; list.forEach(function(f){ if(CIM[f]!==undefined){ if(--n===0) cb(); return; }
  var i=new Image(); i.crossOrigin='anonymous'; i.onload=function(){CIM[f]=i; if(--n===0) cb();}; i.onerror=function(){CIM[f]=false; if(--n===0) cb();}; i.src=src(f)+(/^https?:/.test(src(f))?'?c=1':''); });}
function rr(x,a,b,w,h,r){x.beginPath(); if(x.roundRect) x.roundRect(a,b,w,h,r); else x.rect(a,b,w,h);}
function wrap(x,t,cx,y,mw,lh){var w=String(t).split(' '),l='',o=[];w.forEach(function(s){var tr=l?l+' '+s:s;if(x.measureText(tr).width>mw&&l){o.push(l);l=s;}else l=tr;});o.push(l);o.forEach(function(q,k){x.fillText(q,cx,y+k*lh);});return o.length;}
function cDraw(name,withImg,cb){ cLoad(['logo-mm.png','p/'+P.kind+'7.webp'],function(){
  var c=document.createElement('canvas'),W=1080,H=1350; c.width=W; c.height=H; var x=c.getContext('2d');
  x.fillStyle='#FAF6EC'; x.fillRect(0,0,W,H); x.strokeStyle='#C9A23F'; x.lineWidth=14; x.strokeRect(40,40,W-80,H-80); x.strokeStyle='#8A6A1F'; x.lineWidth=3; x.strokeRect(66,66,W-132,H-132);
  x.fillStyle='#231E15'; x.fillRect(66,66,W-132,250); x.textAlign='center';
  var lg=withImg&&CIM['logo-mm.png'];
  if(lg){var lh=62,lw=lg.width/lg.height*lh,pw=lw+48; x.fillStyle='#FFFFFF'; rr(x,W/2-pw/2,86,pw,lh+24,16); x.fill(); x.drawImage(lg,W/2-lw/2,98,lw,lh);}
  else {x.fillStyle='#C9A46A'; x.font='700 30px '+FNT; x.fillText('MAGISTER MANAJEMEN · UNIVERSITAS KUNINGAN',W/2,140);}
  x.fillStyle='#FFFFFF'; x.font='800 70px '+FNT; x.fillText('Sertifikat Lulus',W/2,240); x.fillStyle='#C9A23F'; x.font='800 52px '+FNT; x.fillText('Lorong MM',W/2,296);
  var sp=withImg&&CIM['p/'+P.kind+'7.webp']; if(sp){x.imageSmoothingEnabled=false; var ih=330,iw=sp.width/sp.height*ih; x.drawImage(sp,W-120-iw,350,iw,ih); x.imageSmoothingEnabled=true;}
  x.textAlign='left'; x.fillStyle='#6B604C'; x.font='600 30px '+FNT; x.fillText('Diberikan kepada',120,390);
  x.fillStyle='#231E15'; var nm=name||'Mahasiswa Lorong MM',fs=60; do{x.font='800 '+fs+'px '+FNT; fs-=2;}while(x.measureText(nm).width>620&&fs>30); x.fillText(nm,120,462);
  x.fillStyle='#6B604C'; x.font='500 30px '+FNT;
  wrap(x,'telah menuntaskan 3 semester di Lorong MM UNIKU'+(jalurTx()?' melalui '+jalurTx():'')+(konsTx()?', konsentrasi '+konsTx():'')+'.',120,540,600,42);
  var st=[['Ilmu',G.i],['Jejaring',G.j],['Karya',G.k],['Kartu MM',Object.keys(G.got).length+'/'+KARTU.length],['Dosen dikenal',kenalN()+'/'+DOSEN.length],['Monster dikalahkan',Object.keys(G.mon||{}).length+'/3']];
  st.forEach(function(a,i){var col=i%3,row=Math.floor(i/3),bx=120+col*285,by=680+row*130; x.fillStyle='#FFFFFF'; x.strokeStyle='#E8DDC3'; x.lineWidth=2; rr(x,bx,by,265,110,16); x.fill(); x.stroke();
    x.textAlign='center'; x.fillStyle='#8A6A1F'; x.font='600 24px '+FNT; x.fillText(a[0],bx+132,by+40); x.fillStyle='#231E15'; x.font='800 42px '+FNT; x.fillText(String(a[1]),bx+132,by+90);});
  x.fillStyle='#F4E3B5'; rr(x,120,950,840,110,18); x.fill(); x.fillStyle='#C9A23F'; x.fillRect(120,950,10,110); x.fillStyle='#231E15'; x.font='italic 700 29px '+FNT; x.textAlign='center';
  wrap(x,'“Kuliah tidak menambah masalah, kuliah menyelesaikannya.”',W/2,996,780,40);
  x.fillStyle='#231E15'; x.fillRect(66,1120,W-132,164); x.fillStyle='#F4E3B5'; x.font='700 30px '+FNT; x.fillText('Main dan daftar di',W/2,1182);
  x.fillStyle='#C9A23F'; x.font='800 46px '+FNT; x.fillText('mm.uniku.ac.id/adventure',W/2,1244);
  x.fillStyle='#8A6A1F'; x.font='600 22px '+FNT; x.textAlign='right'; x.fillText('Sertifikat permainan · '+new Date().toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'}),W-120,1096);
  try{ c.toDataURL(); cb(c); }catch(e){ if(withImg) cDraw(name,false,cb); else cb(c); }
});}
var TQ=document.getElementById('lpTanya'); if(TQ) TQ.onclick=function(){ var l=document.querySelector('.mmh-launch'); if(l) l.click(); else location.href='/?tanya=1'; };

/* ================= Suara (efek dari MM Tycoon) + tombol ulang ================= */
var SND=(function(){var on=true,B={},AC=null,G=null,last='',P0=R.getAttribute('data-snd')||'snd/';
 try{var v=localStorage.getItem('mm-lp-suara'); if(v!==null) on=v==='1';}catch(e){}
 var LG=['id','su','jv','en'];
 function ctx(){try{if(!AC){var C=window.AudioContext||window.webkitAudioContext;if(C){AC=new C();G=AC.createGain();G.connect(AC.destination);}}if(AC&&AC.state!=='running'&&AC.resume)AC.resume();}catch(e){}}
 function load(k,cb){ if(B[k]){cb&&cb(B[k]);return;} if(!AC||!window.fetch) return;
  fetch(P0+k+'.mp3').then(function(r){return r.arrayBuffer();}).then(function(a){return new Promise(function(ok,no){AC.decodeAudioData(a,ok,no);});}).then(function(b){B[k]=b;cb&&cb(b);}).catch(function(){}); }
 function play(k,vol){ if(!on) return; ctx(); if(!AC){ try{var a=new Audio(P0+k+'.mp3'); a.volume=vol||.8; a.play().catch(function(){});}catch(e){} return; }
  load(k,function(b){ try{var s=AC.createBufferSource(),g=AC.createGain(); g.gain.value=vol||.8; s.buffer=b; s.connect(g); g.connect(G); s.start(0);}catch(e){} }); }
 function voice(v){ var l=LG.filter(function(x){return x!==last;}); last=l[Math.floor(Math.random()*l.length)]; play(v+'-'+last,1); }
 R.addEventListener('pointerdown',function(){ ctx(); ['s-langkah','s-kartu','s-koin','s-tepuk','s-turun'].forEach(function(k){load(k);}); },{once:true});
 var BT=document.getElementById('lpSnd');
 function ui(){ if(BT){ BT.textContent=on?'🔊':'🔇'; BT.setAttribute('aria-label',on?'Matikan suara':'Nyalakan suara'); } }
 if(BT) BT.onclick=function(){ on=!on; try{localStorage.setItem('mm-lp-suara',on?'1':'0');}catch(e){} ui(); if(on){ctx(); play('s-koin');} };
 ui(); return {play:play,voice:voice};
})();
window.LPS=SND;
var RS=document.getElementById('lpReset');
if(RS) RS.onclick=function(){ if(!window.confirm('Hapus progres permainan dan mulai lagi dari awal?')) return;
  try{ localStorage.removeItem(KEY); localStorage.removeItem('mm-dosen'); sessionStorage.removeItem('mm-dosen-v5'); }catch(e){} location.reload(); };
window.LPB=function(){ if(STB&&!STB.hidden) hud(); };

/* ---------- Mulai ---------- */
fit();
OV.querySelectorAll('[data-p]').forEach(function(b){
  b.onclick=function(){
    P.kind=b.getAttribute('data-p'); preload(P.kind);
    P.el=document.createElement('div'); P.el.className='tk'; P.el.setAttribute('aria-label','Tokohmu');
    ST.appendChild(P.el); setFrame(0); place();
    OV.style.display='none'; if(VW<600) TGB.classList.add('min'); makeNpc(); requestAnimationFrame(npLoop); loadD(); hud(); loadF(); setTimeout(spawnCheck,4000);
    setCam(P.x*SC-VW*.35);
    say(470,500,'Halo! Geser layar untuk melihat gedung. Tekan tokohmu lalu geser ke ruangan, atau ketuk ruangannya.',7000);
  };
});
})();
