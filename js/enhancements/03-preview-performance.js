
/* تأجيل إعادة رسم المعاينة أثناء الكتابة (بدل رسمها مع كل حرف). التصدير والتحميل ما بيتأثروش: أثناء التحميل الرسم بيتم فورًا زي الأصل. */
(function(){
  var orig=window.renderPoster;if(typeof orig!=='function'||orig.__debounced)return;
  var t=null,ids=['downloadPng','downloadJpg','downloadAll'];
  function busy(){return ids.some(function(i){var b=document.getElementById(i);return b&&b.disabled})}
  function run(){t=null;orig.apply(window,arguments_)}
  var arguments_=[];
  var wrapped=function(){
    if(busy()){if(t){clearTimeout(t);t=null}return orig.apply(this,arguments)}
    if(t)clearTimeout(t);
    t=setTimeout(function(){t=null;if(busy())return;orig()},window.__lite?320:140);
  };
  wrapped.__debounced=true;
  window.renderPoster=wrapped;
  /* قبل أي تحميل نفّذ الرسم المعلّق فورًا */
  ids.forEach(function(i){var b=document.getElementById(i);if(b)b.addEventListener('click',function(){if(t){clearTimeout(t);t=null;orig()}},true)});
})();
