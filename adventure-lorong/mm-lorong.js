/* Lorong MM UNIKU: game berjalan (klik/ketuk). Dimuat dari halaman /adventure/. */
(function(){
var R=document.getElementById('mmw');if(!R||R.dataset.ready)return;R.dataset.ready=1;
var IMG=R.getAttribute('data-img')||'';
var V=R.querySelector('.w-view'),WD=R.querySelector('.w-world'),MAN=R.querySelector('.w-man'),MI=MAN.querySelector('img'),BUB=R.querySelector('.w-bub'),TAP=R.querySelector('.w-tap');
var OV=R.querySelector('.w-ov'),SH=R.querySelector('.w-sheet'),TR=R.querySelector('.w-track'),PG=R.querySelector('.w-prog'),KB=R.querySelector('.w-kbtn'),GOT=R.querySelector('.w-got');
var WW=2900,WH=440,RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
function T(n,p){try{if(window.gtag)window.gtag('event','adv_'+n,p||{});}catch(e){}}
function num(x){return x.toFixed(2).replace('.',',');}
var Q=new URLSearchParams(location.search),POS=Q.get('posisi')||R.getAttribute('data-posisi')||'';
var S;function reset(){S={x:130,tx:130,acc:0,moving:false,goal:null,seen:{},badges:[],after:null,first:true,caseOk:false,kartu:{},certShown:false};}
reset();

var ROOMS=[
 {id:'kelas',x:340,n:'Kelas Hybrid',s:'Kuliah sambil bekerja'},
 {id:'studi',x:800,n:'Jalur Studi',s:'Reguler & RPL'},
 {id:'tesis',x:1260,n:'Riset & Tugas Akhir',s:'5 pilihan bentuk'},
 {id:'strategi',x:1720,n:'Ruang Strategi',s:'Tantangan CEO · opsional'},
 {id:'help',x:2180,n:'Help Desk',s:'Tanya kapan saja'},
 {id:'aula',x:2660,n:'Aula Wisuda',s:'Ujian akhir',big:1}];
var MAIN=['kelas','studi','tesis','help'];
function room(id){return ROOMS.filter(function(r){return r.id===id;})[0];}
var HOT={baru:['kelas','tesis'],karier:['kelas','studi'],lama:['studi']}[POS]||[];

/* dekorasi */
var deco='';
[110,560,1030,1490,1950,2420,2830].forEach(function(x){deco+='<span class="w-lamp" style="left:'+x+'px"></span>';});
deco+='<span class="w-win" style="left:480px"></span><span class="w-win" style="left:1860px"></span>';
deco+='<span class="w-post gold" style="left:960px">Kumpulkan 6 Kartu MM<small>Tersebar di sepanjang lorong</small></span>';
deco+='<span class="w-plant" style="left:660px"></span><span class="w-plant" style="left:1100px"></span><span class="w-plant" style="left:2000px"></span><span class="w-plant" style="left:2790px"></span>';
deco+='<span class="w-bench" style="left:1500px"></span><span class="w-bench" style="left:2380px"></span>';
R.querySelector('.w-deco').innerHTML=deco;
R.querySelector('.w-doors').innerHTML=ROOMS.map(function(r){var w=r.big?190:130;return '<button type="button" class="w-door'+(r.big?' aula lock':'')+(HOT.indexOf(r.id)>-1?' hot':'')+'" data-r="'+r.id+'" style="left:'+(r.x-w/2)+'px" aria-label="Pintu '+r.n+'"><span class="in"></span><span class="fr"></span><span class="pn"></span><span class="sg">'+r.n+'<small>'+r.s+'</small></span><span class="ck">✓</span><span class="rec">Disarankan</span></button>';}).join('');
TR.innerHTML=ROOMS.map(function(r,i){return '<button type="button" data-r="'+r.id+'" style="left:'+(r.x/WW*100)+'%" aria-label="'+r.n+'">'+(r.big?'★':i+1)+'</button>';}).join('')+'<span class="me"></span>';
var ME=TR.querySelector('.me');

/* Kartu MM: fakta singkat yang sudah dikonfirmasi. Ubah di sini bila info web berubah. */
var KARTU=[
 {id:'akreditasi',x:235,t:'Akreditasi Baik Sekali',d:'Terakreditasi LAMEMBA dengan peringkat Baik Sekali, berlaku sampai 2030.'},
 {id:'hybrid',x:570,t:'Kuliah hybrid akhir pekan',d:'Daring dan luring, Jumat sore sampai Minggu. Tetap bisa sambil bekerja.'},
 {id:'rpl',x:1030,t:'Jalur RPL 12 bulan',d:'Untuk yang sudah bekerja minimal 5 tahun dan lulus S1 minimal 2 tahun. Kelayakan dinilai tim asesor.'},
 {id:'tugasakhir',x:1490,t:'5 bentuk tugas akhir',d:'Tesis, publikasi ilmiah, karya atau prototipe, pemberdayaan masyarakat, atau prestasi lomba akademik, sesuai pedoman.'},
 {id:'lapangan',x:1950,t:'Kuliah Lapangan',d:'Belajar langsung di pemerintahan daerah dan dunia usaha, tidak hanya di kelas.'},
 {id:'sks',x:2420,t:'54 SKS, 3 konsentrasi',d:'Pilih Manajemen SDM, Manajemen Pemasaran, atau Manajemen Keuangan.'}];
var KN=KARTU.length;
R.querySelector('.w-kartus').innerHTML=KARTU.map(function(k,i){return '<span class="w-kartu" data-k="'+k.id+'" style="left:'+(k.x-27)+'px;animation-delay:-'+(i*.37)+'s"><b>MM</b><i>'+(i+1)+'</i></span>';}).join('');
function kCount(){return KARTU.filter(function(k){return S.kartu[k.id];}).length;}
function kUpd(){var n=kCount();KB.innerHTML='<span class="ic"></span>Kartu <b>'+n+'/'+KN+'</b>';KB.classList.toggle('full',n===KN);
 R.querySelectorAll('.w-kartu').forEach(function(e){e.classList.toggle('gone',!!S.kartu[e.getAttribute('data-k')]);e.classList.remove('got');});}
function kCheck(a,b){var lo=Math.min(a,b)-28,hi=Math.max(a,b)+28;KARTU.forEach(function(k,i){if(!S.kartu[k.id]&&k.x>=lo&&k.x<=hi)kGet(k,i);});}
function kGet(k,i){S.kartu[k.id]=1;var n=kCount();T('kartu',{kartu:k.id,jumlah:n});
 var e=R.querySelector('.w-kartu[data-k="'+k.id+'"]');if(e){e.classList.add('got');setTimeout(function(){e.classList.add('gone');},650);}
 KB.innerHTML='<span class="ic"></span>Kartu <b>'+n+'/'+KN+'</b>';KB.classList.remove('pop');KB.offsetWidth;KB.classList.add('pop');KB.classList.toggle('full',n===KN);
 GOT.innerHTML='<span class="cd"><b>MM</b><i>'+(i+1)+'</i></span><span class="tx"><small>Kartu MM '+n+'/'+KN+(n===KN?' · lengkap!':'')+'</small><b>'+k.t+'</b>'+k.d+'</span>';
 GOT.hidden=false;GOT.classList.remove('in');GOT.offsetWidth;GOT.classList.add('in');clearTimeout(kGet.t);kGet.t=setTimeout(function(){GOT.hidden=true;},n===KN?3000:4600);
 if(n===KN)S.certReady=true;}
GOT.addEventListener('click',function(e){e.stopPropagation();GOT.hidden=true;});
function certMaybe(){if(S.certReady&&!S.certShown&&OV.hidden){setTimeout(function(){if(OV.hidden&&!S.certShown)cert('lorong');},RM?0:500);}}
function prog(){PG.innerHTML=MAIN.concat(['strategi']).map(function(k){return '<span class="'+(S.seen[k]?'ok':'')+'">'+room(k).n+'</span>';}).join('');
 R.querySelectorAll('.w-door').forEach(function(d){var k=d.getAttribute('data-r');d.classList.toggle('seen',!!S.seen[k]);});
 TR.querySelectorAll('button').forEach(function(b){b.classList.toggle('ok',!!S.seen[b.getAttribute('data-r')]);});
 var n=MAIN.filter(function(k){return S.seen[k];}).length;R.querySelector('.w-door.aula').classList.toggle('lock',n<2);}

/* kamera dan gerak */
var sc=1,cam=0;
function layout(){sc=V.clientHeight/WH;render(true);}
function render(snap){var vw=V.clientWidth/sc,want=Math.max(0,Math.min(WW-vw,S.x-vw*.42));cam=snap?want:cam+(want-cam)*.12;
 WD.style.transform='translate3d('+(-cam*sc)+'px,0,0) scale('+sc+')';MAN.style.left=S.x+'px';ME.style.left=(S.x/WW*100)+'%';
 R.querySelector('.w-edge.l').classList.toggle('hide',cam<5);R.querySelector('.w-edge.r').classList.toggle('hide',cam>WW-vw-5);}
var FR=['w1','w2','w3','w4'],last=0,raf=0;
function frame(n){var s=IMG+n+'.webp';if(MI.getAttribute('src')!==s)MI.setAttribute('src',s);}
function tick(t){var dt=Math.min(.05,(t-(last||t))/1000);last=t;var d=S.tx-S.x;
 if(Math.abs(d)>1){var step=Math.sign(d)*Math.min(Math.abs(d),(RM?1e4:290)*dt);kCheck(S.x,S.x+step);S.x+=step;S.acc+=Math.abs(step);MAN.classList.toggle('left',d<0);frame(FR[Math.floor(S.acc/36)%4]);S.moving=true;}
 else if(S.moving){S.x=S.tx;S.moving=false;frame('diam');var a=S.after;S.after=null;if(a)a();else certMaybe();}
 render(false);
 if(S.moving||Math.abs(cam-camWant())>.5)raf=requestAnimationFrame(tick);else{raf=0;last=0;}}
function camWant(){var vw=V.clientWidth/sc;return Math.max(0,Math.min(WW-vw,S.x-vw*.42));}
function go(x,after){S.tx=Math.max(70,Math.min(WW-70,x));S.after=after||null;if(S.first){S.first=false;BUB.classList.add('off');}if(!raf){last=0;raf=requestAnimationFrame(tick);}}
function say(t,ms){BUB.textContent=t;BUB.classList.remove('off');clearTimeout(say.t);say.t=setTimeout(function(){BUB.classList.add('off');},ms||3200);}
function walkTo(id){var r=room(id);T('pintu',{ruang:id});go(r.x,function(){openDoor(id);});}
V.addEventListener('click',function(e){if(!OV.hidden)return;var d=e.target.closest('.w-door');if(d){walkTo(d.getAttribute('data-r'));return;}
 var b=V.getBoundingClientRect(),wx=(e.clientX-b.left)/sc+cam,wy=(e.clientY-b.top)/sc;
 TAP.style.left=wx+'px';TAP.style.top=Math.max(330,Math.min(425,wy))+'px';TAP.classList.remove('go');TAP.offsetWidth;TAP.classList.add('go');go(wx);});
TR.addEventListener('click',function(e){var b=e.target.closest('button');if(b)walkTo(b.getAttribute('data-r'));});
R.querySelector('.w-menu').addEventListener('click',menu);
KB.addEventListener('click',function(){T('album');album();});
addEventListener('resize',layout);

/* lembar */
var lastFocus=null;
function open(h){lastFocus=document.activeElement;SH.innerHTML='<button class="w-x" type="button" aria-label="Tutup">×</button>'+h;OV.hidden=false;SH.scrollTop=0;
 SH.querySelector('.w-x').addEventListener('click',close);var f=SH.querySelector('.w-btn,.w-opt');try{(f||SH.querySelector('.w-x')).focus({preventScroll:true});}catch(e){}}
function close(){OV.hidden=true;R.querySelectorAll('.w-door.open').forEach(function(d){d.classList.remove('open');});prog();
 var n=MAIN.filter(function(k){return S.seen[k];}).length;
 if(S.certReady&&!S.certShown){}
 else if(n>=2&&!S.toldAula){S.toldAula=1;say('Pintu Aula Wisuda di ujung lorong sudah terbuka. Lanjut ke sana kapan saja.',4200);}
 else if(n<2){say('Kunjungi '+(2-n)+' ruangan lagi untuk membuka Aula Wisuda.',3000);}
 try{if(lastFocus)lastFocus.focus({preventScroll:true});}catch(e){}
 certMaybe();}
OV.addEventListener('click',function(e){if(e.target===OV)close();});
R.addEventListener('keydown',function(e){if(e.key==='Escape'&&!OV.hidden)close();});
function on(sel,fn){SH.querySelectorAll(sel).forEach(function(b){b.addEventListener('click',function(){fn(b);});});}
function head(pose,label,text){return '<div class="w-head"><img src="'+IMG+pose+'.webp" alt=""><div class="w-say"><small>'+label+'</small>'+text+'</div></div>';}
function badge(id,label){if(S.badges.some(function(b){return b.id===id;}))return;S.badges.push({id:id,label:label});R.querySelectorAll('.w-toast').forEach(function(x){x.remove();});var t=document.createElement('div');t.className='w-toast';t.textContent='Lencana baru: '+label;R.appendChild(t);setTimeout(function(){t.remove();},2300);T('lencana',{lencana:id});}
function helpdesk(from){T('cta',{ke:'helpdesk',dari:from});var l=document.querySelector('.mmh-launch');if(l){close();l.click();}else{location.href='/?tanya=1';}}

function openDoor(id){var d=R.querySelector('.w-door[data-r="'+id+'"]');
 if(id==='aula'&&MAIN.filter(function(k){return S.seen[k];}).length<2){say('Aula masih terkunci. Kunjungi minimal 2 ruangan dulu.',3000);certMaybe();return;}
 d.classList.add('open');setTimeout(function(){({kelas:rInfo,studi:rStudi,tesis:rInfo,help:rInfo,strategi:sIntro,aula:aCase})[id](id);},RM?0:420);}

var INFO={
 kelas:{pose:'tablet',img:'foto-kelas',cap:'International Workshop, 15 Nov 2026',say:'Banyak mahasiswa kami tetap bekerja. Karena itu kelasnya hybrid dan dijadwalkan di akhir pekan.',
  li:['Kuliah hybrid, daring dan luring','Jumat 14.00–18.30 WIB, Sabtu dan Minggu 08.00–15.30 WIB','54 SKS dengan sistem pembelajaran terintegrasi','3 konsentrasi: Manajemen SDM, Pemasaran, dan Keuangan'],link:['/program/','Lihat kurikulum']},
 tesis:{pose:'pikir',img:'foto-tesis',cap:'Sidang tesis, 30 Okt 2026',say:'Tugas akhir tidak harus tesis. Ada lima bentuk yang bisa dipilih sesuai pedoman.',
  li:['Tesis','Publikasi ilmiah','Karya atau prototipe','Proyek pemberdayaan masyarakat','Prestasi lomba akademik'],note:'Setiap bentuk punya syarat sendiri sesuai pedoman. Di Jalur RPL pun tugas akhir tetap wajib.',link:['/program/#pedoman-tugas-akhir','Baca pedoman']},
 help:{pose:'headset',say:'Ada yang belum jelas? MM_helper siap menjawab di pojok kanan bawah setiap halaman web ini.',
  li:['Tanya biaya, jadwal, syarat, atau jalur yang cocok','Percakapan disimpan tanpa identitas','Layanan pendaftaran di kampus Rabu–Minggu, 08.00–16.00 WIB'],hd:1}};
function rInfo(id){var s=INFO[id],r=room(id);S.seen[id]=1;
 open(head(s.pose,r.n,s.say)+'<div class="w-card">'+(s.img?'<figure><img src="'+IMG+s.img+'.webp" alt="'+s.cap+'" loading="lazy"><figcaption>'+s.cap+'</figcaption></figure>':'')+
 '<div class="in"><ul class="w-li">'+s.li.map(function(x){return '<li>'+x+'</li>';}).join('')+'</ul>'+(s.note?'<div class="w-note">'+s.note+'</div>':'')+'</div></div>'+
 '<div class="w-row"><button class="w-btn" data-back>← Kembali ke lorong</button>'+(s.hd?'<button class="w-btn line" data-hd>Coba tanya MM_helper</button>':'<a class="w-btn line" href="'+s.link[0]+'" target="_blank" rel="noopener">'+s.link[1]+' ↗</a>')+'</div>');
 on('[data-back]',close);on('[data-hd]',function(){helpdesk('ruang');});
 if(MAIN.every(function(k){return S.seen[k];}))badge('penjelajah','Penjelajah');}
function rStudi(){S.seen.studi=1;var reg=(POS==='baru'||POS==='karier'),rpl=POS==='lama';
 open(head('sambut','Jalur Studi','Ada dua jalur. Pilih yang paling sesuai dengan posisimu sekarang.')+
 '<div class="w-two"><div class="w-card'+(reg?' hot':'')+'"><figure><img src="'+IMG+'foto-kelas.webp" alt="" loading="lazy"></figure><div class="in">'+(reg?'<span class="w-tag">Cocok untukmu</span>':'')+'<h4>Jalur Reguler</h4><ul class="w-li"><li>Masa studi mulai 18 bulan</li><li>Untuk lulusan S1 dari semua bidang</li><li>5 pilihan bentuk tugas akhir</li><li>Kuliah hybrid di akhir pekan</li></ul></div></div>'+
 '<div class="w-card'+(rpl?' hot':'')+'"><figure><img src="'+IMG+'foto-rpl.webp" alt="" loading="lazy"><figcaption>FGD RPL, 2 Des 2026</figcaption></figure><div class="in">'+(rpl?'<span class="w-tag">Mungkin cocok</span>':'')+'<h4>Jalur RPL</h4><ul class="w-li"><li>Masa studi 12 bulan</li><li>Pengalaman kerja minimal 5 tahun dan lulus S1 minimal 2 tahun</li><li>Ijazah S1 wajib</li><li>Tugas akhir tetap wajib</li></ul><div class="w-note">Kelayakan RPL diputuskan tim asesor setelah berkas diperiksa.</div></div></div></div>'+
 '<div class="w-row"><button class="w-btn" data-back>← Kembali ke lorong</button><a class="w-btn line" href="/penerimaan/" target="_blank" rel="noopener">Info penerimaan ↗</a></div>');
 on('[data-back]',close);}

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

/* Aula */
var CASE={q:'Yanneri baru dipromosikan menjadi manajer di sebuah perusahaan distribusi. Kantor memasang sistem kerja digital baru, tapi timnya menolak dan produktivitas turun dalam sebulan terakhir. Sebagai manajer baru, apa langkah pertama Yanneri?',
 o:[{t:'Wajibkan semua staf memakai sistem baru, yang menolak diberi sanksi',f:'Paksaan mungkin membuat orang patuh sebentar, tapi penolakannya pindah ke bawah permukaan. Manajer baru juga kehilangan kepercayaan tim.',ok:0},
 {t:'Ajak tim bicara: dengarkan alasan penolakan, jelaskan manfaatnya, lalu mulai dengan uji coba kecil bersama perwakilan tim',f:'Tepat. Perubahan lebih mudah diterima kalau orang dilibatkan dan melihat hasilnya sendiri. Uji coba kecil juga memperlihatkan masalah teknis sebelum sistem dipakai semua orang.',ok:1},
 {t:'Tunda sistem baru dan kembali ke cara lama supaya tim nyaman',f:'Suasana mungkin membaik, tapi masalahnya hanya ditunda. Perusahaan tetap butuh cara kerja baru, dan kesempatan memimpin perubahan terlewat.',ok:0}]};
function aCase(){open(head('pikir','Ujian akhir','Satu kasus kepemimpinan singkat sebelum wisuda.')+'<p class="w-sub" style="font-size:16px;color:var(--c)">'+CASE.q+'</p><div class="w-list">'+CASE.o.map(function(o,i){return '<button type="button" class="w-opt" data-o="'+i+'"><span>'+'ABC'[i]+'. '+o.t+'</span></button>';}).join('')+'</div><div class="w-fb"></div>');
 on('[data-o]',function(b){var i=+b.getAttribute('data-o'),o=CASE.o[i];T('kasus',{jawaban:'ABC'[i],tepat:o.ok});
  SH.querySelectorAll('[data-o]').forEach(function(x){x.style.pointerEvents='none';var j=+x.getAttribute('data-o');if(CASE.o[j].ok)x.classList.add('ok');else if(j===i)x.classList.add('no');});
  if(o.ok){S.caseOk=true;badge('keputusan','Pengambil Keputusan');}
  SH.querySelector('.w-fb').innerHTML='<div class="w-note" style="font-size:15px;color:var(--c)"><b>'+(o.ok?'Keputusan bagus. ':'Pertimbangkan lagi. ')+'</b>'+o.f+(o.ok?'':' Jawaban yang paling kuat ditandai hijau.')+'</div><div class="w-row"><button class="w-btn gold" data-next>Masuk aula →</button></div>';
  on('[data-next]',aEnd);});}
var GOALS=[{id:'karier',t:'Naik karier',d:'Peran yang lebih strategis'},{id:'bisnis',t:'Membesarkan usaha',d:'Bisnis sendiri atau keluarga'},{id:'pemimpin',t:'Menjadi pemimpin',d:'Memimpin tim dan perubahan'},{id:'akademik',t:'Mendalami ilmu',d:'Riset, mengajar, atau konsultan'}];
var PROF={karier:['Profesional yang Naik Kelas','Kamu mencari bekal untuk peran yang lebih strategis. Konsentrasi Manajemen SDM atau Keuangan bisa jadi titik awal yang kuat.'],
 bisnis:['Wirausaha Strategis','Kamu ingin usaha tumbuh dengan keputusan yang terukur. Konsentrasi Manajemen Pemasaran atau Keuangan dekat dengan kebutuhanmu.'],
 pemimpin:['Pemimpin Perubahan','Kamu ingin menggerakkan orang dan organisasi. Konsentrasi Manajemen SDM membahas kepemimpinan dan pengelolaan tim.'],
 akademik:['Peneliti Manajemen','Kamu tertarik pada ilmu dan riset. Pilihan tugas akhir seperti tesis atau publikasi ilmiah cocok untuk arah ini.']};
function aEnd(){badge('magister','Calon Magister');var p=PROF[S.goal||'karier'];T('selesai',{tujuan:S.goal,ruang:Object.keys(S.seen).length,kasus:S.caseOk,posisi:POS});
 open('<div class="w-head res"><img src="'+IMG+'toga.webp" alt=""><div class="w-res" style="flex:1"><small>Profil perjalananmu</small><h3>'+p[0]+'</h3><p>'+p[1]+'</p><div class="w-badges">'+S.badges.map(function(b){return '<span>'+b.label+'</span>';}).join('')+'</div></div></div>'+
 kEnd()+'<div class="w-say" style="margin-top:6px"><small>Cek jalur</small>Sudah bekerja minimal 5 tahun dan lulus S1 minimal 2 tahun lalu?<div class="w-row" style="margin-top:8px"><button class="w-btn line" data-p="rpl">Ya, sudah</button><button class="w-btn line" data-p="reg">Belum</button></div><div class="w-path"></div></div>'+
 '<div class="w-row"><a class="w-btn gold" href="/penerimaan/#daftar" data-c="daftar">Daftar dalam 3 langkah</a><button class="w-btn" data-hd>Tanya Help Desk</button><a class="w-btn line" href="/penerimaan/#kontak" data-c="konsultasi">Konsultasi via WhatsApp</a></div>'+
 '<div class="w-row"><button class="w-btn line" data-again>↺ Main lagi</button></div>');
 function path(r){T('jalur',{jalur:r});SH.querySelectorAll('[data-p]').forEach(function(x){var m=x.getAttribute('data-p')===r;x.style.background=m?'var(--c)':'';x.style.color=m?'#F4E3B5':'';});
  SH.querySelector('.w-path').innerHTML='<div class="w-note" style="background:#FFF7E2">'+(r==='rpl'?'<b>Jalur RPL</b> mungkin cocok: 12 bulan, tugas akhir tetap wajib. Ini bukan jaminan. Kelayakan diputuskan tim asesor setelah berkas diperiksa.':'<b>Jalur Reguler</b> cocok untukmu: mulai 18 bulan, untuk lulusan S1 dari semua bidang, dengan 5 pilihan bentuk tugas akhir.')+'</div>';}
 on('[data-p]',function(b){path(b.getAttribute('data-p'));});if(POS==='lama')path('rpl');else if(POS)path('reg');
 SH.querySelectorAll('[data-c]').forEach(function(a){a.addEventListener('click',function(){T('cta',{ke:a.getAttribute('data-c'),dari:'hasil'});});});
 on('[data-hd]',function(){helpdesk('hasil');});on('[data-again]',function(){T('ulang');start();});
 on('[data-cert]',function(){cert('hasil');});on('[data-back]',close);}

/* Album dan Sertifikat Penjelajah */
function kEnd(){var n=kCount();
 return n===KN?'<div class="w-note k-end"><b>6/6 Kartu MM terkumpul.</b> Sertifikat Penjelajah MM sudah siap dibagikan.<div class="w-row" style="margin-top:8px"><button class="w-btn gold" data-cert>Lihat sertifikat</button></div></div>'
 :'<div class="w-note k-end"><b>Kartu MM: '+n+'/'+KN+'.</b> Masih ada '+(KN-n)+' kartu di lorong. Kumpulkan semuanya untuk mendapat Sertifikat Penjelajah MM.<div class="w-row" style="margin-top:8px"><button class="w-btn line" data-back>← Cari kartu di lorong</button></div></div>';}
function album(){var n=kCount();
 open(head('jempol','Kartu MM '+n+'/'+KN,n===KN?'Lengkap! Sertifikat Penjelajah MM sudah siap.':'Kartu tersebar di sepanjang lorong. Jalan saja, kartu terambil otomatis saat dilewati.')+
 '<div class="k-grid">'+KARTU.map(function(k,i){var g=S.kartu[k.id];return '<div class="k-c'+(g?' on':'')+'"><span class="no">'+(i+1)+'</span>'+(g?'<b>'+k.t+'</b><p>'+k.d+'</p>':'<b>?</b><p>Belum ditemukan</p>')+'</div>';}).join('')+'</div>'+
 '<div class="w-row">'+(n===KN?'<button class="w-btn gold" data-cert>Lihat sertifikat</button>':'')+'<button class="w-btn'+(n===KN?' line':'')+'" data-back>← Kembali ke lorong</button></div>');
 on('[data-back]',close);on('[data-cert]',function(){cert('album');});}
var CIMG=null;
function cImg(cb){if(CIMG!==null)return cb(CIMG);var i=new Image();i.crossOrigin='anonymous';i.onload=function(){CIMG=i;cb(i);};i.onerror=function(){CIMG=false;cb(false);};i.src=IMG+'toga.webp?c=1';}
function cWrap(x,t,cx,y,maxw,lh){var w=t.split(' '),line='',out=[];w.forEach(function(s){var tr=line?line+' '+s:s;if(x.measureText(tr).width>maxw&&line){out.push(line);line=s;}else line=tr;});out.push(line);out.forEach(function(l,k){x.fillText(l,cx,y+k*lh);});return out.length;}
function cDraw(name,withImg,cb){cImg(function(im){var c=document.createElement('canvas'),W=1080,H=1350;c.width=W;c.height=H;var x=c.getContext('2d'),F='"Plus Jakarta Sans","Poppins",system-ui,sans-serif';
 x.fillStyle='#FAF6EC';x.fillRect(0,0,W,H);
 x.strokeStyle='#C9A23F';x.lineWidth=14;x.strokeRect(40,40,W-80,H-80);x.strokeStyle='#8A6A1F';x.lineWidth=3;x.strokeRect(66,66,W-132,H-132);
 x.fillStyle='#231E15';x.fillRect(66,66,W-132,250);
 x.textAlign='center';x.fillStyle='#C9A46A';x.font='700 30px '+F;x.fillText('MAGISTER MANAJEMEN · UNIVERSITAS KUNINGAN',W/2,140);
 x.fillStyle='#FFFFFF';x.font='800 74px '+F;x.fillText('Sertifikat',W/2,224);x.fillStyle='#C9A23F';x.font='800 56px '+F;x.fillText('Penjelajah MM',W/2,288);
 if(withImg&&im){var ih=330,iw=im.width/im.height*ih;x.drawImage(im,W-120-iw,330,iw,ih);}
 x.textAlign='left';x.fillStyle='#6B604C';x.font='600 32px '+F;x.fillText('Diberikan kepada',120,400);
 x.fillStyle='#231E15';x.font='800 '+(name&&name.length>18?52:62)+'px '+F;var nm=name||'Penjelajah Lorong MM';cWrap(x,nm,120,470,560,64);
 x.fillStyle='#6B604C';x.font='500 30px '+F;cWrap(x,'telah menjelajahi Lorong MM UNIKU dan mengumpulkan 6 Kartu MM:',120,560,560,42);
 KARTU.forEach(function(k,i){var col=i%2,row=Math.floor(i/2),bx=120+col*430,by=680+row*122;
  x.fillStyle='#FFFFFF';x.strokeStyle='#E8DDC3';x.lineWidth=2;x.beginPath();x.roundRect?x.roundRect(bx,by,410,104,18):x.rect(bx,by,410,104);x.fill();x.stroke();
  x.fillStyle='#231E15';x.beginPath();x.arc(bx+52,by+52,30,0,7);x.fill();x.fillStyle='#C9A23F';x.font='800 30px '+F;x.textAlign='center';x.fillText('✓',bx+52,by+63);
  x.textAlign='left';x.fillStyle='#231E15';x.font='800 28px '+F;cWrap(x,k.t,bx+100,by+(x.measureText(k.t).width>290?42:62),290,34);});
 x.fillStyle='#231E15';x.fillRect(66,1110,W-132,174);
 x.textAlign='center';x.fillStyle='#F4E3B5';x.font='700 34px '+F;x.fillText('Coba juga jelajahi lorongnya:',W/2,1180);
 x.fillStyle='#C9A23F';x.font='800 44px '+F;x.fillText('mm.uniku.ac.id/adventure',W/2,1240);
 x.fillStyle='#8A6A1F';x.font='600 24px '+F;x.textAlign='right';x.fillText(new Date().toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'}),W-120,1080);
 x.textAlign='left';x.fillText('Permainan pengenalan program',120,1080);
 try{c.toDataURL();cb(c);}catch(e){if(withImg)cDraw(name,false,cb);else cb(c);}});}
var SHARE_TX='Saya baru menyelesaikan Lorong MM UNIKU dan mengumpulkan 6 Kartu MM. Coba jelajahi juga: https://mm.uniku.ac.id/adventure/';
function cert(from){S.certShown=true;badge('kolektor','Kolektor Kartu MM');T('sertifikat',{aksi:'lihat',dari:from});var nm='',cv=null;
 open(head('toga','Sertifikat Penjelajah MM','Selamat! Semua Kartu MM sudah kamu kumpulkan. Simpan atau bagikan sertifikatnya.')+
 '<div class="k-cert"><div class="k-img"><img alt="Sertifikat Penjelajah MM"></div><div class="k-side">'+
 '<label class="k-lb">Nama di sertifikat <small>(opsional)</small><input type="text" maxlength="36" placeholder="Tulis namamu" autocomplete="name"></label><p class="k-pv">Nama hanya dipakai untuk gambar ini di perangkatmu. Tidak dikirim atau disimpan di mana pun.</p>'+
 '<div class="k-acts"><button class="w-btn" data-sh>Bagikan</button><a class="w-btn line" data-wa target="_blank" rel="noopener" href="https://wa.me/?text='+encodeURIComponent(SHARE_TX)+'">Kirim ke WhatsApp</a><button class="w-btn line" data-dl>Simpan gambar untuk IG</button></div>'+
 '<a class="w-btn gold k-daftar" href="/penerimaan/#daftar" data-c="daftar">Daftar dalam 3 langkah →</a></div></div>'+
 '<div class="w-row"><button class="w-btn line" data-back>← Kembali ke lorong</button>'+(S.seen.aula?'':'<span class="k-hint">Aula Wisuda di ujung lorong punya ujian akhir singkat.</span>')+'</div>');
 var IMGE=SH.querySelector('.k-img img'),INP=SH.querySelector('.k-lb input');
 function draw(){cDraw(nm,true,function(c){cv=c;IMGE.src=c.toDataURL('image/jpeg',.85);});}
 draw();INP.addEventListener('input',function(){clearTimeout(draw.t);nm=INP.value.trim();draw.t=setTimeout(draw,250);});
 function blob(cb){if(!cv)return;cv.toBlob(function(b){cb(b);},'image/png');}
 function dl(){blob(function(b){var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='sertifikat-penjelajah-mm.png';document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();},800);});}
 on('[data-dl]',function(){T('sertifikat',{aksi:'simpan'});dl();});
 on('[data-sh]',function(){blob(function(b){var f;try{f=new File([b],'sertifikat-penjelajah-mm.png',{type:'image/png'});}catch(e){}
  if(f&&navigator.canShare&&navigator.canShare({files:[f]})){T('sertifikat',{aksi:'bagikan'});navigator.share({files:[f],title:'Sertifikat Penjelajah MM',text:SHARE_TX}).catch(function(){});}
  else if(navigator.share){T('sertifikat',{aksi:'bagikan-tautan'});navigator.share({title:'Lorong MM UNIKU',text:SHARE_TX}).catch(function(){});}
  else{T('sertifikat',{aksi:'simpan'});dl();}});});
 SH.querySelector('[data-wa]').addEventListener('click',function(){T('sertifikat',{aksi:'wa'});});
 SH.querySelector('[data-c]').addEventListener('click',function(){T('cta',{ke:'daftar',dari:'sertifikat'});});
 on('[data-back]',close);}

function menu(){open(head('tunjuk','Daftar ruangan','Pilih ruangan. Maskot akan berjalan ke sana.')+'<div class="w-list">'+ROOMS.map(function(r){return '<button type="button" class="w-opt" data-go="'+r.id+'"><span>'+r.n+'<small>'+r.s+'</small></span><em>'+(S.seen[r.id]?'Sudah dikunjungi':HOT.indexOf(r.id)>-1?'Disarankan':'')+'</em></button>';}).join('')+'</div>');
 on('[data-go]',function(b){OV.hidden=true;walkTo(b.getAttribute('data-go'));});}

var INTRO={baru:'Baru lulus S1? Mampir dulu ke Kelas Hybrid dan Riset & Tugas Akhir. Pintunya saya tandai.',karier:'Sedang meniti karier? Mampir ke Kelas Hybrid dan Jalur Studi. Pintunya saya tandai.',lama:'Sudah lama bekerja? Mampir ke Jalur Studi untuk melihat jalur RPL. Pintunya saya tandai.'};
function start(){reset();prog();kUpd();GOT.hidden=true;MAN.classList.remove('left');frame('diam');layout();BUB.textContent='Ketuk lantai atau pintu untuk berjalan';BUB.classList.remove('off');
 open(head('sambut','Lorong MM UNIKU','Halo! Ini lorong gedung Magister Manajemen. Ketuk lantai atau pintu, dan saya akan berjalan ke sana. Ambil 6 Kartu MM di sepanjang lorong untuk mendapat Sertifikat Penjelajah. Sekitar 3 menit.'+(INTRO[POS]?' '+INTRO[POS]:''))+
 '<h3 class="w-h">Apa yang ingin kamu capai?</h3><p class="w-sub">Pilih satu. Hasil di akhir akan menyesuaikan.</p><div class="w-opts">'+GOALS.map(function(g){return '<button type="button" class="w-opt" data-g="'+g.id+'">'+g.t+'<small>'+g.d+'</small></button>';}).join('')+'</div>');
 on('[data-g]',function(b){S.goal=b.getAttribute('data-g');T('tujuan',{tujuan:S.goal,posisi:POS});OV.hidden=true;try{V.focus&&V.focus({preventScroll:true});}catch(e){}});
 T('mulai',{posisi:POS});try{localStorage.setItem('mm-adv','1');}catch(e){}}
FR.concat(['diam','sambut','tunjuk','pikir','headset','tablet','toga']).forEach(function(n){var i=new Image();i.src=IMG+n+'.webp';});
R.restart=function(p){POS=p;HOT={baru:['kelas','tesis'],karier:['kelas','studi'],lama:['studi']}[POS]||[];R.querySelectorAll('.w-door').forEach(function(d){d.classList.toggle('hot',HOT.indexOf(d.getAttribute('data-r'))>-1);});start();};
start();
})();
