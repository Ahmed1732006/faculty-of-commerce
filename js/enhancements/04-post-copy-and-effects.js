
(function(){
  var btn=document.getElementById('copyPostBtn'),st=document.getElementById('status');
  function postText(){
    var L=[],t=draft.title.trim(),tag=examTag(),subj=draft.subject.trim();
    L.push('📢 إعلان هام');
    var head=[t,tag?'('+tag+')':''].filter(Boolean).join(' ');
    if(head)L.push('📝 '+head);
    if(subj)L.push('📚 المادة: '+subj);
    var meta=metaLine().replace(/\s*·\s*/g,' · ');
    if(meta)L.push('🎓 '+meta);
    var day=draft.day.trim(),dt=formatDate(draft.date),w=[];
    if(draft.showDate&&day)w.push('يوم '+day);
    if(draft.showDate&&dt)w.push(dt);
    if(w.length)L.push('📅 '+w.join(' – '));
    var tm=timeParts();
    if(tm)L.push('🕘 الساعة '+tm.clock+' '+tm.period);
    var pr=namedProfs().map(function(x){return x.n}).join(' - ');
    if(pr)L.push('👨‍🏫 '+professorRole()+': '+pr);
    return L.join('\n');
  }
  function fallbackCopy(txt){var ta=document.createElement('textarea');ta.value=txt;ta.style.cssText='position:fixed;opacity:0;top:0;left:0';document.body.appendChild(ta);ta.focus();ta.select();var ok=false;try{ok=document.execCommand('copy')}catch(e){}ta.remove();return ok}
  function burst(){
    var cols=['#f0d48a','#2fb774','#2f6bf0','#d6408a','#ee7a2b','#8b5cf6'];
    for(var i=0;i<14;i++){var c=document.createElement('i');c.className='cf';var a=Math.PI*2*i/14,r=40+Math.random()*34;
      c.style.setProperty('--x',Math.cos(a)*r+'px');c.style.setProperty('--y',Math.sin(a)*r+'px');c.style.background=cols[i%cols.length];btn.appendChild(c);setTimeout(function(n){n.remove()},950,c)}
  }
  btn.addEventListener('click',async function(){
    var txt=postText(),ok=false;
    try{await navigator.clipboard.writeText(txt);ok=true}catch(e){ok=fallbackCopy(txt)}
    if(ok){
      st.classList.remove('error');st.textContent='تم نسخ نص البوست ✓ الصقه فوق الصورة على الصفحة.';
      var lab=btn.querySelector('span');var old=lab.textContent;lab.textContent='تم النسخ ✓';
      btn.classList.remove('ok');void btn.offsetWidth;btn.classList.add('ok');burst();
      setTimeout(function(){btn.classList.remove('ok');lab.textContent=old},1700);
    }else{st.classList.add('error');st.textContent='تعذّر النسخ تلقائيًا. جرّب مرة أخرى.'}
  });
  /* وميض ذهبي حوالين المعاينة لما الإعلان يتحدّث (مش على الإعلان نفسه فمفيش تأثير على التحميل) */
  var wrap=document.querySelector('.stage-wrap'),prev=window.renderPoster,gt;
  if(wrap&&typeof prev==='function'){
    window.renderPoster=function(){var r=prev.apply(this,arguments);
      var b=document.getElementById('downloadPng');if(!(b&&b.disabled)){clearTimeout(gt);gt=setTimeout(function(){wrap.classList.remove('glow');void wrap.offsetWidth;wrap.classList.add('glow')},220)}return r};
    window.renderPoster.__debounced=true;
  }
})();
