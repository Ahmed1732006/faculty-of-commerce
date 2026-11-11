
(function(){
  const paths={
    file:'<path d="M7 3.8h7l4.8 4.8V20a1.8 1.8 0 0 1-1.8 1.8H7A1.8 1.8 0 0 1 5.2 20V5.6A1.8 1.8 0 0 1 7 3.8Z"/><path d="M14 4v5h5M8.5 13h7M8.5 16.5h7"/>',
    book:'<path d="M4 5.8c3.8-1.3 7.2-.8 10 1.5v13c-2.8-2.3-6.2-2.8-10-1.5zM20 5.8c-3.8-1.3-7.2-.8-10 1.5v13c2.8-2.3 6.2-2.8 10-1.5z"/><path d="M12 7.3v13"/>',
    cap:'<path d="m2.8 9.2 9.2-4 9.2 4-9.2 4z"/><path d="M6.5 11v5.2c3.4 2.4 7.6 2.4 11 0V11M21.2 9.5v5"/><path d="M19.8 17.2v2.5"/>',
    calendar:'<rect x="3.5" y="5.5" width="17" height="15" rx="2.2"/><path d="M7.5 3.5v4M16.5 3.5v4M3.8 9.5h16.4M7.5 13h2M12 13h2M7.5 16.5h2"/>',
    user:'<circle cx="12" cy="8" r="3.4"/><path d="M4.5 20c.7-3.6 3.2-5.5 7.5-5.5s6.8 1.9 7.5 5.5"/>',
    crop:'<rect x="4" y="4" width="16" height="16" rx="2.5"/><path d="M9 4v11h11M4 9h11"/>',
    palette:'<path d="M12 3.5a8.5 8.5 0 1 0 0 17h1.2a2 2 0 0 0 1.4-3.4 1.8 1.8 0 0 1 1.3-3.1h1.4A3.7 3.7 0 0 0 21 10.3C20.1 6.4 16.4 3.5 12 3.5Z"/><circle cx="7.8" cy="10" r=".9"/><circle cx="11.5" cy="7.4" r=".9"/><circle cx="16" cy="8.8" r=".9"/>',
    download:'<path d="M12 3.5v11M7.5 10.8 12 15.3l4.5-4.5M4 18.5v2h16v-2"/>',
    image:'<rect x="3.5" y="4.5" width="17" height="15" rx="2.2"/><circle cx="8.5" cy="9" r="1.5"/><path d="m5 17 5-5 3.2 3 2.2-2 3.6 4"/>',
    layers:'<path d="m12 3 9 4.7-9 4.8-9-4.8zM3 12l9 4.8 9-4.8M3 16.5l9 4.7 9-4.7"/>',
    spark:'<path d="m12 2.8 1.9 6.1 6.1 1.9-6.1 1.9-1.9 6.1-1.9-6.1L4 10.8l6.1-1.9zM19 16l.9 2.1 2.1.9-2.1.9L19 22l-.9-2.1-2.1-.9 2.1-.9z"/>',
    reset:'<path d="M4.5 8.5A8 8 0 1 1 4 14M4.5 4.5v4h4M12 7.5v5l3.2 2"/>'
  };
  function svg(name){return '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><g fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+(paths[name]||paths.spark)+'</g></svg>'}
  function decorateControls(){
    document.querySelectorAll('.studio .card h3').forEach(el=>{
      if(el.dataset.uiIconDone)return;
      const label=el.textContent.trim().replace(/^[^A-Za-z\u0600-\u06FF]+/,'').trim();
      let key='file';
      if(label.includes('المادة'))key='book';
      else if(label.includes('المستوى')||label.includes('الشعبة'))key='cap';
      else if(label.includes('التاريخ')||label.includes('الوقت'))key='calendar';
      else if(label.includes('أستاذ'))key='user';
      el.innerHTML='<span class="ui-heading-icon">'+svg(key)+'</span><span>'+label+'</span>';
      el.dataset.uiIconDone='1';
    });
    document.querySelectorAll('.studio .panel h2').forEach(el=>{
      if(el.dataset.uiIconDone)return;
      const label=el.textContent.trim();
      const key=label.includes('المقاس')?'crop':'palette';
      el.innerHTML='<span class="ui-section-icon">'+svg(key)+'</span><span>'+label+'</span>';
      el.dataset.uiIconDone='1';
    });
    const buttons=[
      ['downloadPng','download','تحميل PNG'],
      ['downloadAll','layers','تحميل كل التصميمات'],['sampleBtn','spark','مثال جاهز'],['emptyBtn','reset','إعلان فارغ']
    ];
    buttons.forEach(([id,key,label])=>{
      const el=document.getElementById(id);
      if(!el||el.dataset.uiIconDone)return;
      el.innerHTML=svg(key)+'<span>'+label+'</span>';
      el.dataset.uiIconDone='1';
    });
  }
  const posterSvgs={
    megaphone:'<circle cx="32" cy="32" r="29" fill="#102640" stroke="#e4c477" stroke-width="2"/><path d="M13 28h8l22-11v30L21 36h-8a3 3 0 0 1-3-3v-2a3 3 0 0 1 3-3Z" fill="#f8f1e4" stroke="#d4b36a" stroke-width="1.7" stroke-linejoin="round"/><path d="M18 38v7a5 5 0 0 0 5 5h2M47 24c4 3 6 6 6 8s-2 5-6 8" fill="none" stroke="#e3c477" stroke-width="2.5" stroke-linecap="round"/>',
    book:'<rect x="3.5" y="3.5" width="57" height="57" rx="17" fill="#10284a" stroke="#e0c27a" stroke-width="2"/><path d="M12 20c7-3 14-1.7 20 3.3 6-5 13-6.3 20-3.3v27c-7-2.6-14-1.6-20 3.4-6-5-13-6-20-3.4z" fill="#fff7e8" stroke="#e3c477" stroke-width="2" stroke-linejoin="round"/><path d="M32 24v26M17 29h10M17 36h10M37 29h10M37 36h10" fill="none" stroke="#a98243" stroke-width="2" stroke-linecap="round"/>',
    calendar:'<rect x="5" y="7" width="54" height="51" rx="12" fill="#10284a" stroke="#e0c27a" stroke-width="2"/><path d="M17 5v10M47 5v10M6 22h52" stroke="#f4dda0" stroke-width="3" stroke-linecap="round"/><path d="M18 33h7M31 33h7M44 33h4M18 44h7M31 44h7" stroke="#f7f1e4" stroke-width="3" stroke-linecap="round"/><circle cx="47" cy="45" r="3" fill="#d4b36a"/>',
    clock:'<circle cx="32" cy="32" r="28" fill="#10284a" stroke="#e0c27a" stroke-width="2"/><circle cx="32" cy="32" r="19" fill="none" stroke="#f4dda0" stroke-width="2"/><path d="M32 20v13l9 5" fill="none" stroke="#fff7e8" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>'
  };
  function putSvg(old,cls,content){
    old.outerHTML='<svg class="'+cls+'" data-modern-icon="1" viewBox="0 0 64 64" aria-hidden="true" focusable="false">'+content+'</svg>';
  }
  function decoratePoster(root){
    const posters=[];
    if(root&&root.nodeType===1&&root.matches&&root.matches('.poster'))posters.push(root);
    if(root&&root.querySelectorAll)posters.push(...root.querySelectorAll('.poster'));
    posters.forEach(p=>{
      p.querySelectorAll('svg.mega:not([data-modern-icon])').forEach(n=>putSvg(n,'mega',posterSvgs.megaphone));
      p.querySelectorAll('svg.subject-emblem:not([data-modern-icon])').forEach(n=>putSvg(n,'mini-icon subject-emblem',posterSvgs.book));
      p.querySelectorAll('svg.mini-icon:not(.subject-emblem):not([data-modern-icon])').forEach(n=>{
        const card=n.closest('[class$="-card"]');
        const small=card&&card.querySelector('.when-copy small');
        const isDate=!!(card&&card.querySelector('.date-num'))||!!(small&&small.textContent.trim().startsWith('يوم'));
        putSvg(n,'mini-icon',isDate?posterSvgs.calendar:posterSvgs.clock);
      });
    });
  }
  function boot(){decorateControls();decoratePoster(document);}
  function bindRenderHook(){
    const old=window.__itvAfterRender;
    if(typeof old!=='function'||old.__studioDecorated)return;
    const wrapped=function(root){const result=old.apply(this,arguments);decoratePoster(root||document);return result;};
    wrapped.__studioDecorated=true;
    window.__itvAfterRender=wrapped;
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){boot();bindRenderHook();},{once:true});
  else{boot();bindRenderHook();}
  window.addEventListener('load',function(){boot();bindRenderHook();},{once:true});
})();
