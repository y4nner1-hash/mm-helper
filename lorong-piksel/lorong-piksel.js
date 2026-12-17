/* Lorong MM versi piksel. Tahap a (gedung 2 lantai): geser layar, geser tokoh, masuk ruangan.
   Koordinat memakai ruang gambar gedung2.webp 2448x620. */
(function(){
'use strict';
var R=document.getElementById('lp'); if(!R) return;
var IMG=R.getAttribute('data-img')||'img/';
function src(f){return (window.LP_IMG&&window.LP_IMG['img/'+f])||IMG+f;}
var CAM=document.getElementById('lpCam'), ST=document.getElementById('lpSt'), SH=document.getElementById('lpSh'),
    OV=document.getElementById('lpOv'), HINT=document.getElementById('lpHint'),
    MM=document.getElementById('lpMm'), MMV=document.getElementById('lpMmV'), MMP=document.getElementById('lpMmP');
var W=2448,H=620;

/* ---------- Lantai, tangga, pintu taman ---------- */
function floorY(lv,x){
  if(lv==='g') return 580;
  if(lv==='l1') return 482;
  return (x<822||x>1636)?292:277; /* l2: blok tengah sedikit lebih rendah */
}
var CONN=[ /* penghubung antarlantai: titik bawah (ax) dan atas (bx) */
  {a:'l1',b:'l2',ax:812,bx:866},   /* tangga A */
  {a:'l1',b:'l2',ax:1348,bx:1402}, /* tangga B */
  {a:'g',b:'l1',ax:470,bx:470},   /* anak tangga batu dari taman */
  {a:'g',b:'l1',ax:960,bx:960},
  {a:'g',b:'l1',ax:2100,bx:2100}
];
var ORD={g:0,l1:1,l2:2};

/* ---------- Ruangan ---------- */
function rm(id,n,x0,x1,y0,y1,lv,d,lk){return {id:id,n:n,r:[x0,y0,x1-x0,y1-y0],lv:lv,s:[Math.round((x0+x1)/2),0],d:d,lk:!!lk};}
var ROOMS=[
 rm('gazebo','Taman & Gazebo',180,350,500,612,'g','Taman depan dengan gazebo. Tempat diskusi santai sebelum dan sesudah kuliah.'),
 rm('musholla','Musholla',1060,1186,500,615,'g','Musholla di depan ruang Kaprodi.'),
 rm('pemasaran','Kelas Pemasaran',25,242,95,298,'l2','Kelas bertema pemasaran, salah satu konsentrasi di Magister Manajemen.'),
 rm('keuangan','Kelas Keuangan',250,442,95,298,'l2','Kelas bertema keuangan, salah satu konsentrasi di Magister Manajemen.'),
 rm('sdm','Kelas SDM',450,632,95,298,'l2','Kelas bertema manajemen SDM, salah satu konsentrasi di Magister Manajemen.'),
 rm('hybrid','Kelas Hybrid',640,820,95,298,'l2','Kuliah tatap muka dan daring di ruang yang sama.'),
 rm('aula','Aula',826,1182,90,282,'l2','Dua ruang yang tersambung menjadi aula. Tempat acara bersama.'),
 rm('publikasi','Ruang Publikasi',1190,1336,90,282,'l2','Ruang kecil untuk urusan publikasi ilmiah.'),
 rm('strategi','Kelas Strategi',1340,1632,90,282,'l2','Papan penuh grafik: IFE, EFE, matriks IE, dan QSPM.'),
 rm('kepemimpinan','Kelas Kepemimpinan',1640,2018,95,298,'l2','Belajar memimpin tim dan mengelola perubahan.'),
 rm('metode','Kelas Metode Riset',2024,2346,95,298,'l2','Bekal menyusun tugas akhir.'),
 rm('perpus','Perpustakaan',25,372,310,492,'l1','Rak buku dan meja baca untuk mencari bahan tugas akhir.'),
 rm('direktur','Ruang Direktur',380,522,310,492,'l1','Ruang kantor. Pintunya tertutup.',1),
 rm('wadir','Ruang Wakil Direktur',525,667,310,492,'l1','Ruang kantor. Pintunya tertutup.',1),
 rm('gurubesar','Ruang Guru Besar',670,800,310,492,'l1','Ruang kantor. Pintunya tertutup.',1),
 rm('tu','Tata Usaha',866,1046,300,492,'l1','Layanan administrasi. Di game ini, meja Help Desk Kang Emem juga ada di sini.'),
 rm('kaprodi','Ruang Kaprodi',1050,1322,300,492,'l1','Tempat konsultasi jalur studi: Reguler atau RPL.'),
 rm('dosen','Ruang Dosen',1416,1712,300,492,'l1','Para dosen sering keluar-masuk dari sini.'),
 rm('sidang','Ruang Sidang',1716,2016,300,492,'l1','Tujuan akhir sebelum wisuda.'),
 rm('gudang','Gudang',2020,2346,300,492,'l1','Gudang. Pintunya tertutup.',1)
];
var RM={}; ROOMS.forEach(function(o){o.s[1]=floorY(o.lv,o.s[0]); RM[o.id]=o;});
RM.musholla.s=[1120,580]; RM.gazebo.s=[265,580];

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
  SC=Math.min((VH-110)/H, Math.max(VW/760, VH*0.62/H));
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
var EM=document.createElement('div'); EM.className='em'; EM.style.left='520px'; EM.style.top='580px'; ST.appendChild(EM);
var BB=null;
function say(x,y,t,ms){
  if(BB) BB.remove();
  BB=document.createElement('div'); BB.className='bb'; BB.textContent=t;
  BB.style.left=Math.max(6,Math.min(x-30,W-260))+'px'; BB.style.top=(y-150)+'px';
  ST.appendChild(BB); var b=BB;
  if(ms) setTimeout(function(){if(b===BB){b.remove();BB=null;}},ms);
}

/* ---------- Tokoh ---------- */
var P={el:null,x:450,y:580,lv:'g',room:'gazebo',kind:'p1',walk:null,frame:0,flip:false};
function setFrame(i){P.el.style.backgroundImage='url('+src('p/'+P.kind+i+'.webp')+')';}
function place(){P.el.style.left=P.x+'px'; P.el.style.top=P.y+'px'; P.el.classList.toggle('fl',P.flip); mmDot();}
function puff(x,y){var e=document.createElement('div'); e.className='pf'; e.style.left=x+'px'; e.style.top=y+'px'; ST.appendChild(e); setTimeout(function(){e.remove();},600);}
function preload(k){for(var i=0;i<9;i++){var im=new Image(); im.src=src('p/'+k+i+'.webp');}}

/* Jalur: berjalan di garis lantai, pindah lantai lewat penghubung terdekat */
function route(to){
  var pts=[], lv=P.lv, x=P.x, guard=0;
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
  closeSheet(); cancelAnimationFrame(raf);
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
  setTimeout(function(){ if(!P.walk&&!drag) setFrame(0); },900);
  openRoom(o);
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
  pan={id:ev.pointerId,x0:ev.clientX,y0:ev.clientY,c0:CX,moved:false};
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
function openRoom(o){
  if(BB){BB.remove();BB=null;}
  SH.innerHTML='<span class="tg">'+(o.lv==='g'?'Halaman depan':o.lv==='l1'?'Lantai 1':'Lantai 2')+'</span><h3>'+(o.lk?'🔒 ':'')+o.n+'</h3>'+
    '<p>'+o.d+'</p><button class="btn g" type="button" id="lpTutup">'+(o.lk?'Kembali':'Lanjut jelajah')+'</button>';
  SH.classList.add('on');
  document.getElementById('lpTutup').onclick=closeSheet;
}
function closeSheet(){SH.classList.remove('on');}
function hideHint(){HINT.style.opacity='0';}

/* ---------- Mulai ---------- */
fit();
OV.querySelectorAll('[data-p]').forEach(function(b){
  b.onclick=function(){
    P.kind=b.getAttribute('data-p'); preload(P.kind);
    P.el=document.createElement('div'); P.el.className='tk'; P.el.setAttribute('aria-label','Tokohmu');
    ST.appendChild(P.el); setFrame(0); place();
    OV.style.display='none';
    setCam(P.x*SC-VW*.35);
    say(520,580,'Halo! Geser layar untuk melihat gedung. Tekan tokohmu lalu geser ke ruangan, atau ketuk ruangannya.',7000);
  };
});
})();
