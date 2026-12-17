/* Lorong MM versi piksel. Tahap a: gedung, geser tokoh, masuk ruangan.
   Koordinat memakai ruang gambar gedung 1080x1920. */
(function(){
'use strict';
var R=document.getElementById('lp'); if(!R) return;
var IMG=R.getAttribute('data-img')||'img/';
function src(f){return (window.LP_IMG&&window.LP_IMG['img/'+f])||IMG+f;}
var ST=document.getElementById('lpSt'), SH=document.getElementById('lpSh'), OV=document.getElementById('lpOv'), HINT=document.getElementById('lpHint');
var W=1080,H=1920,SC=1;
var STAIR_X=547;
var FY={1:1700,2:1292,3:900,4:565};

/* Ruangan: r = kotak sentuh [x,y,w,h], s = titik berdiri, f = lantai */
var ROOMS=[
 {id:'kepemimpinan',n:'Ruang Kepemimpinan',r:[850,170,190,300],s:[930,445],f:4,
  img:'ruang-kepemimpinan.webp',d:'Di sini kamu belajar memimpin tim dan mengelola perubahan. Ruangannya ada di atap, dekat tiang bendera.'},
 {id:'aula',n:'Aula Wisuda',r:[80,170,770,400],s:[650,560],f:4,
  d:'Panggung sidang dan wisuda. Nanti terbuka setelah kamu menyelesaikan semester.'},
 {id:'riset',n:'Riset & Tugas Akhir',r:[85,575,420,355],s:[250,900],f:3,
  d:'Perpustakaan dan meja riset. Tempat menyusun tugas akhir.'},
 {id:'strategi',n:'Ruang Strategi',r:[590,575,410,400],s:[720,905],f:3,
  d:'Papan penuh grafik: IFE, EFE, matriks IE, dan QSPM.'},
 {id:'kelas',n:'Kelas Hybrid',r:[85,945,420,375],s:[200,1292],f:2,
  d:'Kuliah tatap muka dan daring di kelas yang sama.'},
 {id:'jalur',n:'Jalur Studi',r:[590,990,410,365],s:[900,1288],f:2,
  d:'Dua pintu: Reguler dan RPL (pintu berbintang).'},
 {id:'lobi',n:'Lobi',r:[60,1330,445,470],s:[330,1700],f:1,
  d:'Lobi Pascasarjana. Titik awal petualanganmu.'},
 {id:'helpdesk',n:'Help Desk',r:[590,1370,425,450],s:[700,1722],f:1,
  d:'Meja Kang Emem. Di versi web, dari sini kamu bisa langsung bertanya ke help desk.'}
];
var RM={}; ROOMS.forEach(function(o){RM[o.id]=o;});

/* ---------- Skala panggung ---------- */
function fit(){
  var vw=R.parentNode===document.body?window.innerWidth:R.parentNode.clientWidth;
  var vh=window.innerHeight;
  var w=Math.min(vw,vh*W/H), h=w*H/W;
  R.style.width=w+'px'; R.style.height=h+'px';
  SC=w/W; ST.style.transform='scale('+SC+')';
}
window.addEventListener('resize',fit); fit();

/* ---------- Ruangan ---------- */
ROOMS.forEach(function(o){
  var e=document.createElement('div'); e.className='rm'; e.dataset.id=o.id;
  e.style.cssText='left:'+o.r[0]+'px;top:'+o.r[1]+'px;width:'+o.r[2]+'px;height:'+o.r[3]+'px';
  e.innerHTML='<span class="lb">'+o.n+'</span>';
  ST.appendChild(e); o.el=e;
});
function roomAt(x,y){
  for(var i=0;i<ROOMS.length;i++){var r=ROOMS[i].r; if(x>=r[0]&&x<=r[0]+r[2]&&y>=r[1]&&y<=r[1]+r[3]) return ROOMS[i];}
  return null;
}
document.getElementById('lpLbl').onclick=function(){R.classList.toggle('lbl');};

/* ---------- Kang Emem di lobi ---------- */
var EM=document.createElement('div'); EM.className='em'; EM.style.left='420px'; EM.style.top='1700px'; ST.appendChild(EM);
var BB=null;
function say(x,y,t,ms){
  if(BB) BB.remove();
  BB=document.createElement('div'); BB.className='bb'; BB.textContent=t;
  BB.style.left=Math.max(10,Math.min(x-40,W-540))+'px'; BB.style.top=(y-250)+'px';
  ST.appendChild(BB); var b=BB;
  if(ms) setTimeout(function(){if(b===BB){b.remove();BB=null;}},ms);
}

/* ---------- Tokoh ---------- */
var P={el:null,x:330,y:1700,f:1,room:'lobi',kind:'p1',walk:null,frame:0,flip:false,busy:false};
function setFrame(i){P.el.style.backgroundImage='url('+src('p/'+P.kind+i+'.webp')+')';}
function place(){P.el.style.left=P.x+'px'; P.el.style.top=P.y+'px'; P.el.classList.toggle('fl',P.flip);}
function puff(x,y){var e=document.createElement('div'); e.className='pf'; e.style.left=x+'px'; e.style.top=y+'px'; ST.appendChild(e); setTimeout(function(){e.remove();},600);}
function preload(k){for(var i=0;i<9;i++){var im=new Image(); im.src=src('p/'+k+i+'.webp');}}

/* Jalur: ke tangga, naik/turun, lalu ke ruangan */
function route(to){
  var pts=[];
  if(to.f!==P.f){ pts.push([STAIR_X,FY[P.f],'h']); pts.push([STAIR_X,FY[to.f],'v']); }
  pts.push([to.s[0],to.s[1],'h']);
  return pts;
}
var raf=0;
function walkTo(to){
  if(P.busy) return;
  closeSheet();
  var pts=route(to), t0=null, i=0, sp=430; /* unit per detik */
  var from=[P.x,P.y];
  cancelAnimationFrame(raf);
  P.walk=to;
  function step(ts){
    if(t0===null) t0=ts;
    var dt=Math.min(.05,(ts-t0)/1000); t0=ts;
    var tg=pts[i], dx=tg[0]-P.x, dy=tg[1]-P.y, dist=Math.hypot(dx,dy), mv=sp*dt*(tg[2]==='v'?.7:1);
    if(dist<=mv){P.x=tg[0];P.y=tg[1];i++; if(tg[2]==='v'){P.f=to.f;}}
    else{P.x+=dx/dist*mv; P.y+=dy/dist*mv;}
    P.frame+=dt*8;
    if(tg[2]==='v'){ setFrame(4+(Math.floor(P.frame)%2)); P.flip=false; }
    else { if(Math.abs(dx)>1) P.flip=dx<0; setFrame([1,2,3,2][Math.floor(P.frame)%4]); }
    place();
    if(i>=pts.length){ P.walk=null; arrive(to); return; }
    raf=requestAnimationFrame(step);
  }
  raf=requestAnimationFrame(step);
}
function arrive(o){
  P.room=o.id; P.f=o.f; setFrame(7); place();
  setTimeout(function(){ if(!P.walk&&!drag) setFrame(0); },900);
  openRoom(o);
}

/* ---------- Geser (drag) ---------- */
var drag=null, hv=null;
function toStage(ev){var b=R.getBoundingClientRect(); return [(ev.clientX-b.left)/SC,(ev.clientY-b.top)/SC];}
function setHv(o){ if(hv===o) return; if(hv) hv.el.classList.remove('hv'); hv=o; if(hv) hv.el.classList.add('hv'); }
function onDown(ev){
  if(OV.style.display!=='none') return;
  var p=toStage(ev);
  if(ev.target===P.el){
    ev.preventDefault(); cancelAnimationFrame(raf); P.walk=null; closeSheet();
    drag={sx:P.x,sy:P.y,sf:P.f,moved:false,id:ev.pointerId,ox:p[0]-P.x,oy:p[1]-P.y};
    try{R.setPointerCapture(ev.pointerId);}catch(e){}
    P.el.classList.add('dr'); setFrame(8); hideHint();
    return;
  }
  /* ketuk ruangan = berjalan ke sana */
  if(ev.target.closest&&ev.target.closest('.sh,.hud')) return;
  var o=roomAt(p[0],p[1]);
  if(o){ hideHint(); if(o.id===P.room&&!P.walk){openRoom(o);} else walkTo(o); }
}
function onMove(ev){
  if(!drag||ev.pointerId!==drag.id) return;
  var p=toStage(ev);
  P.x=Math.max(30,Math.min(W-30,p[0]-drag.ox)); P.y=Math.max(160,Math.min(H-10,p[1]-drag.oy));
  drag.moved=true; P.flip=false; place();
  setHv(roomAt(P.x,P.y-60));
}
function onUp(ev){
  if(!drag||ev.pointerId!==drag.id) return;
  P.el.classList.remove('dr');
  var o=roomAt(P.x,P.y-60); setHv(null);
  if(o){ P.x=o.s[0]; P.y=o.s[1]; P.f=o.f; puff(P.x,P.y); arrive(o); }
  else { P.x=drag.sx; P.y=drag.sy; P.f=drag.sf; setFrame(0); place(); puff(P.x,P.y); if(!drag.moved) openRoom(RM[P.room]); }
  drag=null;
}
R.addEventListener('pointerdown',onDown);
R.addEventListener('pointermove',onMove);
R.addEventListener('pointerup',onUp);
R.addEventListener('pointercancel',onUp);

/* ---------- Panel ruangan ---------- */
function openRoom(o){
  if(BB){BB.remove();BB=null;}
  SH.innerHTML='<span class="tg">Lantai '+(o.f===4?'atas':o.f)+'</span><h3>'+o.n+'</h3>'+
    (o.img?'<img src="'+src(o.img)+'" alt="Ilustrasi '+o.n+'">':'')+
    '<p>'+o.d+'</p><button class="btn g" type="button" id="lpTutup">Lanjut jelajah</button>';
  SH.classList.add('on');
  document.getElementById('lpTutup').onclick=closeSheet;
}
function closeSheet(){SH.classList.remove('on');}
function hideHint(){HINT.style.opacity='0';}

/* ---------- Mulai ---------- */
OV.querySelectorAll('[data-p]').forEach(function(b){
  b.onclick=function(){
    P.kind=b.getAttribute('data-p'); preload(P.kind);
    P.el=document.createElement('div'); P.el.className='tk'; P.el.setAttribute('aria-label','Tokohmu');
    ST.appendChild(P.el); setFrame(0); place();
    OV.style.display='none';
    say(420,1700,'Halo! Tekan tokohmu, lalu geser ke ruangan mana saja. Bisa juga ketuk ruangannya.',6000);
  };
});
})();
