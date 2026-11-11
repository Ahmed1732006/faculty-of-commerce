
(function(){
  var DAYC={
    'السبت':['#0e7c86','#075a63'],
    'الاحد':['#c2410c','#8f2f08'],
    'الاثنين':['#1d4ed8','#14338f'],
    'الثلاثاء':['#7c3aed','#5524ac'],
    'الاربعاء':['#047857','#02553f'],
    'الخميس':['#b4234a','#7f1733'],
    'الجمعة':['#475569','#2e3947']
  };
  function norm(s){return String(s||'').replace(/[\u064B-\u065F\u0670]/g,'').replace(/[أإآٱ]/g,'ا').trim()}
  /* أيقونات جديدة: SVG بسيط من غير filter ولا gradient ids عشان التحميل يطلع زي المعاينة */
  var NS='viewBox="0 0 64 64" aria-hidden="true" focusable="false" data-modern-icon="1"';
  var ICONS={
    calendar:'<svg class="mini-icon" '+NS+'><rect x="3" y="3" width="58" height="58" rx="17" fill="#10284a" stroke="#e8c978" stroke-width="2.5"/><rect x="13" y="15" width="38" height="34" rx="6" fill="#fff8e9"/><path d="M13 21a6 6 0 0 1 6-6h26a6 6 0 0 1 6 6v6H13z" fill="#b13344"/><rect x="21" y="9" width="5" height="11" rx="2.5" fill="#f6e2a8" stroke="#10284a" stroke-width="1.5"/><rect x="38" y="9" width="5" height="11" rx="2.5" fill="#f6e2a8" stroke="#10284a" stroke-width="1.5"/><g fill="#10284a"><circle cx="22" cy="35" r="2.6"/><circle cx="32" cy="35" r="2.6"/><circle cx="42" cy="35" r="2.6"/><circle cx="22" cy="43" r="2.6"/><circle cx="32" cy="43" r="2.6"/></g><circle cx="42" cy="43" r="3.6" fill="#b13344" stroke="#e8c978" stroke-width="1.5"/></svg>',
    clock:'<svg class="mini-icon" '+NS+'><circle cx="32" cy="32" r="29" fill="#10284a" stroke="#e8c978" stroke-width="2.5"/><circle cx="32" cy="32" r="21" fill="#fff8e9" stroke="#d4b36a" stroke-width="2"/><g stroke="#10284a" stroke-width="2.6" stroke-linecap="round"><path d="M32 14.5v3.5M32 46v3.5M14.5 32H18M46 32h3.5"/></g><path d="M32 32V21" stroke="#10284a" stroke-width="3.4" stroke-linecap="round"/><path d="M32 32l8.5 5" stroke="#b13344" stroke-width="3.4" stroke-linecap="round"/><circle cx="32" cy="32" r="3.2" fill="#d4b36a" stroke="#10284a" stroke-width="1.4"/></svg>',
    book:'<img class="mini-icon subject-emblem asset-icon" src="'+ASSETS.book+'" alt="">',
    megaphone:'<img class="mega asset-icon" src="'+ASSETS.megaphone+'" alt="">',
  };
  var oldIcon=window.icon;
  window.icon=function(kind){return ICONS[kind]||(oldIcon?oldIcon(kind):'')};

  /* التاريخ والساعة: شارة اليوم بلون مخصص */
  window.whenRow=function(variant){
    var day=draft.day.trim(),dateText=formatDate(draft.date),time=timeParts();
    var hasDate=!!(draft.showDate&&(day||dateText)),hasTime=!!time;
    if(!hasDate&&!hasTime)return '';
    var c=DAYC[norm(day)]||['#173a63','#0e2542'];
    var dayHtml=day?'<small class="day-pill" data-day="'+esc(day)+'" style="--dc:'+c[0]+';--dc2:'+c[1]+'">يوم '+esc(day)+'</small>':'';
    var dateHtml=dateText?'<strong dir="ltr" class="date-num">'+dateText+'</strong>':'';
    var h='<div class="'+variant+'-when '+(hasDate&&hasTime?'is-split':'is-single')+'">';
    if(hasDate)h+='<div class="'+variant+'-card">'+icon('calendar')+'<div class="when-copy">'+dayHtml+dateHtml+'</div></div>';
    if(hasTime)h+='<div class="'+variant+'-card">'+icon('clock')+'<div class="when-copy"><small class="time-pill">الساعة</small><strong class="time-strong"><span dir="ltr">'+time.clock+'</span><span class="period">'+time.period+'</span></strong></div></div>';
    return h+'</div>';
  };

  /* شرائح المستوى/الشعبة/النظام: بتتوزع على صفوف بالقياس الفعلي (مش بالتفاف المتصفح) */
  function chips(root){
    var goldL3=draft.level==='3'&&draft.section==='ar'&&draft.system==='credit'&&!draft.bis;
    root.querySelectorAll('[class$="-meta"]').forEach(function(el){
      if(el.dataset.chips)return;
      var parts=el.textContent.split('\u00b7').map(function(s){return s.trim()}).filter(Boolean);
      if(!parts.length)return;
      el.dataset.chips='1';
      el.innerHTML=parts.map(function(p){return '<span class="meta-chip'+((draft.level&&draft.level!=='custom'&&p===levelLabel())?' lv lv'+draft.level+((draft.level==='3'&&!goldL3)?'b':''):'')+'">'+esc(p)+((goldL3&&p===levelLabel())?'<svg class="crown" viewBox="0 0 64 44" aria-hidden="true" focusable="false"><path d="M6 36 L2 10 L18 22 L32 4 L46 22 L62 10 L58 36 Z" fill="#f6d46a" stroke="#8a5f0c" stroke-width="3" stroke-linejoin="round"/><rect x="6" y="36" width="52" height="6" rx="2.5" fill="#d9a63a" stroke="#8a5f0c" stroke-width="3"/><circle cx="32" cy="12" r="3.2" fill="#c8102e"/><circle cx="6" cy="14" r="2.6" fill="#c8102e"/><circle cx="58" cy="14" r="2.6" fill="#c8102e"/></svg>':'')+'</span>'}).join('');
      var par=el.parentElement;if(!par)return;
      var pcs=getComputedStyle(par);
      var avail=(par.clientWidth-parseFloat(pcs.paddingLeft)-parseFloat(pcs.paddingRight))*0.94;
      if(!(avail>40))return;
      var all=[].slice.call(el.querySelectorAll('.meta-chip'));
      var fs=parseFloat(getComputedStyle(el).fontSize)||20,i,tries=0;
      el.style.cssText='flex-direction:row;width:max-content !important;max-width:none !important;justify-content:flex-start';
      function widths(){return all.map(function(c){return c.offsetWidth})}
      var w=widths(),mx=Math.max.apply(null,w);
      while(mx>avail&&tries<6){fs*=avail/mx*0.98;el.style.fontSize=fs+'px';w=widths();mx=Math.max.apply(null,w);tries++}
      var gap=fs*0.5,rows=[],cur=[],cw=0;
      all.forEach(function(c,k){
        if(cur.length&&cw+gap+w[k]>avail){rows.push(cur);cur=[];cw=0}
        cur.push(c);cw+=(cur.length>1?gap:0)+w[k];
      });
      rows.push(cur);
      el.style.flexDirection='';el.style.width='';el.style.maxWidth='';el.style.justifyContent='';
      el.innerHTML='';
      rows.forEach(function(r){var d=document.createElement('div');d.className='meta-row';r.forEach(function(c){d.appendChild(c)});el.appendChild(d)});
    });
  }
  window.__itvAfterRender=function(el){var r=el||document.getElementById('poster');if(r&&r.querySelectorAll)chips(r)};

  /* حماية التحميل: أي سطر واحد يتثبّت (nowrap) قبل التصوير، فمايتكسرش لو قياس الخط اختلف شوية */
  function freezeLines(root){
    root.querySelectorAll('p,h2,small,strong,.pname,.role').forEach(function(el){
      if(el.closest('[data-export="omit"]'))return;
      var cs=getComputedStyle(el),lh=parseFloat(cs.lineHeight)||parseFloat(cs.fontSize)*1.3;
      if(el.clientWidth>0&&el.scrollHeight<=lh*1.7)el.style.whiteSpace='nowrap';
    });
  }
  var _dtb=window.domToBlob;
  if(typeof _dtb==='function'&&!_dtb.__frozen){
    window.domToBlob=function(node){try{freezeLines(node)}catch(e){}return _dtb.apply(this,arguments)};
    window.domToBlob.__frozen=true;
  }
  try{renderPoster()}catch(e){console.warn(e)}
})();
