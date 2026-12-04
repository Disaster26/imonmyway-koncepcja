(function(){
  var h=document.documentElement,b=document.querySelectorAll('.jez button');
  function ustaw(l){h.classList.toggle('pl',l==='pl');h.lang=l;b.forEach(function(x){x.setAttribute('aria-pressed',x.dataset.l===l)});try{localStorage.setItem('ftags-l',l)}catch(e){}
    document.querySelectorAll('select').forEach(function(s){var o=[].slice.call(s.options).find(function(o){return o.lang===l});if(o)s.value=o.value;});
    var t=document.querySelector('meta[name="t-'+l+'"]');if(t)document.title=t.content;}
  b.forEach(function(x){x.addEventListener('click',function(){ustaw(x.dataset.l)})});
  try{var z=localStorage.getItem('ftags-l');if(z)ustaw(z)}catch(e){}
  var t=document.getElementById('top');function sc(){t.classList.toggle('scrolled',scrollY>40)}addEventListener('scroll',sc,{passive:true});sc();
  var m=document.querySelector('.menu-btn');if(m)m.addEventListener('click',function(){var o=t.classList.toggle('otw');m.setAttribute('aria-expanded',o)});
  document.querySelectorAll('.kafel .rozwin').forEach(function(x){x.addEventListener('click',function(){var k=x.closest('.kafel');var o=k.classList.toggle('otw');x.setAttribute('aria-expanded',o);if(o)k.scrollIntoView({behavior:'smooth',block:'start'})})});
  if(location.hash){var k=document.querySelector('.kafel'+location.hash);if(k){k.classList.add('otw');var r=k.querySelector('.rozwin');if(r)r.setAttribute('aria-expanded','true')}}
  var zk=document.querySelectorAll('.zakl button');zk.forEach(function(x){x.addEventListener('click',function(){zk.forEach(function(y){y.setAttribute('aria-selected',y===x);document.getElementById(y.getAttribute('aria-controls')).hidden=(y!==x)})})});
  var p=document.querySelector('.pasek');if(p){
  document.querySelectorAll('.strz button').forEach(function(x){x.addEventListener('click',function(){p.scrollBy({left:x.dataset.k*p.clientWidth*.7,behavior:'smooth'})})});
  var d=false,sx,sl;p.addEventListener('mousedown',function(e){d=true;sx=e.pageX;sl=p.scrollLeft;p.style.scrollSnapType='none'});
  addEventListener('mouseup',function(){if(d){d=false;p.style.scrollSnapType=''}});
  p.addEventListener('mousemove',function(e){if(d){e.preventDefault();p.scrollLeft=sl-(e.pageX-sx)}});}
})();
