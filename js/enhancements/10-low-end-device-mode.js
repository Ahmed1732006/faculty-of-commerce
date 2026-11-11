
/* كشف الجهاز الضعيف وتفعيل class="lite" على <html>. ما بيلمسش الإعلان ولا التحميل. */
(function(){
  var de=document.documentElement;
  window.__lite=false;
  function setLite(v){if(v===window.__lite)return;window.__lite=v;de.classList.toggle('lite',v)}
  var lite=false;
  try{
    var cores=navigator.hardwareConcurrency||8,mem=navigator.deviceMemory||8;
    if(cores<=4||mem<=4)lite=true;
    if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)lite=true;
  }catch(e){}
  if(lite){setLite(true);return}
  /* قياس سرعة الفريمات بعد التحميل: لو الوسيط أبطأ من ~33fps نفعّل الوضع الخفيف */
  function probe(){
    var gaps=[],last=0,n=0;
    function tick(t){
      if(document.hidden)return;
      if(last)gaps.push(t-last);
      last=t;n++;
      if(n<50)return requestAnimationFrame(tick);
      gaps=gaps.slice(8).sort(function(a,b){return a-b});
      if(gaps[Math.floor(gaps.length/2)]>30)setLite(true);
    }
    requestAnimationFrame(tick);
  }
  function start(){setTimeout(probe,700)}
  if(document.readyState==='complete')start();else window.addEventListener('load',start);
})();
