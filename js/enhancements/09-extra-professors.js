
(function(){
  var list=document.getElementById('xpList'),choose=document.getElementById('xpChoose'),addBtn=document.getElementById('xpAdd'),cancel=document.getElementById('xpCancel');
  if(!list||!choose||!addBtn)return;
  function extras(){return (Array.isArray(draft.extraProfs)?draft.extraProfs:[]).slice(0,MAX_EXTRA_PROFS)}
  function sync(){var full=extras().length>=MAX_EXTRA_PROFS;choose.hidden=true;addBtn.hidden=full}
  window.renderExtraProfs=function(){
    list.innerHTML='';
    extras().forEach(function(x,i){
      var fem=x.g==='female',row=document.createElement('div');row.className='xp-row';
      var currentGender=fem?'female':'male';var tag=document.createElement('button');tag.type='button';tag.className='xp-tag xp-gender-toggle';tag.textContent=fem?'أستاذة':'أستاذ';tag.title='اضغط لتغيير النوع يدويًا';tag.setAttribute('aria-label','النوع الحالي '+tag.textContent+'؛ اضغط للتغيير');
      tag.addEventListener('click',function(){currentGender=currentGender==='female'?'male':'female';update({extraProfs:extras().map(function(y,j){return j===i?{g:currentGender,n:inp.value}:y})});tag.textContent=currentGender==='female'?'أستاذة':'أستاذ';tag.setAttribute('aria-label','النوع الحالي '+tag.textContent+'؛ اضغط للتغيير')});
      var lab=document.createElement('label');lab.className='field';
      var inp=document.createElement('input');inp.type='text';inp.dir='auto';inp.value=x.n||'';
      inp.placeholder=fem?'اسم الأستاذة':'اسم الأستاذ';inp.setAttribute('aria-label',inp.placeholder);
      inp.addEventListener('input',function(){update({extraProfs:extras().map(function(y,j){return j===i?{g:y.g,n:inp.value}:y})})});
      inp.addEventListener('professor-gender',function(event){currentGender=event.detail==='female'?'female':'male';update({extraProfs:extras().map(function(y,j){return j===i?{g:currentGender,n:inp.value}:y})});tag.textContent=currentGender==='female'?'أستاذة':'أستاذ';tag.setAttribute('aria-label','النوع الحالي '+tag.textContent+'؛ اضغط للتغيير')});
      lab.appendChild(inp);
      var del=document.createElement('button');del.type='button';del.className='xp-del';del.textContent='×';del.setAttribute('aria-label','حذف');
      del.addEventListener('click',function(){update({extraProfs:extras().filter(function(_,j){return j!==i})});window.renderExtraProfs()});
      row.appendChild(tag);row.appendChild(lab);row.appendChild(del);list.appendChild(row);
    });
    sync();
  };
  addBtn.addEventListener('click',function(){choose.hidden=false;addBtn.hidden=true});
  cancel.addEventListener('click',sync);
  choose.querySelectorAll('[data-xpadd]').forEach(function(b){b.addEventListener('click',function(){
    if(extras().length>=MAX_EXTRA_PROFS)return;
    update({extraProfs:extras().concat([{g:b.dataset.xpadd==='female'?'female':'male',n:''}])});
    window.renderExtraProfs();
    var ins=list.querySelectorAll('input');if(ins.length)ins[ins.length-1].focus();
  })});
  window.renderExtraProfs();
})();
