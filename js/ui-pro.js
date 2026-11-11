(function(){
  var $=function(s){return document.querySelector(s)},buzz=function(n){try{navigator.vibrate&&navigator.vibrate(n||8)}catch(e){}};
  var nav=$('.tabs'),tabs=[].slice.call(document.querySelectorAll('.tab')),panes=[].slice.call(document.querySelectorAll('.pane'));
  function show(name){tabs.forEach(function(t){var on=t.dataset.tab===name;t.classList.toggle('is-on',on);t.setAttribute('aria-selected',on)});
    panes.forEach(function(p){p.classList.toggle('is-on',p.dataset.pane===name)});
    nav.style.setProperty('--i',Math.max(0,tabs.findIndex(function(t){return t.dataset.tab===name})));
    try{sessionStorage.setItem('proTab2',name)}catch(e){}}
  tabs.forEach(function(t){t.addEventListener('click',function(){show(t.dataset.tab);buzz();if(innerWidth<1000){window.scrollTo({top:$('.pro-controls').offsetTop-8,behavior:'smooth'})}})});
  try{var s=sessionStorage.getItem('proTab2');show(s||'design')}catch(e){show('design')}
  document.addEventListener('pointerdown',function(e){var b=e.target.closest('.pro .btn');if(!b||b.disabled)return;
    var r=b.getBoundingClientRect(),d=Math.max(r.width,r.height),s=document.createElement('span');s.className='ripple';
    s.style.cssText='width:'+d+'px;height:'+d+'px;left:'+(e.clientX-r.left-d/2)+'px;top:'+(e.clientY-r.top-d/2)+'px';
    b.appendChild(s);setTimeout(function(){s.remove()},650);buzz(10)});
  var stage=$('#stage');
  document.addEventListener('click',function(e){if(e.target.closest('.design-card,#sampleBtn,#emptyBtn')){buzz(12);setTimeout(function(){stage.classList.remove('swap');void stage.offsetWidth;stage.classList.add('swap')},30)}});
  var st=$('#status');new MutationObserver(function(){st.classList.remove('pop');void st.offsetWidth;st.classList.add('pop')}).observe(st,{childList:true,characterData:true,subtree:true});
  var bar=document.createElement('div');bar.className='pro-progress';document.body.appendChild(bar);
  function onScroll(){var h=document.documentElement,m=h.scrollHeight-innerHeight;bar.style.transform='scaleX('+(m>0?scrollY/m:0)+')'}
  addEventListener('scroll',onScroll,{passive:true});onScroll();
  addEventListener('keydown',function(e){if((e.ctrlKey||e.metaKey)&&e.key==='Enter'){var b=$('#downloadPng');b&&b.click()}});
  var png=$('#downloadPng');if(png)png.title='Ctrl + Enter';
})();
