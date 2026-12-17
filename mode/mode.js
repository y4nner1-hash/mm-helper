/* Pemilih mode untuk halaman game MM UNIKU (/adventure/ dan /tycoon/).
   Isi tiap mode ada di <template id="mmT-nama" data-js="..."> dan baru dimuat setelah dipilih.
   ?mode=nama langsung membuka mode tersebut. */
(function(){
var D=document.getElementById('mmd'); if(!D||D.getAttribute('data-ready')) return; D.setAttribute('data-ready','1');
var m=(location.search.match(/[?&]mode=([a-z]+)/)||[])[1];
var PROMO=['Kuliah hybrid, bisa sambil bekerja','Terakreditasi Baik Sekali LAMEMBA','Jalur RPL 12 bulan bagi yang berpengalaman kerja','Pendaftaran dibuka · konsultasi lewat WhatsApp'];
function ga(e,p){ try{ if(typeof window.gtag==='function') window.gtag('event',e,p); }catch(x){} }
function go(k,tap){
  var t=document.getElementById('mmT-'+k); if(!t||!t.content) return;
  var h=D.getAttribute('data-html'), HT=document.documentElement; if(h) HT.classList.add(h); HT.classList.add('mmd-fs-on');
  var box=document.createElement('div'); box.className='mmd-fs';
  box.innerHTML='<div class="mmd-bar"><button type="button" class="x" aria-label="Keluar dari game">✕</button><a class="pr" href="/penerimaan/" target="_top"></a><a class="d" href="/penerimaan/#daftar" target="_top">Daftar</a></div><div class="mmd-g"></div>';
  box.querySelector('.mmd-g').appendChild(document.importNode(t.content,true));
  D.parentNode.insertBefore(box,D); D.style.display='none';
  var pr=box.querySelector('.pr'), i=0; function rot(){ pr.textContent=PROMO[i++%PROMO.length]; } rot(); setInterval(rot,7000);
  box.querySelector('.x').onclick=function(){ ga('mode_keluar',{mode:k}); try{ if(document.fullscreenElement) document.exitFullscreen(); }catch(e){} location.href=location.pathname; };
  box.querySelector('.d').onclick=function(){ ga('cta',{ke:'daftar',dari:'bar-game-'+k}); };
  pr.onclick=function(){ ga('cta',{ke:'penerimaan',dari:'bar-game-'+k}); };
  if(tap){ try{ var rf=HT.requestFullscreen||HT.webkitRequestFullscreen; if(rf) { var q=rf.call(HT,{navigationUI:'hide'}); if(q&&q.catch) q.catch(function(){}); } }catch(e){} }
  var s=document.createElement('script'); s.src=t.getAttribute('data-js'); document.body.appendChild(s);
  ga('mode_pilih',{mode:k,halaman:location.pathname});
  window.scrollTo(0,0);
}
D.addEventListener('click',function(e){ var b=e.target.closest&&e.target.closest('[data-mode]'); if(b) go(b.getAttribute('data-mode'),true); });
if(m&&document.getElementById('mmT-'+m)) go(m);
})();
