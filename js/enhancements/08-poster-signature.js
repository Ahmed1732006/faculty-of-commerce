
(function(){
  function stamp(el){
    try{
      var r=el||document.getElementById('poster');if(!r||!r.querySelector)return;
      var root=r.querySelector('.design-root');if(!root||root.querySelector('.dsig'))return;
      var sp=document.createElement('span');sp.className='dsig';sp.textContent='Design Ahmed Mousa';root.appendChild(sp);
    }catch(e){}
  }
  var old=window.__itvAfterRender;
  window.__itvAfterRender=function(el){var r=typeof old==='function'?old.apply(this,arguments):undefined;stamp(el);return r};
  try{stamp(document.getElementById('poster'))}catch(e){}
})();
