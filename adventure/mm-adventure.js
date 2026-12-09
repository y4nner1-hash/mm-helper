(function(){
var R=document.getElementById('mmadv'); if(!R||R.dataset.ready) return; R.dataset.ready=1;
var IMG=R.getAttribute('data-img')||'', M=R.querySelector('.mma-masc'), P=R.querySelector('.mma-panel'), ST=R.querySelectorAll('.mma-steps li');
var S={goal:null,seen:{},caseOk:false,badges:[]};
function T(n,p){try{if(window.gtag)window.gtag('event','adv_'+n,p||{});}catch(e){}}
function pose(n){M.style.animation='none';M.offsetHeight;M.style.animation='';M.src=IMG+n+'.webp';M.alt='Maskot MM UNIKU ('+n+')';}
function step(i){ST.forEach(function(li,k){li.className=k<i?'done':(k===i?'on':'');});}
function show(h){P.style.animation='none';P.offsetHeight;P.style.animation='';P.innerHTML=h;var f=P.querySelector('button');if(f&&window.matchMedia('(min-width:761px)').matches)try{f.focus({preventScroll:true});}catch(e){}}
function on(sel,fn){P.querySelectorAll(sel).forEach(function(b){b.addEventListener('click',function(){fn(b);});});}
function badge(id,ic,label){if(S.badges.some(function(b){return b.id===id}))return;S.badges.push({id:id,ic:ic,label:label});var t=document.createElement('div');t.className='mma-toast';t.textContent=ic+' Lencana baru: '+label;R.appendChild(t);setTimeout(function(){t.remove();},2200);T('lencana',{lencana:id});}
function top(){R.scrollTop=0;var y=R.getBoundingClientRect().top;if(y<0||y>innerHeight*.6)R.scrollIntoView({behavior:'smooth',block:'start'});}

var GOALS=[
 {id:'karier',ic:'📈',t:'Naik karier',d:'Promosi dan peran yang lebih strategis'},
 {id:'bisnis',ic:'🏪',t:'Membesarkan usaha',d:'Bisnis sendiri atau keluarga'},
 {id:'pemimpin',ic:'🧭',t:'Menjadi pemimpin',d:'Memimpin tim dan perubahan'},
 {id:'akademik',ic:'📚',t:'Mendalami ilmu',d:'Riset, mengajar, atau konsultan'}];

function s1(){step(0);pose('sambut');show(
 '<div class="mma-say"><small>MM_helper</small>Halo! Saya pemandu perjalananmu di Magister Manajemen UNIKU. Sekitar 3 menit, 4 langkah, dan semua jawabanmu tidak disimpan.</div>'+
 '<h2 class="mma-h">Apa yang ingin kamu <em>capai</em>?</h2><p class="mma-sub">Pilih satu. Ceritanya akan menyesuaikan.</p>'+
 '<div class="mma-opts">'+GOALS.map(function(g){return '<button class="mma-opt" data-g="'+g.id+'"><span class="mma-ic">'+g.ic+'</span><span>'+g.t+'<small>'+g.d+'</small></span></button>';}).join('')+'</div>');
 on('[data-g]',function(b){S.goal=b.getAttribute('data-g');T('tujuan',{tujuan:S.goal});s2();});
 T('mulai');}

var SPOTS={
 kelas:{n:'Kelas Hybrid',s:'Kuliah sambil bekerja',img:'foto-kelas',cap:'International Workshop 2026, 15 Nov 2026',pose:'tablet',
  say:'Banyak mahasiswa kami tetap bekerja. Karena itu kelasnya hybrid dan dijadwalkan di akhir pekan.',
  li:['Kuliah hybrid, daring dan luring','Jumat 14.00–18.30 WIB, Sabtu dan Minggu 08.00–15.30 WIB','54 SKS dengan sistem pembelajaran terintegrasi','3 konsentrasi: Manajemen SDM, Pemasaran, dan Keuangan'],
  link:['/program/','Lihat kurikulum']},
 rpl:{n:'Jalur RPL',s:'Pengalaman kerja dihargai',img:'foto-rpl',cap:'FGD RPL, 2 Des 2026',pose:'tunjuk',
  say:'Pengalaman kerjamu bisa diakui sebagai bagian dari studi lewat Rekognisi Pembelajaran Lampau.',
  li:['Masa studi 12 bulan','Syarat: pengalaman kerja minimal 5 tahun dan lulus S1 minimal 2 tahun','Ijazah S1 wajib dilampirkan','Tesis tetap wajib'],
  note:'Kelayakan RPL diputuskan oleh tim asesor setelah berkas diperiksa.',link:['/penerimaan/#berkas-rpl','Lihat berkas RPL']},
 tesis:{n:'Riset & Tugas Akhir',s:'5 pilihan bentuk',img:'foto-tesis',cap:'Sidang tesis, 30 Okt 2026',pose:'jalan',
  say:'Di Jalur Reguler, tugas akhir tidak harus tesis. Ada lima bentuk yang bisa dipilih sesuai pedoman.',
  li:['Tesis','Publikasi ilmiah','Karya atau prototipe','Proyek pemberdayaan masyarakat','Prestasi lomba akademik'],
  note:'Setiap bentuk punya syarat sendiri. Untuk Jalur RPL, tesis tetap wajib.',link:['/program/#pedoman-tugas-akhir','Baca pedoman']},
 help:{n:'Help Desk',s:'Tanya kapan saja',img:null,pose:'headset',
  say:'Ada yang belum jelas? MM_helper siap menjawab di pojok kanan bawah setiap halaman web ini.',
  li:['Tanya biaya, jadwal, syarat, atau jalur yang cocok','Percakapan disimpan tanpa identitas','Layanan pendaftaran di kampus Rabu–Minggu, 08.00–16.00 WIB'],
  helpdesk:1}};
var ORDER=['kelas','rpl','tesis','help'];

function s2(){step(1);pose('tunjuk');var n=Object.keys(S.seen).length;show(
 '<div class="mma-say"><small>Jelajah</small>Klik setiap titik di peta untuk melihat isinya. Buka minimal 2 titik untuk lanjut, atau semuanya untuk lencana Penjelajah.</div>'+
 '<div class="mma-map">'+ORDER.map(function(k){var s=SPOTS[k];return '<button class="mma-spot'+(s.img?'':' hd')+(S.seen[k]?' seen':'')+'" data-s="'+k+'"'+(s.img?' style="background-image:url('+IMG+s.img+'.webp)"':'')+'>'+(s.img?'':'<i>🎧</i>')+'<span class="mma-pin">'+(S.seen[k]?'✓':'+')+'</span><b>'+s.n+'<small>'+s.s+'</small></b></button>';}).join('')+'</div>'+
 '<div class="mma-prog"><span>'+n+'/4 titik</span><span class="mma-bar"><i style="width:'+(n*25)+'%"></i></span><button class="mma-btn gold" data-next'+(n<2?' disabled':'')+'>Lanjut →</button></div>');
 on('[data-s]',function(b){spot(b.getAttribute('data-s'));});
 on('[data-next]',function(){s3();});}

function spot(k){var s=SPOTS[k];S.seen[k]=1;pose(s.pose);T('titik',{titik:k});
 if(Object.keys(S.seen).length===4)badge('penjelajah','🧭','Penjelajah');
 show('<div class="mma-say"><small>'+s.n+'</small>'+s.say+'</div><div class="mma-card">'+
 (s.img?'<figure><img src="'+IMG+s.img+'.webp" alt="'+s.cap+'" loading="lazy"><figcaption>'+s.cap+'</figcaption></figure>':'')+
 '<div class="mma-in"><ul>'+s.li.map(function(x){return '<li>'+x+'</li>';}).join('')+'</ul>'+(s.note?'<div class="mma-note">'+s.note+'</div>':'')+'</div></div>'+
 '<div class="mma-row"><button class="mma-btn" data-back>← Kembali ke peta</button>'+
 (s.helpdesk?'<button class="mma-btn line" data-hd>Coba tanya MM_helper</button>':'<a class="mma-btn line" href="'+s.link[0]+'" target="_blank" rel="noopener" data-lk>'+s.link[1]+' ↗</a>')+'</div>');
 on('[data-back]',function(){s2();top();});
 on('[data-hd]',function(){helpdesk('titik');});
 P.querySelectorAll('[data-lk]').forEach(function(a){a.addEventListener('click',function(){T('tautan',{ke:a.getAttribute('href')});});});
 top();}

function helpdesk(from){T('cta',{ke:'helpdesk',dari:from});var l=document.querySelector('.mmh-launch');if(l){l.click();}else{location.href='/?tanya=1';}}

var CASE={q:'Kedai kopi milik Bu Rina di Kuningan mulai sepi sejak kafe waralaba buka di dekatnya. Omzet turun 20% dalam tiga bulan. Sebagai manajernya, apa langkah pertamamu?',
 o:[{t:'Turunkan harga sampai lebih murah dari pesaing',f:'Perang harga menggerus margin, dan pesaing besar biasanya lebih tahan lama. Harga boleh disesuaikan, tapi bukan langkah pertama.',ok:0},
    {t:'Pelajari dulu data pelanggan: siapa yang pindah, kenapa, dan apa keunggulan kedai yang tidak dimiliki pesaing',f:'Tepat. Keputusan yang baik dimulai dari diagnosis. Setelah tahu alasannya, kedai bisa membangun keunggulan yang sulit ditiru, misalnya rasa lokal, layanan personal, atau komunitas.',ok:1},
    {t:'Pasang iklan besar-besaran di media sosial',f:'Promosi tanpa tahu masalahnya berisiko membuang anggaran. Kalau pelanggan pergi karena pengalaman di kedai, iklan tidak menyelesaikannya.',ok:0}]};

function s3(){step(2);pose('pikir');show(
 '<div class="mma-say"><small>Kasus manajemen</small>'+CASE.q+'</div>'+
 '<div class="mma-opts" style="grid-template-columns:1fr">'+CASE.o.map(function(o,i){return '<button class="mma-opt" data-o="'+i+'"><span class="mma-ic">'+'ABC'[i]+'</span><span>'+o.t+'</span></button>';}).join('')+'</div><div class="mma-fb"></div>');
 on('[data-o]',function(b){var i=+b.getAttribute('data-o'),o=CASE.o[i];T('kasus',{jawaban:'ABC'[i],tepat:o.ok});
  P.querySelectorAll('[data-o]').forEach(function(x){x.disabled=true;x.style.pointerEvents='none';var j=+x.getAttribute('data-o');if(CASE.o[j].ok)x.classList.add('ok');else if(j===i)x.classList.add('no');});
  if(o.ok){S.caseOk=true;pose('jempol');badge('strategis','♟️','Ahli Strategi');}
  P.querySelector('.mma-fb').innerHTML='<div class="mma-say" style="margin-top:14px"><small>'+(o.ok?'Keputusan bagus':'Pertimbangkan lagi')+'</small>'+o.f+(o.ok?'':' Jawaban yang paling kuat ditandai hijau.')+' <br><span style="color:var(--mut);font-size:14px">Cara berpikir seperti ini dilatih di MM lewat studi kasus dan Kuliah Lapangan.</span></div><div class="mma-row"><button class="mma-btn gold" data-next>Lihat hasil →</button></div>';
  on('[data-next]',function(){s4();});
  var n=P.querySelector('[data-next]');if(n)try{n.focus({preventScroll:true});}catch(e){} });
 top();}

var PROF={karier:['Profesional yang Naik Kelas','Kamu mencari bekal untuk peran yang lebih strategis. Konsentrasi Manajemen SDM atau Keuangan bisa jadi titik awal yang kuat.'],
 bisnis:['Wirausaha Strategis','Kamu ingin usaha tumbuh dengan keputusan yang terukur. Konsentrasi Manajemen Pemasaran atau Keuangan dekat dengan kebutuhanmu.'],
 pemimpin:['Pemimpin Perubahan','Kamu ingin menggerakkan orang dan organisasi. Konsentrasi Manajemen SDM membahas kepemimpinan dan pengelolaan tim.'],
 akademik:['Peneliti Manajemen','Kamu tertarik pada ilmu dan riset. Pilihan tugas akhir seperti tesis atau publikasi ilmiah cocok untuk arah ini.']};

function s4(){step(3);pose('toga');badge('pemimpin','🎓','Calon Magister');var p=PROF[S.goal||'karier'];T('selesai',{tujuan:S.goal,titik:Object.keys(S.seen).length,kasus:S.caseOk});
 show('<div class="mma-result"><small>Profil perjalananmu</small><h3>'+p[0]+'</h3><p>'+p[1]+'</p>'+
 '<div class="mma-badges">'+S.badges.map(function(b){return '<span class="mma-badge"><i>'+b.ic+'</i>'+b.label+'</span>';}).join('')+'</div></div>'+
 '<div class="mma-say" style="margin-top:14px"><small>Satu pertanyaan terakhir</small>Sudah bekerja minimal 5 tahun dan lulus S1 minimal 2 tahun lalu?<div class="mma-row" style="margin-top:10px"><button class="mma-btn line" data-p="rpl">Ya, sudah</button><button class="mma-btn line" data-p="reg">Belum</button></div><div class="mma-path"></div></div>'+
 '<div class="mma-row"><a class="mma-btn gold" href="/penerimaan/#daftar" data-c="daftar">Daftar dalam 3 langkah</a><button class="mma-btn" data-hd>Tanya Help Desk</button><a class="mma-btn line" href="/penerimaan/#kontak" data-c="konsultasi">Konsultasi via WhatsApp</a></div>'+
 '<div class="mma-row" style="margin-top:8px"><button class="mma-btn line" data-again style="font-size:13px;padding:9px 16px">↺ Main lagi</button></div>');
 on('[data-p]',function(b){var r=b.getAttribute('data-p');T('jalur',{jalur:r});P.querySelectorAll('[data-p]').forEach(function(x){x.style.background=x===b?'var(--c)':'';x.style.color=x===b?'#F4E3B5':'';});
  P.querySelector('.mma-path').innerHTML='<div class="mma-note" style="background:#FFF7E2;margin-top:12px">'+(r==='rpl'?'<b>Jalur RPL</b> mungkin cocok: 12 bulan, tesis tetap wajib. Ini bukan jaminan. Kelayakan diputuskan tim asesor setelah berkas diperiksa.':'<b>Jalur Reguler</b> cocok untukmu: mulai 18 bulan, untuk lulusan S1 dari semua bidang, dengan 5 pilihan bentuk tugas akhir.')+'</div>';});
 P.querySelectorAll('[data-c]').forEach(function(a){a.addEventListener('click',function(){T('cta',{ke:a.getAttribute('data-c'),dari:'hasil'});});});
 on('[data-hd]',function(){helpdesk('hasil');});
 on('[data-again]',function(){S={goal:null,seen:{},caseOk:false,badges:[]};T('ulang');s1();top();});
 top();}

['sambut','tunjuk','pikir','headset','tablet','jalan','jempol','toga'].forEach(function(n){var i=new Image();i.src=IMG+n+'.webp';});
s1();
})();
