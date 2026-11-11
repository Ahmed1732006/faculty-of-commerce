
(function(){
  var top=document.querySelector('.studio-top');
  if(!top||top.querySelector('.notice'))return;
  var n=document.createElement('div');n.className='notice';n.setAttribute('role','note');
  n.innerHTML='<div class="ni"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#fff"/><circle cx="12" cy="12" r="4.1" fill="#4285f4" stroke="#fff" stroke-width="1.6"/><path d="M12 7.9h8.4A10 10 0 0 0 3.9 7z" fill="#ea4335" transform="rotate(0 12 12)"/><path d="M3.9 7a10 10 0 0 0 4.3 14.3l4-6.9A4.1 4.1 0 0 1 8.4 9z" fill="#34a853"/><path d="M8.2 21.3A10 10 0 0 0 20.4 7.9H12a4.1 4.1 0 0 1 3.55 6.1z" fill="#fbbc05"/><circle cx="12" cy="12" r="4.1" fill="#4285f4" stroke="#fff" stroke-width="1.6"/></svg></div>'
   +'<div><h4>تنبيه مهم</h4><p>الموقع شغال <b>بكفاءة عالية</b> وبدون أي مشاكل على متصفح <b><bdi>Google Chrome</bdi></b> سواء على <span class="ok">التلفون</span> أو <span class="ok">الكمبيوتر</span>.<br>أما على المتصفحات التانية ممكن <span class="warn">تحصل مشكلة وتتحمّل الصورة بشكل بايظ</span>، فالأفضل تفتح الموقع من <b><bdi>Chrome</bdi></b> عشان ما تحصلش أي مشكلة.</p></div>';
  top.appendChild(n);
})();
