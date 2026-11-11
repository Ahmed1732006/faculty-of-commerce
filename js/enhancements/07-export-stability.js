
/* 1) ثبات التحميل المتكرر على الموبايل: تفريغ ذاكرة الـ canvas بعد كل تحميل + إعادة محاولة تلقائية لو التصوير علّق/فشل */
(function(){
  var inner=window.domToBlob;if(typeof inner!=='function'||inner.__mem)return;
  var created=[],origCE=document.createElement;
  var wait=function(ms){return new Promise(function(r){setTimeout(r,ms)})};
  function free(){created.splice(0).forEach(function(c){try{c.width=0;c.height=0}catch(e){}})}
  function withTimeout(pr,ms){return new Promise(function(res,rej){var t=setTimeout(function(){rej(new Error('export-timeout'))},ms);pr.then(function(v){clearTimeout(t);res(v)},function(e){clearTimeout(t);rej(e)})})}
  window.domToBlob=async function(node,opts){
    document.createElement=function(t){var el=origCE.apply(document,arguments);if(String(t).toLowerCase()==='canvas')created.push(el);return el};
    try{
      for(var i=0;i<3;i++){
        try{return await withTimeout(inner.call(window,node,opts),45000)}
        catch(e){free();if(i===2)throw e;await wait(600)}
      }
    }finally{document.createElement=origCE;free();await wait(150)}
  };
  window.domToBlob.__mem=true;
  /* لو الأزرار فضلت مقفولة فترة طويلة بسبب تعليق، نفكّها */
  var ids=['downloadPng','downloadJpg','downloadAll'],since=0;
  setInterval(function(){
    var bs=ids.map(function(i){return document.getElementById(i)}).filter(Boolean);
    if(bs.some(function(b){return b.disabled})){if(!since)since=Date.now();
      if(Date.now()-since>240000){bs.forEach(function(b){b.disabled=false});since=0;
        var st=document.getElementById('status');if(st){st.textContent='حصل تأخير في التحميل. اضغط تحميل تاني من غير ما تعمل ريفرش.';st.classList.add('error')}}
    }else since=0;
  },5000);
})();
/* 2) حفظ تلقائي للبيانات: لو الصفحة اتقفلت أو اتعمل لها ريفرش، البيانات ترجع زي ما هي */
(function(){
  var KEY='examStudioDraft.v1',last='';
  try{
    var raw=localStorage.getItem(KEY);
    if(raw){
      var saved=JSON.parse(raw),has=false;
      if(saved&&typeof saved==='object'){
        Object.keys(draft).forEach(function(k){if(saved[k]!==undefined&&typeof saved[k]===typeof draft[k])draft[k]=saved[k]});
        has=['title','subject','professor','day','date'].some(function(k){return String(saved[k]||'').trim()});
        writeForm();renderPoster();last=JSON.stringify(draft);
        if(has){var st=document.getElementById('status');if(st)st.textContent='تم استرجاع آخر بيانات كتبتها تلقائيًا ✓'}
      }
    }
  }catch(e){}
  setInterval(function(){
    try{var now=JSON.stringify(draft);if(now!==last){localStorage.setItem(KEY,now);last=now}}catch(e){}
  },1200);
  window.addEventListener('pagehide',function(){try{localStorage.setItem(KEY,JSON.stringify(draft))}catch(e){}});
})();
