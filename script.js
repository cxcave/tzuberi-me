(function(){
  "use strict";
  var yearEl=document.getElementById('year'); if(yearEl) yearEl.textContent=new Date().getFullYear();

  // Call timer
  var start=Date.now(), timerEl=document.getElementById('hud-timer');
  setInterval(function(){
    var s=Math.floor((Date.now()-start)/1000);
    var m=String(Math.floor(s/60)).padStart(2,'0'), sec=String(s%60).padStart(2,'0');
    if(timerEl) timerEl.textContent=m+':'+sec;
  },1000);

  // Scroll progress = call progress
  var bar=document.getElementById('hud-progress-bar');
  function onScroll(){
    var h=document.documentElement;
    var max=h.scrollHeight-h.clientHeight;
    var pct=max>0?(h.scrollTop/max)*100:0;
    if(bar) bar.style.width=pct+'%';
  }
  document.addEventListener('scroll',onScroll,{passive:true}); onScroll();

  // Toast
  var toast=document.createElement('div'); toast.className='toast'; document.body.appendChild(toast);
  var toastTimer=null;
  function showToast(msg){
    toast.textContent=msg; toast.classList.add('show');
    clearTimeout(toastTimer); toastTimer=setTimeout(function(){toast.classList.remove('show')},2600);
  }

  // Node activation + HUD node tracking
  var nodeNameEl=document.getElementById('hud-node');
  var statusEl=document.getElementById('hud-status');
  var typed={};
  function typewrite(el){
    if(!el||typed[el.dataset.text]) return; typed[el.dataset.text]=1;
    var full=el.dataset.text; el.textContent='';
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){el.textContent=full;return;}
    var i=0; (function tick(){ if(i<=full.length){el.textContent=full.slice(0,i); i+=2; setTimeout(tick,14);} })();
  }
  var io=new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(e.isIntersecting){
        e.target.classList.add('active');
        var tw=e.target.querySelector('.typewriter'); if(tw) typewrite(tw);
        var name=e.target.getAttribute('data-node');
        if(name&&nodeNameEl){ nodeNameEl.textContent='Node: '+name; }
        if(name&&statusEl){ statusEl.textContent='In flow · '+name; }
      }
    });
  },{threshold:0.25, rootMargin:'-10% 0px -35% 0px'});
  document.querySelectorAll('.flow-node').forEach(function(n){io.observe(n)});

  // DTMF routing
  var routes={'1':'experience','2':'royalz','3':'skills','4':'certifications','5':'education','6':'contact','0':'entry'};
  var labels={'1':'Experience','2':'Royal Z Tech subflow','3':'Skills & Competencies','4':'Certifications','5':'Education & Training','6':'Thahmid (agent)','0':'Main Menu'};
  function route(key,sourceEl){
    if(sourceEl){ sourceEl.classList.add('pressed'); setTimeout(function(){sourceEl.classList.remove('pressed')},220); }
    var target=routes[key];
    if(!target){ showToast('☎ Input "'+key+'" not recognized. The flow defaults to: keep scrolling.'); return; }
    showToast('☎ DTMF received: '+key+' → Transferring to '+labels[key]+'…');
    var el=document.getElementById(target);
    if(el){ setTimeout(function(){ el.scrollIntoView({behavior:'smooth',block:'start'}); },180); }
  }
  document.querySelectorAll('.menu-opt').forEach(function(b){
    b.addEventListener('click',function(){ route(b.dataset.key,b); });
  });
  document.querySelectorAll('.keypad button').forEach(function(b){
    b.addEventListener('click',function(){ route(b.textContent.trim().charAt(0),b); });
  });
  document.querySelectorAll('.inline-jump').forEach(function(b){
    b.addEventListener('click',function(){
      var el=document.getElementById(b.dataset.target); if(el) el.scrollIntoView({behavior:'smooth',block:'start'});
    });
  });
  document.addEventListener('keydown',function(e){
    if(e.metaKey||e.ctrlKey||e.altKey) return;
    var tag=(document.activeElement&&document.activeElement.tagName)||'';
    if(tag==='INPUT'||tag==='TEXTAREA') return;
    if(/^[0-9*#]$/.test(e.key)) route(e.key,null);
  });
})();
