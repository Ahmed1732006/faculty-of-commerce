
(function(){
  var top=document.querySelector('.studio-top > div');
  if(top&&!top.querySelector('.steps')){
    var st=document.createElement('div');st.className='steps';
    st.innerHTML='<span><b>1</b>اختر التصميم</span><span><b>2</b>املأ البيانات</span><span><b>3</b>حمّل الصورة</span>';
    top.appendChild(st);
  }
  var subs=[
    ['أستاذ','هنا تختار <b>أستاذ أو أستاذة</b> وتكتب الاسم (سيبه فاضي لو مش عاوز الشريط).'],
    ['الإعلان','هنا تكتب <b>عنوان الامتحان</b> وتختار نوعه: <bdi>Quiz</bdi> أو <bdi>Midterm</bdi>.'],
    ['المادة','هنا تكتب <b>اسم المادة</b> زي ما هيظهر في الإعلان.'],
    ['المستوى','هنا تختار <b>الفرقة والشعبة ونظام الدراسة</b>، وكل اختيار بيظهر كشارة ملونة.'],
    ['التاريخ','هنا تحدد <b>يوم الامتحان وتاريخه والساعة</b>.']
  ];
  document.querySelectorAll('.studio .settings .card > h3').forEach(function(h){
    if(h.nextElementSibling&&h.nextElementSibling.classList.contains('sec-sub'))return;
    var t=h.textContent;
    for(var i=0;i<subs.length;i++){if(t.indexOf(subs[i][0])>-1){
      var p=document.createElement('p');p.className='sec-sub';p.innerHTML=subs[i][1];h.parentNode.insertBefore(p,h.nextSibling);break}}
  });
})();
