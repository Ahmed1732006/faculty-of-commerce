(function(){
  var tabs=[].slice.call(document.querySelectorAll('.tab')),panes=[].slice.call(document.querySelectorAll('.pane'));
  function show(name){
    tabs.forEach(function(t){var on=t.dataset.tab===name;t.classList.toggle('is-on',on);t.setAttribute('aria-selected',on)});
    panes.forEach(function(p){p.classList.toggle('is-on',p.dataset.pane===name)});
    try{sessionStorage.setItem('proTab',name)}catch(e){}
  }
  tabs.forEach(function(t){t.addEventListener('click',function(){show(t.dataset.tab);if(window.innerWidth<1000){var c=document.querySelector('.pro-controls');window.scrollTo({top:c.offsetTop-8,behavior:'smooth'})}})});
  try{var s=sessionStorage.getItem('proTab');if(s)show(s)}catch(e){}
})();
(function(){
  var $=function(s){return document.querySelector(s)},buzz=function(n){try{navigator.vibrate&&navigator.vibrate(n||8)}catch(e){}};
  // sliding tab pill
  var nav=$('.tabs'),tabs=[].slice.call(document.querySelectorAll('.tab'));
  function pill(){var i=Math.max(0,tabs.findIndex(function(t){return t.classList.contains('is-on')}));nav.style.setProperty('--i',i)}
  tabs.forEach(function(t){t.addEventListener('click',function(){pill();buzz()})});
  new MutationObserver(pill).observe(nav,{subtree:true,attributes:true,attributeFilter:['class']});pill();
  // ripple + haptic
  document.addEventListener('pointerdown',function(e){var b=e.target.closest('.pro .btn');if(!b||b.disabled)return;
    var r=b.getBoundingClientRect(),d=Math.max(r.width,r.height),s=document.createElement('span');s.className='ripple';
    s.style.cssText='width:'+d+'px;height:'+d+'px;left:'+(e.clientX-r.left-d/2)+'px;top:'+(e.clientY-r.top-d/2)+'px';
    b.appendChild(s);setTimeout(function(){s.remove()},650);buzz(10)});
  // preview swap animation on design / mode change
  var pages=$('#stagePages');
  document.addEventListener('click',function(e){if(e.target.closest('.design-card,.mode-button,#sampleBtn,#emptyBtn')){buzz(12);setTimeout(function(){pages.classList.remove('swap');void pages.offsetWidth;pages.classList.add('swap')},30)}});
  // status pop
  var st=$('#status');new MutationObserver(function(){st.classList.remove('pop');void st.offsetWidth;st.classList.add('pop')}).observe(st,{childList:true,characterData:true,subtree:true});
  // scroll progress + floating "preview" pill
  var bar=document.createElement('div');bar.className='pro-progress';document.body.appendChild(bar);
  function onScroll(){var h=document.documentElement,m=h.scrollHeight-innerHeight;bar.style.transform='scaleX('+(m>0?scrollY/m:0)+')'}
  addEventListener('scroll',onScroll,{passive:true});onScroll();
  // live text meter
  var ta=$('#noticeText'),m=document.createElement('div');m.className='char-meter';
  m.innerHTML='<span><b id="cmW">0</b> كلمة</span><div class="meter-bar"><i id="cmB"></i></div><span><b id="cmC">0</b> حرف</span>';
  ta.closest('.field').after(m);
  function meter(){var v=ta.value,w=(v.trim().match(/\S+/g)||[]).length;$('#cmW').textContent=w;$('#cmC').textContent=v.length;$('#cmB').style.width=Math.min(100,v.length/12)+'%'}
  ta.addEventListener('input',meter);setInterval(meter,800);meter();
  // Ctrl/Cmd+Enter = download PNG
  addEventListener('keydown',function(e){if((e.ctrlKey||e.metaKey)&&e.key==='Enter'){var b=$('#downloadPng');b&&b.click()}});
  var png=$('#downloadPng');if(png)png.title='Ctrl + Enter';
})();
