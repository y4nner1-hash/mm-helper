/* MM UNIKU Hybrid Adventure, versi foto (orang ketiga). Dimuat dari halaman /adventure/. */
(function(){
var R=document.getElementById('mmw');if(!R||R.dataset.ready)return;R.dataset.ready=1;
var IMG=R.getAttribute('data-img')||'';
var V=R.querySelector('.f-view'),BG1=R.querySelector('.f-bg.a'),BG2=R.querySelector('.f-bg.b'),MAN=R.querySelector('.f-man img'),BUB=R.querySelector('.w-bub'),PINS=R.querySelector('.f-pins'),KW=R.querySelector('.f-kw');
var OV=R.querySelector('.w-ov'),SH=R.querySelector('.w-sheet'),GOT=R.querySelector('.w-got'),MAP=R.querySelector('.f-mini'),BAR=R.querySelector('.f-bar i'),LV=R.querySelector('.f-lv'),LOC=R.querySelector('.f-loc'),AI=R.querySelector('.f-ai');
var ACT=R.querySelector('.f-act'),BGO=R.querySelector('.f-go'),BIN=R.querySelector('.f-int'),BBAG=R.querySelector('.f-bag');
var RM=matchMedia('(prefers-reduced-motion:reduce)').matches,SM=matchMedia('(max-width:760px)');
function T(n,p){try{if(window.gtag)window.gtag('event','adv_'+n,p||{});}catch(e){}}
function num(x){return x.toFixed(2).replace('.',',');}
var Q=new URLSearchParams(location.search),POS=Q.get('posisi')||R.getAttribute('data-posisi')||'';
/* FAKTA: semua isi game menginduk ke web. Game membaca elemen ber-atribut data-fakta="kunci"
   di halaman WordPress (lewat REST API, satu domain). Teks cadangan di bawah hanya dipakai
   bila halaman gagal dimuat atau atributnya hilang (salinan teks web 10 Des 2026). */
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
 buildKartu();}
function loadF(){var key='mm-fakta-v1';try{var c=JSON.parse(sessionStorage.getItem(key)||'null');if(c&&Date.now()-c.t<36e5){applyF(c.m);return;}}catch(e){}
 if(!window.fetch||!window.DOMParser||location.protocol==='file:')return;
 var ids=[];Object.keys(FK).forEach(function(k){if(ids.indexOf(FK[k][0])<0)ids.push(FK[k][0]);});
 Promise.all(ids.map(function(id){return fetch('/wp-json/wp/v2/pages/'+id+'?_fields=content',{credentials:'omit'}).then(function(r){return r.ok?r.json():null;}).catch(function(){return null;});})).then(function(js){
  var m={};js.forEach(function(j){if(!j||!j.content)return;var d=new DOMParser().parseFromString(j.content.rendered,'text/html');
   d.querySelectorAll('[data-fakta]').forEach(function(e){var k=e.getAttribute('data-fakta'),t=clean(e.textContent);if(FK[k]&&t&&!m[k])m[k]=t;});});
  try{sessionStorage.setItem(key,JSON.stringify({t:Date.now(),m:m}));}catch(e){}applyF(m);});}

/* Kartu MM: judul pendek tetap, isinya dari web. */
var KARTU=[];
function buildKartu(){KARTU=[
 {id:'akreditasi',t:f('akr-label'),d:'Prodi: '+f('akr')+'. Kampus: '+f('akr-pt').replace(/\.$/,'')+'.'},
 {id:'kurikulum',t:'Kurikulum & konsentrasi',d:f('kurikulum')},
 {id:'hybrid',t:'Kuliah hybrid akhir pekan',d:f('jadwal-jumat')+' · '+f('jadwal-pekan')},
 {id:'tugasakhir',t:'Tugas akhir fleksibel',d:f('tugas-akhir')},
 {id:'rpl',t:'Jalur RPL',d:f('rpl-masa')+'. '+f('rpl-syarat')},
 {id:'biaya',t:'Biaya kuliah',d:'RPL '+f('rpl-biaya').replace(/^UKT:\s*/,'')+', Reguler '+f('reg-biaya').replace(/^UKT:\s*/,'')+'. '+f('cicil')},
 {id:'lapangan',t:'Kuliah Lapangan',d:f('lapangan')},
 {id:'global',t:'Kiprah internasional',d:f('global')},
 {id:'dosen',t:'Tim dosen',d:f('dosen-gb')+' '+f('dosen-dr')}];}
buildKartu();
/* DOSEN MM: siapa saja dosennya diambil dari SINTA (sinta/dosen.json di repo mm-helper, disinkron
   otomatis setiap hari). Nama bergelar dan bidang keahlian diambil dari kartu Tim Dosen di web
   (halaman Program, #tim-dosen). Daftar cadangan di bawah = salinan 12 Des 2026, dipakai bila keduanya gagal.
   Keputusan Kaprodi (12 Des 2026): wajah dosen TIDAK ditampilkan. Dosen tampil sebagai siluet. */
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

var KN=9;function kart(id){return KARTU.filter(function(k){return k.id===id;})[0];}
var KIDS=['akreditasi','kurikulum','hybrid','tugasakhir','rpl','biaya','lapangan','global','dosen'];


/* Babak: rangkaian adegan foto. ai = gambar ilustrasi (bukan foto ruangan asli). */
var H={help:{id:'help',n:'Layanan & Help Desk',ic:'?'},tesis:{id:'tesis',n:'Riset & Tugas Akhir',ic:'✎'},rplinfo:{id:'rplinfo',n:'Info Jalur RPL',ic:'i'},
 lapangan:{id:'lapangan',n:'Kuliah Lapangan',ic:'➜'},strategi:{id:'strategi',n:'Tantangan CEO',ic:'♟'},pimpin:{id:'pimpin',n:'Kasus Manajer Baru',ic:'★'},aula:{id:'aula',n:'Naik ke panggung',ic:'🎓'}};
var ST={
 lobi:{n:'Lobi',bab:1,s:[{bg:'t003',t:'Gedung Sekolah Pascasarjana',k:'akreditasi',say:'Babak 1 · Lobi. Ketuk Maju untuk berjalan.'},{bg:'t014',t:'Pintu masuk SPs',k:'kurikulum',h:[H.help]},{bg:'t018',t:'Taman tengah',ch:'jalur'}]},
 reguler:{n:'Lorong Reguler',bab:2,s:[{bg:'r2',ai:1,t:'Kelas Hybrid',k:'hybrid',say:'Babak 2 · Jalur Reguler.'},{bg:'r1',ai:1,t:'Ruang Riset & Tugas Akhir',k:'tugasakhir',h:[H.tesis]},{bg:'t004',t:'Selasar taman',ch:'goal'}]},
 rpl:{n:'Lorong RPL',bab:2,s:[{bg:'r4',ai:1,t:'Layanan Pendaftaran',k:'rpl',h:[H.rplinfo],say:'Babak 2 · Jalur RPL.'},{bg:'r2',ai:1,t:'Kelas Hybrid',k:'biaya'},{bg:'t004',t:'Selasar taman',ch:'goal'}]},
 karier:{n:'Naik Karier',bab:3,s:[{bg:'t027',t:'Menuju Kuliah Lapangan',k:'lapangan',h:[H.lapangan],say:'Babak 3 · Naik Karier.'},{bg:'r7',ai:1,t:'Aula Wisuda',h:[H.aula],end:1}]},
 usaha:{n:'Membesarkan Usaha',bab:3,s:[{bg:'r5',ai:1,t:'Ruang Strategi',k:'global',h:[H.strategi],say:'Babak 3 · Membesarkan Usaha.'},{bg:'r7',ai:1,t:'Aula Wisuda',h:[H.aula],end:1}]},
 pemimpin:{n:'Memimpin Perubahan',bab:3,s:[{bg:'r6',ai:1,t:'Ruang Kepemimpinan',k:'dosen',h:[H.pimpin],say:'Babak 3 · Memimpin Perubahan.'},{bg:'r7',ai:1,t:'Aula Wisuda',h:[H.aula],end:1}]}};
var CH={jalur:{q:'Kamu sekarang di posisi mana?',o:[{to:'reguler',n:'Baru lulus / meniti karier',s:'Jalur Reguler',hot:POS==='baru'||POS==='karier'},{to:'rpl',n:'Sudah lama bekerja',s:'Jalur RPL',hot:POS==='lama'}]},
 goal:{q:'Apa yang ingin kamu capai?',o:[{to:'karier',n:'Naik karier',s:'Peran lebih strategis'},{to:'usaha',n:'Membesarkan usaha',s:'Bisnis sendiri atau keluarga'},{to:'pemimpin',n:'Memimpin perubahan',s:'Menggerakkan tim'}]}};
var ROUTE_N={reguler:'Reguler',rpl:'RPL',karier:'Naik Karier',usaha:'Membesarkan Usaha',pemimpin:'Memimpin Perubahan'};
var S;function reset(){S={st:'lobi',i:0,kata:'',path:['lobi'],busy:0,seen:{},badges:[],caseOk:false,got:[],certShown:false,dm:{},dq:null,dTepat:0,dTemu:0};}
var HAVE={};try{(JSON.parse(localStorage.getItem('mm-kartu')||'[]')||[]).forEach(function(k){if(KIDS.indexOf(k)>-1)HAVE[k]=1;});}catch(e){}
function saveHave(){try{localStorage.setItem('mm-kartu',JSON.stringify(Object.keys(HAVE)));}catch(e){}}
function haveN(){return Object.keys(HAVE).length;}
reset();
var HTML=document.documentElement;HTML.classList.add('mmw-on');

/* peta bundar */
var MN={lobi:[16,50,'Lobi'],reguler:[38,32,'Reguler'],rpl:[38,68,'RPL'],karier:[64,24,'Karier'],usaha:[64,50,'Usaha'],pemimpin:[64,76,'Pemimpin'],aula:[86,50,'Aula']};
var ML=[['lobi','reguler'],['lobi','rpl']];['reguler','rpl'].forEach(function(a){['karier','usaha','pemimpin'].forEach(function(b){ML.push([a,b]);});});['karier','usaha','pemimpin'].forEach(function(a){ML.push([a,'aula']);});
var LVL={lobi:0,reguler:1,rpl:1,karier:2,usaha:2,pemimpin:2,aula:3};
function nexts(){var n=node();if(n.ch)return CH[n.ch].o.map(function(o){return o.to;});if(ST[S.st].bab===3)return ['aula'];return [];}
function mapSVG(big){var p=S.path,cur=S.end?'aula':S.st,nx=nexts();
 return '<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="48" class="mb"/>'+ML.map(function(l){var on=p.indexOf(l[0])>-1&&(p.indexOf(l[1])===p.indexOf(l[0])+1||(l[1]==='aula'&&S.end&&p[p.length-1]===l[0])),n2=l[0]===cur&&nx.indexOf(l[1])>-1;
  return '<line class="ml'+(on?' on':n2?' nx':'')+'" x1="'+MN[l[0]][0]+'" y1="'+MN[l[0]][1]+'" x2="'+MN[l[1]][0]+'" y2="'+MN[l[1]][1]+'"/>';}).join('')+
 Object.keys(MN).map(function(k){var m=MN[k],c=k===cur?'now':p.indexOf(k)>-1?'ok':nx.indexOf(k)>-1?'nx':'';return '<circle class="mn '+c+'" cx="'+m[0]+'" cy="'+m[1]+'" r="'+(k===cur?5.5:4)+'"/>'+(big?'<text x="'+m[0]+'" y="'+(m[1]+11)+'" class="mt '+c+'">'+m[2]+'</text>':'');}).join('')+'</svg>';}
function drawMap(){MAP.innerHTML=mapSVG(false)+'<span class="nn">U</span>';}
MAP.addEventListener('click',function(){T('peta');open('<h3 class="w-h">Peta petualangan</h3><p class="w-sub">Posisi sekarang: <b>'+esc(node().t)+'</b> · Babak '+ST[S.st].bab+' dari 3</p><div class="f-bigmap">'+mapSVG(true)+'</div><div class="f-leg"><span><i class="now"></i>Posisimu</span><span><i class="ok"></i>Sudah dilalui</span><span><i class="nx"></i>Pilihan berikutnya</span></div><div class="w-row"><button class="w-btn" data-back>← Kembali</button></div>');on('[data-back]',close);});

/* adegan */
function node(){return ST[S.st].s[S.i];}
function kUpd(){var n=haveN();BAR.style.width=(n/KN*100)+'%';LV.textContent='Kartu MM '+n+'/'+KN;BBAG.querySelector('b').textContent=n;}
function setBg(el,n){el.src=IMG+n.bg+'.webp';el.alt=n.t;}
function show(snap){var n=node(),st=ST[S.st];LOC.innerHTML='<b>'+esc(n.t)+'</b>Babak '+st.bab+' · '+esc(st.n);AI.hidden=!n.ai;
 var pins=(n.h||[]).map(function(h,i){return '<button type="button" class="f-pin" data-h="'+h.id+'" style="left:'+(SM.matches?62:(70-i*8))+'%;top:'+(SM.matches?27+i*10:36+i*14)+'%"><i>'+h.ic+'</i>'+esc(h.n)+(S.seen[h.id]?' ✓':'')+'</button>';});
 if(false){var q=CH[n.ch],k=q.o.length;pins=q.o.map(function(o,i){var x=k===2?[28,72][i]:[17,50,83][i];return '<button type="button" class="f-pin door'+(o.hot?' hot':'')+'" data-to="'+o.to+'" style="left:'+x+'%;top:40%"><i>🚪</i>'+esc(o.n)+'<small>'+esc(o.s)+'</small></button>';});
  pins.unshift('<div class="f-q">'+esc(q.q)+'</div>');}
 PINS.innerHTML='';var dz=dHere();if(dz)PINS.innerHTML=dNpc(dz);
 var acts='';if(n.ch){var q2=CH[n.ch];acts='<div class="f-q">'+esc(q2.q)+'</div><div class="f-cho n'+q2.o.length+'">'+q2.o.map(function(o){return '<button type="button" class="f-c'+(o.hot?' hot':'')+'" data-to="'+o.to+'"><b>'+esc(o.n)+'</b><small>'+esc(o.s)+'</small></button>';}).join('')+'</div>';}
 else if(n.h&&n.h.length)acts=n.h.map(function(h){return '<button type="button" class="f-a" data-h="'+h.id+'"><i>'+h.ic+'</i>'+(h.id==='aula'?'':'Masuk: ')+esc(h.n)+(S.seen[h.id]?' ✓':'')+'</button>';}).join('');
 if(dz&&!n.end)acts+='<button type="button" class="f-a f-ad" data-dsn="'+dz.id+'"><i>👋</i>'+(S.dm[dKey()+'_ok']?'Dosen MM ✓':'Sapa dosen MM')+'</button>';
 ACT.innerHTML=acts;
 var last=S.i>=st.s.length-1;BGO.disabled=last;BGO.classList.toggle('off',last);
 drawMap();
 if(n.k&&S.got.indexOf(n.k)<0){KW.innerHTML='<span class="w-kartu f-kc" data-k="'+n.k+'"><b>MM</b><i>'+(KIDS.indexOf(n.k)+1)+'</i></span>';setTimeout(function(){kGet(n.k);},RM?0:700);}else KW.innerHTML='';
 if(n.say)say(n.say,3600);else if(dz&&!S.dm[dKey()+'_ok'])say('Ada dosen MM di sini. Kenali beliau!',3000);else if(n.ch)BUB.classList.add('off');else if(n.h&&n.h.length)say('Ketuk tombol emas di bawah.',2800);}
var FR=['b1','b2','b3','b4'];FR.concat(['b-diam']).forEach(function(n){var i=new Image();i.src=IMG+n+'.webp';});
var DUR=1500;function walk(cb){if(RM){cb();return;}var k=0;S.busy=1;MAN.parentNode.classList.add('walk');MAN.src=IMG+FR[0]+'.webp';var t=setInterval(function(){MAN.src=IMG+FR[++k%4]+'.webp';},DUR/10);
 setTimeout(function(){clearInterval(t);MAN.src=IMG+'b-diam.webp';MAN.parentNode.classList.remove('walk');S.busy=0;cb();},DUR);}
function trans(fn){var cur=V.querySelector('.f-bg.on'),nxt=cur===BG1?BG2:BG1;GOT.hidden=true;KW.innerHTML='';PINS.innerHTML='';ACT.innerHTML='';BUB.classList.add('off');
 fn();setBg(nxt,node());nxt.classList.add('pre');V.classList.add('moving');void cur.offsetWidth;cur.classList.add('zoom');
 walk(function(){});setTimeout(function(){nxt.classList.add('on');nxt.offsetWidth;nxt.classList.remove('pre');cur.classList.remove('on');},RM?0:DUR*.55);
 setTimeout(function(){cur.classList.remove('zoom');V.classList.remove('moving');show();},RM?0:DUR+60);}
function forward(){if(S.busy||!OV.hidden)return;var st=ST[S.st];if(S.i>=st.s.length-1){say(node().ch?'Pilih satu pintu dulu.':'Ketuk tombol emas di bawah untuk masuk.',2400);return;}T('maju',{babak:S.st,adegan:S.i+1});trans(function(){S.i++;});}
function goStage(to){T('rute',{dari:S.st,ke:to});trans(function(){S.st=to;S.i=0;S.path.push(to);});}
BGO.addEventListener('click',forward);
R.querySelector('.f-tap').addEventListener('click',forward);
BIN.addEventListener('click',function(){if(S.busy)return;var n=node(),dz=dHere();if(dz&&!S.dm[dKey()+'_ok'])return dMeet(dz.id);if(n.ch){say('Ketuk salah satu pintu pilihan.',2400);PINS.querySelectorAll('.door').forEach(function(d){d.classList.remove('flash');d.offsetWidth;d.classList.add('flash');});return;}
 var h=(n.h||[]).filter(function(h){return !S.seen[h.id];})[0]||(n.h||[])[0];if(h)act(h.id);else say('Tidak ada yang bisa dibuka di sini. Ketuk Maju.',2400);});
BBAG.addEventListener('click',function(){T('album');album();});
ACT.addEventListener('click',function(e){var b=e.target.closest('button');if(!b||S.busy)return;if(b.dataset.dsn)return dMeet(b.dataset.dsn);if(b.dataset.to)return goStage(b.dataset.to);act(b.dataset.h);});
PINS.addEventListener('click',function(e){var dd=e.target.closest('.f-dsn');if(dd&&!S.busy)return dMeet(dd.dataset.dsn);var b=e.target.closest('.f-pin');if(!b||S.busy)return;if(b.dataset.to)return goStage(b.dataset.to);act(b.dataset.h);});
function act(id){T('pintu',{ruang:id,babak:S.st});if(id==='aula'){S.end=1;drawMap();return aEnd();}if(id==='strategi')return sIntro();if(id==='pimpin')return aCase();rInfo(id);}
/* Kenali Dosen MM: satu dosen per adegan, urutan acak, yang belum dikenal didahulukan. */
function dKey(){return S.st+':'+S.i;}
function dHere(){var k=dKey();if(S.dm[k]===undefined){if(!S.dq){var a=DOSEN.slice().sort(function(){return Math.random()-.5;});S.dq=a.filter(function(d){return !KENAL[d.id];}).concat(a.filter(function(d){return KENAL[d.id];})).map(function(d){return d.id;});}
  var n=node();S.dm[k]=(n.end||!S.dq.length)?'':S.dq.shift();}return S.dm[k]?dosen(S.dm[k]):null;}
var SIL='<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="38" r="19"/><path d="M14 100c0-24 16-38 36-38s36 14 36 38z"/></svg>';
function dAva(d,cls,ok){return '<span class="'+cls+(ok?' ok':'')+'">'+SIL+'<b>'+(ok?'✓':'?')+'</b></span>';}
function dClues(d){var c=(d.peran||[]).map(function(p){return {t:p,k:'p'};});if(d.bidang&&!DKHUSUS[d.id])c.push({t:'Beliau mengampu bidang '+d.bidang+'.',k:'b'});return c;}
var DKW=['Dekan','Rektor','Guru Besar','Kepala','Direktur','Kaprodi','Asesor','Reviewer'];
function dNpc(d){var ok=S.dm[dKey()+'_ok'];return '<button type="button" class="f-dsn'+(ok?' ok':'')+'" data-dsn="'+d.id+'" aria-label="Sapa dosen MM">'+dAva(d,'av',ok)+'<span class="nm">'+(ok?esc(d.nama.split(',')[0]):'Siapa beliau?')+'</span></button>';}
function dMeet(id){var d=dosen(id);if(!d)return;var k=dKey();T('dosen',{aksi:'sapa',dosen:id});
 if(S.dm[k+'_ok'])return dCard(d,null);
 var cl=dClues(d);if(!cl.length){S.dm[k+'_ok']=1;KENAL[id]=1;try{localStorage.setItem('mm-dosen',JSON.stringify(Object.keys(KENAL)));}catch(e){}return dCard(d,true);}
 var c=cl[Math.floor(Math.random()*cl.length)],bl=(d.bidang||'').toLowerCase(),kw=DKW.filter(function(w){return c.t.indexOf(w)>-1;}),
  lain=DOSEN.filter(function(x){if(x.id===id)return false;if(c.k==='b'){var xb=(x.bidang||'').toLowerCase();return !xb||(xb.indexOf(bl)<0&&bl.indexOf(xb)<0);}
   return !kw.some(function(w){return (x.peran||[]).join(' ').indexOf(w)>-1;});}).sort(function(){return Math.random()-.5;}).slice(0,2),opt=lain.concat([d]).sort(function(){return Math.random()-.5;});
 open(head('sambut','Kenali Dosen MM','Kamu berpapasan dengan dosen MM yang misterius. Petunjuk: <b>'+esc(c.t)+'</b> Siapa beliau?')+
  '<div class="d-q">'+dAva(d,'d-big')+'<div class="d-opts">'+opt.map(function(o){return '<button type="button" class="w-opt" data-pick="'+o.id+'">'+esc(o.nama)+'</button>';}).join('')+'</div></div>');
 on('[data-pick]',function(b){var ok=b.getAttribute('data-pick')===id;S.dm[k+'_ok']=1;S.dTemu++;if(ok)S.dTepat++;var baru=!KENAL[id];KENAL[id]=1;try{localStorage.setItem('mm-dosen',JSON.stringify(Object.keys(KENAL)));}catch(e){}
  T('dosen',{aksi:'tebak',dosen:id,tepat:ok,baru:baru,kenal:kenalN()});if(kenalN()>=DOSEN.length)badge('kenal-dosen','Kenal Semua Dosen');dCard(d,ok);show.quiet=1;});}
function dCard(d,ok){var n=kenalN();
 open(head(ok===false?'pikir':'jempol','Dosen MM · kenal '+n+'/'+DOSEN.length,ok===null?'Ini dosen yang sudah kamu kenal.':ok?'Tepat! Senang berkenalan.':'Belum tepat. Kenalan dulu, ya.')+
  '<div class="d-card">'+dAva(d,'d-big',true)+'<div><b>'+esc(d.nama)+'</b>'+(d.bidang?'<span>'+esc(d.bidang)+'</span>':'')+'<small>Dosen Magister Manajemen UNIKU</small></div></div>'+
  '<div class="w-row"><button class="w-btn" data-back>← Lanjut berjalan</button><a class="w-btn line" href="/program/#tim-dosen" target="_blank" rel="noopener">Tim dosen ↗</a></div>');
 on('[data-back]',function(){close();var p=PINS.querySelector('.f-dsn');if(p)p.outerHTML=dNpc(d);var a=ACT.querySelector('.f-ad');if(a)a.innerHTML='<i>👋</i>Dosen MM ✓';});}
function say(t,ms){BUB.textContent=t;BUB.classList.remove('off');clearTimeout(say.t);say.t=setTimeout(function(){BUB.classList.add('off');},ms||3200);}

/* kartu */
function kGet(id){if(S.got.indexOf(id)>-1)return;var k=kart(id),isNew=!HAVE[id];S.got.push(id);HAVE[id]=1;saveHave();var n=haveN();T('kartu',{kartu:id,baru:isNew,jumlah:n});
 var e=KW.querySelector('.f-kc');if(e){e.classList.add('got');setTimeout(function(){KW.innerHTML='';},700);}
 kUpd();BBAG.classList.remove('pop');BBAG.offsetWidth;BBAG.classList.add('pop');
 GOT.innerHTML='<span class="cd"><b>MM</b><i>'+(KIDS.indexOf(id)+1)+'</i></span><span class="tx"><small>'+(isNew?'Masuk ransel · ':'Sudah ada di ransel · ')+n+'/'+KN+'</small><b>'+esc(k.t)+'</b>'+esc(k.d)+'</span>';
 if(SM.matches)BUB.classList.add('off');GOT.hidden=false;GOT.classList.remove('in');GOT.offsetWidth;GOT.classList.add('in');clearTimeout(kGet.t);kGet.t=setTimeout(function(){GOT.hidden=true;},5600);}
GOT.addEventListener('click',function(e){e.stopPropagation();GOT.hidden=true;});

/* lembar */
var lastFocus=null;
function open(h){lastFocus=document.activeElement;SH.innerHTML='<button class="w-x" type="button" aria-label="Tutup">×</button>'+h;OV.hidden=false;HTML.classList.add('mmw-sheet');SH.scrollTop=0;
 SH.querySelector('.w-x').addEventListener('click',close);var fc=SH.querySelector('.w-btn,.w-opt');try{(fc||SH.querySelector('.w-x')).focus({preventScroll:true});}catch(e){}}
function close(){OV.hidden=true;HTML.classList.remove('mmw-sheet');show.quiet=1;
 PINS.querySelectorAll('.f-pin[data-h]').forEach(function(p){if(S.seen[p.dataset.h]&&p.textContent.indexOf('✓')<0)p.insertAdjacentText('beforeend',' ✓');});
 var n=node();BIN.classList.toggle('pulse',!!(n.h&&n.h.length&&!n.h.every(function(h){return S.seen[h.id];}))||!!n.ch);
 try{if(lastFocus)lastFocus.focus({preventScroll:true});}catch(e){}}
OV.addEventListener('click',function(e){if(e.target===OV)close();});
R.addEventListener('keydown',function(e){if(e.key==='Escape'&&!OV.hidden)close();if(e.key==='ArrowUp'&&OV.hidden&&document.activeElement&&R.contains(document.activeElement))forward();});
function on(sel,fn){SH.querySelectorAll(sel).forEach(function(b){b.addEventListener('click',function(){fn(b);});});}
function head(pose,label,text){return '<div class="w-head"><img src="'+IMG+pose+'.webp" alt=""><div class="w-say"><small>'+label+'</small>'+text+'</div></div>';}
function badge(id,label){if(S.badges.some(function(b){return b.id===id;}))return;S.badges.push({id:id,label:label});R.querySelectorAll('.w-toast').forEach(function(x){x.remove();});var t=document.createElement('div');t.className='w-toast';t.textContent='Lencana baru: '+label;R.appendChild(t);setTimeout(function(){t.remove();},2300);T('lencana',{lencana:id});}
function helpdesk(from){T('cta',{ke:'helpdesk',dari:from});var l=document.querySelector('.mmh-launch');if(l){close();l.click();}else{location.href='/?tanya=1';}}

var INFO={
 help:function(){return {pose:'headset',img:'r4',ai:1,say:'Ada yang belum jelas? Kang Emem siap menjawab di pojok kanan bawah setiap halaman web ini.',li:['Tanya biaya, jadwal, syarat, atau jalur yang cocok','Percakapan disimpan tanpa identitas',f('layanan')],hd:1};},
 tesis:function(){return {pose:'pikir',img:'r3',ai:1,say:'Tugas akhir tidak harus tesis. Pilih bentuk yang sesuai pedoman.',li:[f('tugas-akhir')],link:['/program/#pedoman-tugas-akhir','Baca pedoman']};},
 rplinfo:function(){return {pose:'sambut',say:'Jalur RPL mengakui pengalaman kerjamu.',li:[f('rpl-masa'),f('rpl-syarat'),f('rpl-biaya'),f('cicil')],note:'Kelayakan RPL diputuskan tim asesor setelah berkas diperiksa.',link:['/penerimaan/#jalur','Info Jalur RPL']};},
 lapangan:function(){return {pose:'tunjuk',img:'t056',say:'Kuliah tidak hanya di kelas. Ini salah satu cara belajar di MM.',li:[f('lapangan')],link:['/program/#kuliah-lapangan','Tonton videonya']};}};
function rInfo(id){var s=INFO[id]();S.seen[id]=1;
 open(head(s.pose,esc(H[id].n),s.say)+'<div class="w-card">'+(s.img?'<figure><img src="'+IMG+s.img+'.webp" alt="" loading="lazy">'+(s.ai?'<figcaption>Ilustrasi ruangan</figcaption>':'<figcaption>Gedung SPs UNIKU</figcaption>')+'</figure>':'')+
 '<div class="in"><ul class="w-li">'+s.li.filter(Boolean).map(function(x){return '<li>'+esc(x)+'</li>';}).join('')+'</ul>'+(s.note?'<div class="w-note">'+s.note+'</div>':'')+'</div></div>'+
 '<div class="w-row"><button class="w-btn" data-back>← Lanjut berjalan</button>'+(s.hd?'<button class="w-btn line" data-hd>Coba tanya Kang Emem</button>':'<a class="w-btn line" href="'+s.link[0]+'" target="_blank" rel="noopener">'+s.link[1]+' ↗</a>')+(id==='rplinfo'?'<a class="w-btn gold" href="/penerimaan/#daftar" data-dft="ruang-rpl">Daftar 3 langkah →</a>':'')+'</div>');
 on('[data-back]',close);on('[data-hd]',function(){helpdesk('ruang');});dftWire();}
function dftWire(){SH.querySelectorAll('[data-dft]').forEach(function(a){a.addEventListener('click',function(){T('cta',{ke:'daftar',dari:a.getAttribute('data-dft')});});});}

/* Ruang Strategi */
var CASE_S='<b>Rasa Kuningan</b> adalah toko oleh-oleh keluarga yang berdiri 15 tahun. Tape dan kuenya dikenal enak dan pelanggan lokalnya setia. Tapi hampir semua penjualan masih di toko, belum ada di marketplace, dan kemasannya plastik polos. Wisatawan ke Kuningan terus bertambah, ongkir makin murah, sementara toko oleh-oleh baru bermunculan dan harga bahan baku naik.';
var IFE=[{k:'S1',t:'Resep tape dan kue khas, rasanya dikenal enak',w:.30,s:1,h:'Ulasan pelanggan hampir semuanya memuji rasa.'},
 {k:'S2',t:'Pelanggan lokal setia selama 15 tahun',w:.20,s:1,h:'Sebagian pembeli sudah lama menjadi pelanggan, tapi jumlahnya tidak bertambah.'},
 {k:'W1',t:'Penjualan online hampir tidak ada',w:.30,s:0,h:'Belum punya toko di marketplace. Pesanan hanya lewat telepon.'},
 {k:'W2',t:'Kemasan masih plastik polos',w:.20,s:0,h:'Kurang menarik untuk dibawa sebagai oleh-oleh.'}];
var EFE=[{k:'O1',t:'Wisatawan ke Kuningan terus bertambah',w:.30,o:1,h:'Toko ada di pusat kota dan cukup dikenal wisatawan.'},
 {k:'O2',t:'Belanja di marketplace dan ongkir makin murah',w:.25,o:1,h:'Toko belum memanfaatkannya sama sekali.'},
 {k:'T1',t:'Toko oleh-oleh baru bermunculan di jalur wisata',w:.25,o:0,h:'Belum ada langkah khusus untuk menghadapi pesaing.'},
 {k:'T2',t:'Harga bahan baku naik',w:.20,o:0,h:'Masih tertolong kontrak harga dengan pemasok lama.'}];
var STR=[{k:'A',t:'Buka toko di marketplace dan perbarui kemasan oleh-oleh',d:'Penetrasi pasar dan pengembangan produk',as:[4,3,4,4,3,4,3,2]},
 {k:'B',t:'Diskon besar-besaran di toko',d:'Taktik harga',as:[2,3,1,1,2,1,3,1]},
 {k:'C',t:'Buka cabang di tiga kota sekaligus',d:'Pengembangan pasar',as:[3,1,2,2,3,2,2,1]}];
var SR;
function sSteps(i){return '<div class="s-step">'+['Faktor internal','Faktor eksternal','Posisi','Pilih strategi'].map(function(t,k){return '<span class="'+(k<i?'ok':k===i?'on':'')+'">'+(k+1)+'. '+t+'</span>';}).join('')+'</div>';}
function sIntro(){SR={ife:{},efe:{},pick:null};
 open(head('pikir','Ruang Strategi','Selamat datang di Tantangan CEO. Kamu jadi konsultan untuk sebuah toko. Empat langkah singkat, sekitar 2 menit.')+
 '<h3 class="w-h">Kasus: toko oleh-oleh yang tertinggal</h3><p class="w-sub">'+CASE_S+'</p><div class="w-note">Kasus fiktif untuk latihan. Alatnya memakai matriks IFE, EFE, IE, dan QSPM dari model manajemen strategis Fred R. David.</div>'+
 '<div class="w-row"><button class="w-btn gold" data-go>Mulai analisis →</button><button class="w-btn line" data-back>Nanti saja</button></div>');
 on('[data-go]',function(){T('strategi',{langkah:'mulai'});sFac('ife');});on('[data-back]',close);}
function total(list,map){return list.reduce(function(a,f){return a+(map[f.k]?f.w*map[f.k]:0);},0);}
function sFac(kind){var L=kind==='ife'?IFE:EFE,M=SR[kind],isI=kind==='ife';
 function chips(f){var c=isI?(f.s?[[4,'Kekuatan utama'],[3,'Kekuatan minor']]:[[2,'Kelemahan minor'],[1,'Kelemahan utama']]):[[1,'Lemah'],[2,'Rata-rata'],[3,'Di atas rata-rata'],[4,'Sangat baik']];
  return c.map(function(x){return '<button type="button" data-f="'+f.k+'" data-v="'+x[0]+'" class="'+(M[f.k]===x[0]?'on':'')+'">'+x[1]+' ('+x[0]+')</button>';}).join('');}
 function draw(){var done=L.every(function(f){return M[f.k];}),tot=total(L,M);
  open(sSteps(isI?0:1)+'<h3 class="w-h">'+(isI?'Matriks IFE: kekuatan dan kelemahan':'Matriks EFE: peluang dan ancaman')+'</h3>'+
  '<p class="w-sub">'+(isI?'Bobot sudah diisi (jumlahnya 1,00). Tugasmu memberi rating: seberapa besar kekuatan atau kelemahan ini bagi toko?':'Bobot sudah diisi (jumlahnya 1,00). Beri rating: seberapa baik toko merespons faktor ini sekarang?')+'</p>'+
  L.map(function(f){var tg=isI?(f.s?'Kekuatan':'Kelemahan'):(f.o?'Peluang':'Ancaman'),bad=isI?!f.s:!f.o;
   return '<div class="s-f"><div class="t">'+f.t+'<span class="'+(bad?'w':'')+'">'+tg+' · bobot '+num(f.w)+'</span></div><div class="h">Data kasus: '+f.h+'</div><div class="r">'+chips(f)+'<b>Skor '+(M[f.k]?num(f.w*M[f.k]):'–')+'</b></div></div>';}).join('')+
  '<div class="s-tot"><span>Total '+(isI?'IFE':'EFE')+'</span><span class="m"><i style="width:'+(tot/4*100)+'%"></i></span><strong>'+num(tot)+' / 4,00</strong><button class="w-btn gold" data-next'+(done?'':' disabled')+'>Lanjut →</button></div>');
  on('[data-f]',function(b){M[b.getAttribute('data-f')]=+b.getAttribute('data-v');var st=SH.scrollTop;draw();SH.scrollTop=st;});
  on('[data-next]',function(){T('strategi',{langkah:kind,skor:+tot.toFixed(2)});if(isI)sFac('efe');else sIE();});}
 draw();}
function sIE(){var i=total(IFE,SR.ife),e=total(EFE,SR.efe),col=i>=3?0:i>=2?1:2,row=e>=3?0:e>=2?1:2,cell=row*3+col+1;
 var G=[1,2,4].indexOf(cell)>-1?'gr':[3,5,7].indexOf(cell)>-1?'ho':'ha';
 var TX={gr:['Tumbuh dan bangun','Strategi yang cocok: penetrasi pasar, pengembangan pasar, pengembangan produk, atau integrasi.'],
  ho:['Pertahankan dan pelihara','Strategi yang paling sering dipakai: penetrasi pasar dan pengembangan produk.'],
  ha:['Panen atau divestasi','Fokus pada efisiensi dan bagian usaha yang masih menguntungkan.']}[G];
 var RN=['I','II','III','IV','V','VI','VII','VIII','IX'],grid='<div class="lb"></div><div class="lb">IFE kuat<br>3,0–4,0</div><div class="lb">Rata-rata<br>2,0–2,99</div><div class="lb">Lemah<br>1,0–1,99</div>';
 ['EFE tinggi','EFE sedang','EFE rendah'].forEach(function(lb,r){grid+='<div class="lb">'+lb+'</div>';for(var c=0;c<3;c++){var n=r*3+c+1,g=[1,2,4].indexOf(n)>-1?'gr':[3,5,7].indexOf(n)>-1?'ho':'ha';grid+='<div class="'+(n===cell?'on':g)+'">'+RN[n-1]+'</div>';}});
 open(sSteps(2)+'<h3 class="w-h">Posisi toko di Matriks IE: sel '+RN[cell-1]+'</h3><p class="w-sub">Skor IFE '+num(i)+' dan EFE '+num(e)+' menempatkan toko di sel '+RN[cell-1]+'.</p>'+
 '<div class="s-ie">'+grid+'</div><div class="w-note" style="margin-top:12px"><b>'+TX[0]+'.</b> '+TX[1]+'</div>'+
 '<div class="w-row"><button class="w-btn line" data-b>← Ubah rating</button><button class="w-btn gold" data-next>Pilih strategi →</button></div>');
 on('[data-b]',function(){sFac('ife');});on('[data-next]',function(){T('strategi',{langkah:'ie',sel:cell});sPick(TX[0]);});}
function sPick(grp){open(sSteps(3)+head('pikir','Keputusan CEO','Tiga usulan ada di meja. Menurutmu mana yang paling menarik untuk toko ini?')+
 '<div class="w-list">'+STR.map(function(s){return '<button type="button" class="w-opt" data-s="'+s.k+'"><span>'+s.k+'. '+s.t+'<small>'+s.d+'</small></span></button>';}).join('')+'</div>');
 on('[data-s]',function(b){SR.pick=b.getAttribute('data-s');sQ();});}
function sQ(){var F=IFE.concat(EFE),tas=STR.map(function(s){return F.reduce(function(a,f,i){return a+f.w*s.as[i];},0);}),best=tas.indexOf(Math.max.apply(null,tas)),pi='ABC'.indexOf(SR.pick),ok=pi===best;
 T('strategi',{langkah:'qspm',pilih:SR.pick,tepat:ok});if(ok)badge('strategi','Ahli Strategi');S.seen.strategi=1;
 var rows=F.map(function(f,i){return '<tr><td>'+f.k+' '+f.t+'</td><td>'+num(f.w)+'</td>'+STR.map(function(s,j){return '<td class="'+(j===best?'best':'')+'"><small>'+s.as[i]+' ×</small> '+num(f.w*s.as[i])+'</td>';}).join('')+'</tr>';}).join('');
 open(sSteps(4)+'<h3 class="w-h">'+(ok?'Pilihanmu paling kuat menurut data kasus':'Data kasus mengarah ke strategi lain')+'</h3>'+
 '<p class="w-sub">QSPM memberi nilai daya tarik (AS 1–4) tiap strategi terhadap setiap faktor, lalu dikalikan bobot. Total tertinggi adalah strategi yang paling menarik secara relatif.</p>'+
 '<div class="w-scroll"><table class="s-tbl"><thead><tr><th>Faktor</th><th>Bobot</th>'+STR.map(function(s){return '<th>'+s.k+'</th>';}).join('')+'</tr></thead><tbody>'+rows+'</tbody><tfoot><tr><td>Total skor daya tarik</td><td></td>'+tas.map(function(t,j){return '<td class="'+(j===best?'best':'')+'">'+num(t)+'</td>';}).join('')+'</tr></tfoot></table></div>'+
 '<div class="w-note"><b>'+STR[best].k+'. '+STR[best].t+'</b> unggul karena memanfaatkan rasa khas dan arus wisatawan sekaligus menutup kelemahan penjualan online dan kemasan. '+(ok?'':'Pilihan '+SR.pick+' tetap masuk akal di situasi lain, tapi di kasus ini daya tariknya lebih rendah. ')+'Di MM, analisis seperti ini dikerjakan lengkap dengan data nyata: IFE, EFE, CPM, SWOT, SPACE, Grand Strategy, sampai QSPM.</div>'+
 '<div class="w-row"><button class="w-btn" data-back>← Kembali ke lorong</button><button class="w-btn line" data-again>↺ Coba lagi</button></div>');
 on('[data-back]',close);on('[data-again]',function(){sIntro();});}

var CASE={q:'Yanneri baru dipromosikan menjadi manajer di sebuah perusahaan distribusi. Kantor memasang sistem kerja digital baru, tapi timnya menolak dan produktivitas turun dalam sebulan terakhir. Sebagai manajer baru, apa langkah pertama Yanneri?',
 o:[{t:'Wajibkan semua staf memakai sistem baru, yang menolak diberi sanksi',f:'Paksaan mungkin membuat orang patuh sebentar, tapi penolakannya pindah ke bawah permukaan. Manajer baru juga kehilangan kepercayaan tim.',ok:0},
 {t:'Ajak tim bicara: dengarkan alasan penolakan, jelaskan manfaatnya, lalu mulai dengan uji coba kecil bersama perwakilan tim',f:'Tepat. Perubahan lebih mudah diterima kalau orang dilibatkan dan melihat hasilnya sendiri. Uji coba kecil juga memperlihatkan masalah teknis sebelum sistem dipakai semua orang.',ok:1},
 {t:'Tunda sistem baru dan kembali ke cara lama supaya tim nyaman',f:'Suasana mungkin membaik, tapi masalahnya hanya ditunda. Perusahaan tetap butuh cara kerja baru, dan kesempatan memimpin perubahan terlewat.',ok:0}]};
/* Ruang Kepemimpinan */
function aCase(){S.seen.pimpin=1;open(head('pikir','Ruang Kepemimpinan','Satu kasus singkat. Apa keputusanmu?')+'<p class="w-sub" style="font-size:16px;color:var(--c)">'+CASE.q+'</p><div class="w-list">'+CASE.o.map(function(o,i){return '<button type="button" class="w-opt" data-o="'+i+'"><span>'+'ABC'[i]+'. '+o.t+'</span></button>';}).join('')+'</div><div class="w-fb"></div>');
 on('[data-o]',function(b){var i=+b.getAttribute('data-o'),o=CASE.o[i];T('kasus',{jawaban:'ABC'[i],tepat:o.ok});
  SH.querySelectorAll('[data-o]').forEach(function(x){x.style.pointerEvents='none';var j=+x.getAttribute('data-o');if(CASE.o[j].ok)x.classList.add('ok');else if(j===i)x.classList.add('no');});
  if(o.ok){S.caseOk=true;badge('keputusan','Pengambil Keputusan');}
  SH.querySelector('.w-fb').innerHTML='<div class="w-note" style="font-size:15px;color:var(--c)"><b>'+(o.ok?'Keputusan bagus. ':'Pertimbangkan lagi. ')+'</b>'+o.f+(o.ok?'':' Jawaban yang paling kuat ditandai hijau.')+'</div><div class="w-row"><button class="w-btn gold" data-back>Lanjut ke Aula Wisuda →</button></div>';
  on('[data-back]',function(){close();if(S.i<ST[S.st].s.length-1)forward();});});}

/* Akhir: profil, sertifikat, bagikan */
var PROF={karier:['Profesional yang Naik Kelas','Kamu mencari bekal untuk peran yang lebih strategis.'],
 usaha:['Wirausaha Strategis','Kamu ingin usaha tumbuh dengan keputusan yang terukur.'],
 pemimpin:['Pemimpin Perubahan','Kamu ingin menggerakkan orang dan organisasi.']};
function routeTxt(){return S.path.slice(1).filter(function(k){return ROUTE_N[k];}).map(function(k){return ROUTE_N[k];}).join(' → ');}
var URL_G='https://mm.uniku.ac.id/adventure/';
function aEnd(){S.seen.aula=1;badge('magister','Calon Magister');var g=S.path[2]||'karier',p=PROF[g],jal=S.path[1],n=haveN();
 T('selesai',{rute:S.path.join('>'),kartu:n,kasus:S.caseOk,posisi:POS});
 open('<div class="w-head res"><img src="'+IMG+'toga.webp" alt=""><div class="w-res" style="flex:1"><small>Sampai di Aula Wisuda · Rute '+esc(routeTxt())+'</small><h3>'+p[0]+'</h3><p>'+p[1]+' '+(jal==='rpl'?'Jalur RPL mungkin cocok: '+esc(f('rpl-masa').replace(/^Masa studi:\s*/,''))+'. Kelayakan diputuskan tim asesor setelah berkas diperiksa.':'Jalur Reguler: '+esc(f('reg-masa').replace(/^Masa studi:\s*/,''))+', untuk lulusan S1 dari semua bidang.')+'</p><div class="w-badges">'+S.badges.map(function(b){return '<span>'+b.label+'</span>';}).join('')+'</div></div></div>'+
 '<div class="w-note k-end"><b>Kartu MM: '+n+'/'+KN+'.</b> '+(n<KN?'Kartu lain ada di rute berbeda. Main lagi dan pilih pintu lain untuk melengkapinya.':'Semua kartu lengkap. Kamu Penjelajah MM sejati!')+'</div>'+
 '<div class="w-note k-end"><b>Dosen MM: kenal '+kenalN()+'/'+DOSEN.length+'.</b> '+(S.dTemu?'Tebakan tepat '+S.dTepat+' dari '+S.dTemu+' dosen di rute ini. ':'')+(kenalN()<DOSEN.length?'Main lagi untuk bertemu dosen lainnya.':'Kamu sudah mengenal semua dosen MM!')+'</div>'+
 certBlock()+
 '<div class="w-row"><button class="w-btn line" data-again>↺ Coba rute lain</button><button class="w-btn" data-hd>Tanya Help Desk</button><a class="w-btn line" href="/penerimaan/#kontak" data-c="konsultasi">Konsultasi via WhatsApp</a></div>'+
 '<div class="w-row"><a class="w-btn gold" href="/tycoon/" data-c="tycoon">Lanjut main: MM Tycoon (±5 menit) →</a></div>');
 certWire('akhir');on('[data-hd]',function(){helpdesk('hasil');});on('[data-again]',function(){T('ulang');start(true);});
 SH.querySelectorAll('[data-c="konsultasi"]').forEach(function(a){a.addEventListener('click',function(){T('cta',{ke:'konsultasi',dari:'hasil'});});});
 SH.querySelectorAll('[data-c="tycoon"]').forEach(function(a){a.addEventListener('click',function(){T('cta',{ke:'tycoon',dari:'hasil'});});});}
function certBlock(){return '<div class="k-cert"><div class="k-img"><img alt="Sertifikat Penjelajah MM"></div><div class="k-side"><h3 class="w-h" style="margin:0">Sertifikat Penjelajah MM</h3>'+
 '<label class="k-lb">Nama di sertifikat <small>(opsional)</small><input type="text" maxlength="36" placeholder="Tulis namamu" autocomplete="name"></label><p class="k-pv">Nama hanya dipakai untuk gambar ini di perangkatmu. Nama tidak dikirim ke mana pun, kecuali kamu sendiri menekan tombol WhatsApp ke tim PMB.</p>'+
 '<div class="k-acts"><button class="w-btn" data-sh>Bagikan</button><a class="w-btn line" data-wa target="_blank" rel="noopener" href="https://wa.me/?text='+encodeURIComponent(shareTx())+'">Kirim ke WhatsApp</a><button class="w-btn line" data-dl>Simpan gambar untuk IG</button></div>'+
 '<div class="k-pmb"><b>Ingin dihubungi tim PMB?</b><span>Kirim pesan WhatsApp ke tim PMB. Nomormu akan terlihat oleh tim saat pesan terkirim.</span><a class="w-btn line" data-pmb target="_blank" rel="noopener" href="https://wa.me/6287723555665">💬 Minta dihubungi tim PMB</a></div>'+
 '<a class="w-btn gold k-daftar" href="/penerimaan/#daftar" data-c="daftar">Daftar dalam 3 langkah →</a></div></div>';}
function shareTx(){return 'Saya menjelajahi Lorong MM UNIKU lewat rute '+routeTxt()+' dan mengumpulkan '+haveN()+' dari '+KN+' Kartu MM. Coba pilih pintumu sendiri: '+URL_G;}
function certWire(from){S.certShown=true;T('sertifikat',{aksi:'lihat',dari:from});var nm='',cv=null,IMGE=SH.querySelector('.k-img img'),INP=SH.querySelector('.k-lb input');
 function draw(){cDraw(nm,true,function(c){cv=c;IMGE.src=c.toDataURL('image/jpeg',.85);});}
 draw();INP.addEventListener('input',function(){clearTimeout(draw.t);nm=INP.value.trim();draw.t=setTimeout(draw,250);});
 on('[data-dl]',function(){T('sertifikat',{aksi:'simpan'});if(cv)saveCv(cv,'sertifikat-penjelajah-mm.png');});
 on('[data-sh]',function(){if(cv)shareCv(cv,'sertifikat-penjelajah-mm.png','Sertifikat Penjelajah MM',shareTx(),'sertifikat');});
 var PMB=SH.querySelector('[data-pmb]');function pmbUp(){PMB.href='https://wa.me/6287723555665?text='+encodeURIComponent('Halo tim PMB MM UNIKU, saya '+(nm||'[nama]')+'. Saya baru menyelesaikan game Lorong MM lewat rute '+routeTxt()+'. Saya ingin dihubungi untuk informasi pendaftaran.');}pmbUp();INP.addEventListener('input',function(){nm=INP.value.trim();pmbUp();});PMB.addEventListener('click',function(){pmbUp();T('sertifikat',{aksi:'pmb'});});
 SH.querySelector('[data-wa]').addEventListener('click',function(){T('sertifikat',{aksi:'wa'});});
 SH.querySelector('[data-c="daftar"]').addEventListener('click',function(){T('cta',{ke:'daftar',dari:'sertifikat'});});}
function saveCv(cv,fn){cv.toBlob(function(b){var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=fn;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();},800);},'image/png');}
function shareCv(cv,fn,title,text,ev){cv.toBlob(function(b){var fl;try{fl=new File([b],fn,{type:'image/png'});}catch(e){}
 if(fl&&navigator.canShare&&navigator.canShare({files:[fl]})){T(ev,{aksi:'bagikan'});navigator.share({files:[fl],title:title,text:text}).catch(function(){});}
 else if(navigator.share){T(ev,{aksi:'bagikan-tautan'});navigator.share({title:title,text:text}).catch(function(){});}
 else{T(ev,{aksi:'simpan'});saveCv(cv,fn);}},'image/png');}

/* gambar */
var CIMG=null,FNT='"Plus Jakarta Sans","Poppins",system-ui,sans-serif';
function cImg(cb){if(CIMG!==null)return cb(CIMG);var i=new Image();i.crossOrigin='anonymous';i.onload=function(){CIMG=i;cb(i);};i.onerror=function(){CIMG=false;cb(false);};i.src=IMG+'toga.webp?c=1';}
function cWrap(x,t,cx,y,maxw,lh,max){var w=String(t).split(' '),line='',out=[];w.forEach(function(s){var tr=line?line+' '+s:s;if(x.measureText(tr).width>maxw&&line){out.push(line);line=s;}else line=tr;});out.push(line);if(max&&out.length>max){out=out.slice(0,max);out[max-1]+='…';}out.forEach(function(l,k){x.fillText(l,cx,y+k*lh);});return out.length;}
function rr(x,a,b,w,h,r){x.beginPath();if(x.roundRect)x.roundRect(a,b,w,h,r);else x.rect(a,b,w,h);}
function safe(c,again,cb){try{c.toDataURL();cb(c);}catch(e){again();}}
var KATA={karier:['Langkah berikutnya dalam kariermu dimulai dari sini.','Peran yang lebih strategis menunggumu.','Saatnya naik kelas, dari pelaksana ke pengambil keputusan.','Kariermu layak dirancang, bukan dibiarkan mengalir.','Ilmu yang tepat membuka pintu jabatan berikutnya.'],
usaha:['Usahamu bisa tumbuh lebih jauh dengan strategi yang tepat.','Dari usaha kecil ke bisnis yang tertata.','Keputusan bisnis yang baik lahir dari analisis yang baik.','Bawa usahamu ke tahap berikutnya.','Wirausaha tangguh terus belajar.'],
pemimpin:['Perubahan besar dimulai dari satu pemimpin yang berani.','Pemimpin yang baik membawa timnya ikut melangkah.','Gerakkan orang, bukan hanya program.','Saatnya memimpin perubahan di tempatmu.','Organisasi berubah ketika pemimpinnya bertumbuh.'],
umum:['Petualanganmu baru dimulai.','Pintu berikutnya kamu yang memilih.','Belajar lagi adalah keputusan yang berani.']};
function kata(){if(!S.kata){var g=S.path.filter(function(r){return KATA[r];}).pop()||'umum',a=KATA[g].concat(KATA.umum);S.kata=a[Math.floor(Math.random()*a.length)];}return S.kata;}
var LOGO=null;function cLogo(cb){if(LOGO!==null)return cb(LOGO);var i=new Image();i.crossOrigin='anonymous';i.onload=function(){LOGO=i;cb(i);};i.onerror=function(){LOGO=false;cb(false);};i.src=IMG+'logo-mm.png?c=1';}
function cDraw(name,withImg,cb){cLogo(function(lg){cImg(function(im){var c=document.createElement('canvas'),W=1080,H=1350;c.width=W;c.height=H;var x=c.getContext('2d');
 x.fillStyle='#FAF6EC';x.fillRect(0,0,W,H);x.strokeStyle='#C9A23F';x.lineWidth=14;x.strokeRect(40,40,W-80,H-80);x.strokeStyle='#8A6A1F';x.lineWidth=3;x.strokeRect(66,66,W-132,H-132);
 x.fillStyle='#231E15';x.fillRect(66,66,W-132,250);x.textAlign='center';if(withImg&&lg){var lh=62,lw=lg.width/lg.height*lh,pw=lw+48;x.fillStyle='#FFFFFF';rr(x,W/2-pw/2,86,pw,lh+24,16);x.fill();x.drawImage(lg,W/2-lw/2,98,lw,lh);}else{x.fillStyle='#C9A46A';x.font='700 30px '+FNT;x.fillText('MAGISTER MANAJEMEN · UNIVERSITAS KUNINGAN',W/2,140);}
 x.fillStyle='#FFFFFF';x.font='800 74px '+FNT;x.fillText('Sertifikat',W/2,240);x.fillStyle='#C9A23F';x.font='800 56px '+FNT;x.fillText('Penjelajah MM',W/2,298);
 if(withImg&&im){var ih=300,iw=im.width/im.height*ih;x.drawImage(im,W-110-iw,340,iw,ih);}
 x.textAlign='left';x.fillStyle='#6B604C';x.font='600 30px '+FNT;x.fillText('Diberikan kepada',120,390);
 x.fillStyle='#231E15';var nm=name||'Penjelajah MM',fs=60;do{x.font='800 '+fs+'px '+FNT;fs-=2;}while(x.measureText(nm).width>590&&fs>30);x.fillText(nm,120,462);
 x.fillStyle='#6B604C';x.font='500 30px '+FNT;cWrap(x,'telah menjelajahi Lorong MM UNIKU dan mengumpulkan '+haveN()+' dari '+KN+' Kartu MM.',120,550,580,42,2);
 x.fillStyle='#8A6A1F';x.font='800 30px '+FNT;cWrap(x,'Rute: '+routeTxt(),120,650,840,38,1);
 var got=KIDS.filter(function(k){return HAVE[k];});
 got.forEach(function(id,i){var k=kart(id),col=i%2,row=Math.floor(i/2),bx=120+col*430,by=690+row*82;x.fillStyle='#FFFFFF';x.strokeStyle='#E8DDC3';x.lineWidth=2;rr(x,bx,by,410,70,14);x.fill();x.stroke();
  x.fillStyle='#231E15';x.beginPath();x.arc(bx+38,by+35,22,0,7);x.fill();x.fillStyle='#C9A23F';x.font='800 22px '+FNT;x.textAlign='center';x.fillText(String(KIDS.indexOf(id)+1),bx+38,by+43);
  x.textAlign='left';x.fillStyle='#231E15';x.font='700 25px '+FNT;cWrap(x,k.t,bx+74,by+44,320,30,1);});
 var qy=got.length>4?950:880;x.fillStyle='#F4E3B5';rr(x,120,qy,840,100,18);x.fill();x.fillStyle='#C9A23F';x.fillRect(120,qy,10,100);x.textAlign='center';x.fillStyle='#231E15';x.font='italic 700 32px '+FNT;var ln=(function(){x.save();var n=0,w=String(kata()).split(' '),l='';w.forEach(function(t){var tr=l?l+' '+t:t;if(x.measureText(tr).width>760&&l){n++;l=t;}else l=tr;});x.restore();return n+1;})();cWrap(x,'“'+kata()+'”',W/2,qy+(ln>1?44:62),760,40,2);
 x.fillStyle='#231E15';x.fillRect(66,1110,W-132,174);x.textAlign='center';x.fillStyle='#F4E3B5';x.font='700 32px '+FNT;x.fillText('Pilih pintumu sendiri di',W/2,1176);
 x.fillStyle='#C9A23F';x.font='800 44px '+FNT;x.fillText('mm.uniku.ac.id/adventure',W/2,1236);
 x.fillStyle='#8A6A1F';x.font='600 22px '+FNT;x.textAlign='right';x.fillText(new Date().toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'}),W-120,1094);
 safe(c,function(){if(withImg)cDraw(name,false,cb);else cb(c);},cb);});});}
function kDraw(id){var k=kart(id),c=document.createElement('canvas'),W=1080,H=1080;c.width=W;c.height=H;var x=c.getContext('2d');
 x.fillStyle='#231E15';x.fillRect(0,0,W,H);x.fillStyle='#C9A23F';rr(x,120,110,840,740,36);x.fill();x.fillStyle='#FAF6EC';rr(x,138,128,804,704,28);x.fill();
 x.textAlign='left';x.fillStyle='#8A6A1F';x.font='800 34px '+FNT;x.fillText('TAHUKAH KAMU?  ·  KARTU MM '+(KIDS.indexOf(id)+1)+'/'+KN,190,210);
 x.fillStyle='#231E15';x.font='800 64px '+FNT;var l=cWrap(x,k.t,190,310,700,72,2);
 x.fillStyle='#4A4234';x.font='500 38px '+FNT;cWrap(x,k.d,190,330+l*72,700,54,7);
 x.textAlign='center';x.fillStyle='#F4E3B5';x.font='700 34px '+FNT;x.fillText('Magister Manajemen UNIKU',W/2,930);x.fillStyle='#C9A23F';x.font='800 40px '+FNT;x.fillText('mm.uniku.ac.id/adventure',W/2,990);return c;}
function album(){var n=haveN();
 open(head('jempol','Kartu MM '+n+'/'+KN,n===KN?'Lengkap! Semua kartu sudah kamu kumpulkan.':'Kartu terambil otomatis saat dilewati. Setiap rute punya kartu yang berbeda.')+
 '<div class="k-grid">'+KIDS.map(function(id,i){var k=kart(id),g=HAVE[id];return '<div class="k-c'+(g?' on':'')+'"><span class="no">'+(i+1)+'</span>'+(g?'<b>'+esc(k.t)+'</b><p>'+esc(k.d)+'</p><button type="button" class="sh" data-k="'+id+'">Bagikan</button>':'<b>?</b><p>Belum ditemukan. Coba rute lain.</p>')+'</div>';}).join('')+'</div>'+
 '<h3 class="w-h" style="margin:18px 0 8px;font-size:18px">Dosen MM · kenal '+kenalN()+'/'+DOSEN.length+'</h3><div class="d-grid">'+DOSEN.map(function(d){var g=KENAL[d.id];return '<div class="d-c'+(g?' on':'')+'">'+dAva(d,'av',g)+'<b>'+(g?esc(d.nama):'Belum dikenal')+'</b>'+(g&&d.bidang?'<small>'+esc(d.bidang)+'</small>':'')+'</div>';}).join('')+'</div>'+
 '<div class="w-row"><button class="w-btn" data-back>← Kembali ke lorong</button><a class="w-btn gold" href="/penerimaan/#daftar" data-dft="ransel">Daftar 3 langkah →</a></div>');
 dftWire();on('[data-back]',close);on('[data-k]',function(b){var id=b.getAttribute('data-k'),k=kart(id);T('kartu_bagikan',{kartu:id});shareCv(kDraw(id),'kartu-mm-'+id+'.png','Kartu MM: '+k.t,'Tahukah kamu? '+k.t+': '+k.d+' Jelajahi Lorong MM UNIKU: '+URL_G,'kartu_bagikan');});}

function start(again){reset();kUpd();GOT.hidden=true;S.end=0;BG1.classList.add('on');BG2.classList.remove('on');setBg(BG1,node());MAN.src=IMG+'b-diam.webp';show();BUB.classList.add('off');
 var n=haveN();
 open(head('sambut','MM UNIKU Hybrid Adventure',again?'Ayo coba rute lain! Pilih pintu yang berbeda untuk menemukan kartu baru.':'Halo! Ayo jelajahi Sekolah Pascasarjana UNIKU bersama saya.')+
 '<ul class="w-li" style="margin:4px 0 6px"><li>Ketuk <b>Maju</b> (atau ketuk layar) untuk berjalan. Ketuk tombol emas di bawah untuk masuk ruangan atau memilih pintu.</li><li>Ada 3 babak. Di akhir setiap babak, kamu memilih pintu.</li><li>Kartu MM masuk ke <b>Ransel</b>'+(n?' (sudah ada '+n+'/'+KN+')':'')+'. Setiap rute punya kartu berbeda.</li><li>Di sepanjang jalan ada <b>dosen MM</b>. Sapa dan tebak siapa beliau.</li><li>Di Aula Wisuda kamu mendapat Sertifikat Penjelajah untuk dibagikan.</li></ul>'+
 '<div class="w-row"><button class="w-btn gold" data-go>Mulai petualangan →</button></div>');
 on('[data-go]',function(){close();say(node().say,3600);});
 T('mulai',{posisi:POS,ulang:!!again,kartu:n,versi:'foto'});try{localStorage.setItem('mm-adv','1');}catch(e){}}
['sambut','tunjuk','pikir','headset','jempol','toga'].forEach(function(n){var i=new Image();i.src=IMG+n+'.webp';});
R.restart=function(p){POS=p;start();};
loadF();loadD();start();
})();
