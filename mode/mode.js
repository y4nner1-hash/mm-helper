/* Pemilih mode untuk halaman game MM UNIKU (/adventure/ dan /tycoon/).
   Isi tiap mode ada di <template id="mmT-nama" data-js="..."> dan baru dimuat setelah dipilih.
   ?mode=nama langsung membuka mode tersebut. */
(function(){
var D=document.getElementById('mmd'); if(!D||D.getAttribute('data-ready')) return; D.setAttribute('data-ready','1');
var m=(location.search.match(/[?&]mode=([a-z]+)/)||[])[1];
function go(k){
  var t=document.getElementById('mmT-'+k); if(!t||!t.content) return;
  var h=D.getAttribute('data-html'); if(h) document.documentElement.classList.add(h);
  var box=document.createElement('div'); box.className='mmd-box'; box.appendChild(document.importNode(t.content,true));
  D.parentNode.insertBefore(box,D); D.style.display='none';
  var s=document.createElement('script'); s.src=t.getAttribute('data-js'); document.body.appendChild(s);
  try{ if(typeof window.gtag==='function') window.gtag('event','mode_pilih',{mode:k,halaman:location.pathname}); }catch(e){}
  setTimeout(function(){ try{ box.scrollIntoView({block:'start'}); }catch(e){} },60);
}
D.addEventListener('click',function(e){ var b=e.target.closest&&e.target.closest('[data-mode]'); if(b) go(b.getAttribute('data-mode')); });
if(m&&document.getElementById('mmT-'+m)) go(m);
})();
