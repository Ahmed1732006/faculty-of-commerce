
const ASSETS = {
 campus: 'assets/images/campus.jpg',
 books: 'assets/images/books.png',
 logo: 'assets/images/university-logo.png',
 professor: 'assets/images/professor.webp',
 professorFemale: 'assets/images/professor-female.webp',
 megaphone: 'assets/images/megaphone.webp',
 book: 'assets/images/subject-book.webp',
 scene: 'assets/images/announcement-scene.webp',
 notebookBg: 'assets/images/design-09-notebook-clean.png'
};
document.getElementById('brandLogo').src=ASSETS.logo;
const DESIGN_INFO={
 1:{name:'الديوان',tag:'النسخة الملكية',hint:'تطوير فاخر للنموذج المرجعي: إطار ذهبي، شريط الإعلان، وحرم الجامعة مع الكتب.'},
 2:{name:'الوثيقة',tag:'خطاب العميد',hint:'ورقة رسمية تحريرية، هادئة وكثيرة الهواء، كأنها صادرة عن مكتب العميد.'},
 3:{name:'الرخام',tag:'ليل ذهبي',hint:'تكوين ليلي واسع الخط، ما زال يحمل صورة الحرم والكتب كطبيعة صامتة.'},
 4:{name:'الحرم',tag:'صورة الجامعة',hint:'إعلان حملات على صورة حقيقية لحرم جامعة المنوفية.'},
 5:{name:'الختم',tag:'قرار أكاديمي',hint:'ختم دائري وتكوين مركزي رسمي، أقرب إلى وثيقة معتمدة.'},
 6:{name:'المفكرة',tag:'إعلان تصويري',hint:'مفكرة حلزونية بتكوين تصويري قريب من المرجع: ميجافون وكتب، عنوان واضح، وأقسام التاريخ والوقت والفرقة في شريط واحد.'},
 7:{name:'الطيف',tag:'زجاج تفاعلي',hint:'تكوين مستقبلي بطبقات زجاجية شفافة ومدارات مضيئة، مع بيانات موزعة كلوحة معلومات.'},
 8:{name:'المسودة',tag:'كولاج ورقي',hint:'ملصق ورقي تجريبي بطبقات ممزقة ودبابيس وملاحظات، كلوحة تحريرية مصنوعة يدويًا.'},
 9:{name:'الدفتر',tag:'كولاج مكتبي',hint:'دفتر حلزوني واقعي على مكتب بنفسجي: عنوان الامتحان ونوعه، اسم المادة، شارات الفرقة والشعبة والنظام، بطاقة الأساتذة، والتاريخ والوقت أسفل الصفحة.'},
 10:{name:'المفكرة',tag:'لوحة ثلاثية الأبعاد',hint:'مفكرة بنفسجية ثلاثية الأبعاد، مع شارة Quiz ذهبية وبيانات مستقلة للمستوى والشعبة والبرنامج ومساحة مرنة لأسماء الأساتذة.'},
 11:{name:'الظرف الأكاديمي',tag:'كولاج ورقي كلاسيكي',hint:'ورقة كرافت وختم شمعي، شارة مستقلة لنوع الاختبار، وبطاقات واضحة للمستوى والشعبة ونظام الدراسة مع أسماء أساتذة متعددة.'},
 12:{name:"المسودة",tag:"كولاج ورقي",hint:"ملصق ورقي تجريبي بطبقات ممزقة ودبابيس وملاحظات، كلوحة تحريرية مصنوعة يدويًا."},
 13:{name:"دفتر الأفكار",tag:"اسكتش أكاديمي",hint:"دفتر حلزوني أبيض مع لمبة وأقلام وتحديدات مرسومة يدويًا."},
 14:{name:"المفكرة البنفسجية",tag:"تقويم حلزوني",hint:"دفتر تقويم بنفسجي بحلقات علوية وتوزيع واضح للتاريخ والوقت."},
 15:{name:"المكتب",tag:"دفء المكتبة",hint:"تكوين مكتبي دافئ وورقة إعلانية رئيسية وتفاصيل واضحة."},
 16:{name:"المفكرة",tag:"تقويم تحريري",hint:"ملصق مفكرة بتكوين تقويمي وطبقات ورقية."},
 17:{name:"الباوهاوس",tag:"هندسة جريئة",hint:"تكوين هندسي جريء بكتل ملوّنة وخطوط حادة وتراتب واضح للمعلومات."},
 18:{name:"دفتر المحاضرة",tag:"ملاحظات يدوية",hint:"دفتر محاضرات بخطوط هامشية وملاحظات ومشابك."},
 19:{name:"المدار",tag:"طبقات متدفقة",hint:"طبقات منحنية وأشكال سائلة مع لوحة معلومات متوازنة."},
 20:{name:"الرواق",tag:"قوس معماري",hint:"تكوين معماري هادئ مستوحى من الأقواس وقاعات الجامعة."},
 21:{name:"الجريدة",tag:"صفحة افتتاحية",hint:"تصميم صحيفة تحريرية بهرم طباعي واضح."},
};
const FORMATS={sq:{w:1200,h:1200,k:1.3,kmax:2.2,s:2,name:'مربع',maxw:760}};
const BLANK='data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';
function booksSrc(){return curFmt.w===1500?ASSETS.books:BLANK}
const DAYS=['السبت','الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة'];
const sampleDraft={format:'sq',design:11,title:'امتحان أعمال السنة',examType:'quiz1',customExam:'',subject:'مبادئ إدارة الأعمال',level:'1',customLevel:'',section:'ar',customSection:'',system:'credit',customSystem:'',bis:false,day:'الأربعاء',date:'2026-11-11',showDate:true,showTime:true,hour:'9',minute:'00',period:'am',professor:'أ.د. شوقي الصباغ',gender:'male',extraProfs:[]};
const emptyDraft={...sampleDraft,title:'',examType:'none',customExam:'',subject:'',level:'',customLevel:'',section:'',customSection:'',system:'',customSystem:'',bis:false,day:'',date:'',showDate:true,showTime:true,hour:'',minute:'00',period:'am',professor:''};
let draft={...emptyDraft};
let curFmt=FORMATS[draft.format];
const poster=document.getElementById('poster');
const statusEl=document.getElementById('status');
const stage=document.getElementById('stage');
const stageScale=document.getElementById('stageScale');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function headlineSize(title,tag){const n=title.length+tag.length;return Math.round((n>48?28:n>36?32:n>26?36:42)*curFmt.k)}
function subjectSize(text,base){const n=[...String(text)].length;const scale=n>48?.48:n>38?.56:n>30?.66:n>22?.78:n>16?.88:1;return Math.max(24,Math.round(base*scale*curFmt.k))}
function examTag(){return ({quiz1:'Quiz 1',quiz2:'Quiz 2',quiz3:'Quiz 3',midterm:'Midterm',custom:draft.customExam.trim(),none:''})[draft.examType]||''}
function levelLabel(){if(draft.level==='custom')return draft.customLevel.trim();return ({'1':'المستوى الأول','2':'المستوى الثاني','3':'المستوى الثالث','4':'المستوى الرابع'})[draft.level]||''}
function sectionLabel(){return draft.section==='ar'?'شعبة عربي':draft.section==='en'?'شعبة إنجليزي':draft.section==='custom'?draft.customSection.trim():''}
function systemLabel(){return draft.system==='credit'?'نظام الساعات المعتمدة':draft.system==='bis'?'برنامج BIS':draft.system==='old'?'اللائحة القديمة':draft.system==='custom'?draft.customSystem.trim():''}
/* يشيل كلمة العنوان (المستوى/الفرقة/الشعبة/النظام/البرنامج) من بداية القيمة، عشان ما تتكرر جنب العنوان */
function stripLbl(v,kind){const P={level:'المستوى|مستوى|الفرقة|فرقة',section:'الشعبة|شعبة',system:'نظام الدراسة|النظام|نظام|البرنامج|برنامج'};const o=String(v||'').trim();const r=o.replace(new RegExp('^(?:'+P[kind]+')\\s*[:：\\-–]?\\s*'),'').trim();return r||o}
function metaLine(){const a=[levelLabel(),sectionLabel(),systemLabel()];if(draft.bis&&draft.system!=='bis')a.push('BIS');return a.filter(Boolean).join('  ·  ')}
function formatDate(iso){if(!iso)return '';const [y,m,d]=iso.split('-');return y&&m&&d?`${Number(d)}/${Number(m)}/${y}`:''}
const MAX_EXTRA_PROFS=3;
function profList(){const a=[{g:draft.gender==='female'?'female':'male',n:String(draft.professor||'').trim()}];(Array.isArray(draft.extraProfs)?draft.extraProfs:[]).slice(0,MAX_EXTRA_PROFS).forEach(x=>{if(x&&typeof x==='object')a.push({g:x.g==='female'?'female':'male',n:String(x.n||'').trim()})});return a}
function namedProfs(){return profList().filter(x=>x.n)}
function profGenders(){const l=namedProfs(),src=l.length?l:profList();return {m:src.some(x=>x.g==='male'),f:src.some(x=>x.g==='female')}}
function professorRole(){const l=namedProfs();if(l.length<2){const g=l.length?l[0].g:(draft.gender==='female'?'female':'male');return g==='female'?'أستاذة المادة':'أستاذ المادة'}return l.every(x=>x.g==='female')?'أستاذات المادة':'أساتذة المادة'}
function timeParts(){if(!draft.showTime||draft.hour==null||String(draft.hour).trim()==='')return null;const hour=String(Math.min(12,Math.max(1,Number(draft.hour))));const minute=String(Math.min(59,Math.max(0,Number(draft.minute)||0))).padStart(2,'0');return {clock:`${hour}:${minute}`,period:draft.period==='am'?'صباحًا':'مساءً'}}
function icon(kind){
 const icons={
  megaphone:`<img class="mega asset-icon" src="${ASSETS.megaphone}" alt="">`,
  book:`<img class="mini-icon subject-emblem asset-icon" src="${ASSETS.book}" alt="">`, 
  calendar:`<svg class="mini-icon" viewBox="0 0 64 64" aria-hidden="true"><rect x="4" y="4" width="56" height="56" rx="16" fill="#10284a" stroke="#e0c27a" stroke-width="2"/><rect x="16" y="18" width="32" height="28" rx="4" fill="#f6edd8"/><path d="M16 28h32" stroke="#10284a" stroke-width="2"/><path d="M24 16v6M40 16v6" stroke="#f6edd8" stroke-width="2.4" stroke-linecap="round"/><circle cx="26" cy="36" r="2" fill="#9d1c2c"/><circle cx="32" cy="36" r="2" fill="#10284a"/><circle cx="38" cy="36" r="2" fill="#10284a"/></svg>`,
  clock:`<svg class="mini-icon" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="28" fill="#10284a" stroke="#e0c27a" stroke-width="2"/><circle cx="32" cy="32" r="16" fill="none" stroke="#f6edd8" stroke-width="2"/><path d="M32 22v11l7 4" stroke="#f6edd8" stroke-width="2.4" fill="none" stroke-linecap="round"/></svg>`
 };
 return icons[kind]||'';
}
function personBadge(tone){
 const one=female=>`<img class="badge professor-avatar" src="${female?ASSETS.professorFemale:ASSETS.professor}" alt="${female?'الأستاذة':'الأستاذ'}">`;
 const g=profGenders();
 if(g.m&&g.f)return `<span class="pbadges" style="display:inline-flex;align-items:center;gap:4px;flex:0 0 auto">${one(false)}${one(true)}</span>`;
 return one(g.f&&!g.m);
}
function headline(cls){const title=draft.title.trim(),tag=examTag();if(!title&&!tag)return '';return `<div class="${cls}"><p style="font-size:${headlineSize(title,tag)}px">${title?`<span>${esc(title)}</span>`:''}${tag?`<span class="exam-tag exam-${draft.examType}" dir="ltr">${title?' ':''}( ${esc(tag)} )</span>`:''}</p></div>`}
function subjectBlock(cls,base,withBook=false){const subject=draft.subject.trim()||'اسم المادة';return `<div class="${cls}" ${draft.subject.trim()?'':'data-export="omit"'}>${withBook?icon('book'):''}<h2 class="display" style="font-size:${subjectSize(subject,base)}px">${esc(subject)}</h2></div>`}
function whenRow(variant){const day=draft.day.trim(),dateText=formatDate(draft.date),time=timeParts();const hasDate=!!(draft.showDate&&(day||dateText)),hasTime=!!time;if(!hasDate&&!hasTime)return '';return `<div class="${variant}-when ${hasDate&&hasTime?'is-split':'is-single'}">${hasDate?`<div class="${variant}-card">${icon('calendar')}<div class="when-copy">${day?`<small>يوم ${esc(day)}</small>`:''}${dateText?`<strong dir="ltr" class="date-num">${dateText}</strong>`:''}</div></div>`:''}${hasTime?`<div class="${variant}-card">${icon('clock')}<div class="when-copy"><small>الساعة</small><strong class="time-strong"><span dir="ltr">${time.clock}</span><span class="period">${time.period}</span></strong></div></div>`:''}</div>`}
function professor(cls,tone){const nl=namedProfs(),p=nl.map(x=>x.n).join(' - ');const pHtml=nl.map((x,i)=>`<span style="white-space:nowrap">${esc(x.n)}${i<nl.length-1?' -':''}</span>`).join(' ');return `<div class="${cls}" ${p?'':'data-export="omit"'}>${personBadge(tone)}<p${namedProfs().length>=3?' data-wrap="1"':''}>${p?`<span class="role">${professorRole()}</span><span> : </span><span class="pname">${nl.length>1?pHtml:esc(p)}</span>`:`<span class="ghost-inline">اسم أستاذ المادة</span>`}</p></div>`}
function corners(){return `<i class="corner c-tr"></i><i class="corner c-tl"></i><i class="corner c-br"></i><i class="corner c-bl"></i>`}
function cleanSubject(cls,base){const value=String(draft.subject||'').trim();if(!value)return '';return `<div class="${cls}"><h2 class="display" style="font-size:${subjectSize(value,base)}px">${esc(value)}</h2></div>`}
function cleanMeta(cls){const values=[['المستوى',stripLbl(levelLabel(),'level')],['الشعبة',stripLbl(sectionLabel(),'section')],['النظام',stripLbl(systemLabel(),'system')]];if(draft.bis&&draft.system!=='bis')values.push(['برنامج إضافي','BIS']);const visible=values.filter(x=>x[1]);if(!visible.length)return '';return `<div class="${cls}" data-chips="1">${visible.map(([label,value])=>`<div class="meta-unit"><small>${label}</small><strong>${esc(value)}</strong></div>`).join('')}</div>`}
function cleanSchedule(cls){const day=draft.day.trim(),dateText=formatDate(draft.date),time=timeParts();const hasDate=!!(draft.showDate&&(day||dateText));const items=[];if(hasDate)items.push(`<div class="schedule-unit"><span class="schedule-symbol">▦</span><div><small>موعد الإعلان</small><strong>${day?`يوم ${esc(day)}`:''}${day&&dateText?' · ':''}${dateText?`<bdi dir="ltr">${dateText}</bdi>`:''}</strong></div></div>`);if(time)items.push(`<div class="schedule-unit"><span class="schedule-symbol">◷</span><div><small>التوقيت</small><strong><bdi dir="ltr">${time.clock}</bdi> ${time.period}</strong></div></div>`);return items.length?`<div class="${cls}">${items.join('')}</div>`:''}
function cleanProfessor(cls){const nl=namedProfs();if(!nl.length)return '';const names=nl.map(x=>esc(x.n)).join(' <i>—</i> ');return `<div class="${cls}"><div class="d-prof-avatar">${personBadge('')}</div><div class="d-prof-text"><small>${esc(professorRole())}</small><strong>${names}</strong></div></div>`}
function brandLine(cls=''){return `<div class="${cls} brand-line"><img src="${ASSETS.logo}" alt=""><div><strong>كلية التجارة</strong><span>جامعة المنوفية · Menoufia University</span></div></div>`}
function design6Academic(){
 const level=levelLabel().trim();
 const group=level.replace(/^المستوى\s*/,'').replace(/^الفرقة\s*/,'').replace(/الأول$/,'الأولى').replace(/الثاني$/,'الثانية').replace(/الثالث$/,'الثالثة').replace(/الرابع$/,'الرابعة');
 const section=sectionLabel().replace(/^شعبة\s*/,'').trim();
 const system=systemLabel().replace(/^نظام\s*/,'').replace(/^برنامج\s*/,'').trim();
 const special=draft.level==='3'&&draft.section==='ar'&&draft.system==='credit'&&!draft.bis;
 const academic=[];
 if(level) academic.push(`<div class="d6-data-chip d6-level-chip"><small>الفرقة</small><strong>${esc(group)}</strong></div>`);
 if(section) academic.push(`<div class="d6-data-chip d6-section-chip"><small>الشعبة</small><strong>${esc(section)}</strong></div>`);
 if(system) academic.push(`<div class="d6-data-chip d6-system-chip"><small>البرنامج</small><strong>${esc(system)}</strong></div>`);
 if(draft.bis&&draft.system!=='bis') academic.push(`<div class="d6-data-chip d6-bis-chip"><small>إضافة</small><strong>BIS</strong></div>`);
 if(!academic.length)return '';
 return `<section class="d6-academic-strip${special?' is-special':''}" aria-label="بيانات الفرقة والشعبة والبرنامج">
  ${special?'<span class="d6-special-tag">✦ مسار مميز ✦</span>':''}
  <div class="d6-academic-list">${academic.join('')}</div>
 </section>`;
}
function design6Schedule(){
 const cells=[];
 const time=timeParts();
 if(time){
  const period=draft.period==='am'?'ص':'م';
  cells.push(`<div class="d6-cell"><svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="26"/><path d="M32 15v18l12 7"/></svg><small>الوقت</small><strong dir="ltr">${time.clock} ${period}</strong></div>`);
 }
 const day=draft.day.trim(),dateText=formatDate(draft.date);
 if(draft.showDate&&(day||dateText)){
  const shortDate=draft.date?`${Number(draft.date.split('-')[2])} / ${Number(draft.date.split('-')[1])}`:dateText;
  cells.push(`<div class="d6-cell"><svg viewBox="0 0 64 64" aria-hidden="true"><rect x="7" y="11" width="50" height="46" rx="5"/><path d="M19 6v12M45 6v12M7 24h50M18 34h7M31 34h7M44 34h4M18 45h7M31 45h7M44 45h4"/></svg><small>التاريخ</small>${day?`<span class="d6-day">${esc(day)}</span>`:''}${shortDate?`<strong dir="ltr">${shortDate}</strong>`:''}</div>`);
 }
 return cells.length?`<section class="d6-schedule" style="--d6-columns:${cells.length}" aria-label="بيانات الموعد">${cells.join('')}</section>`:'';
}
function design6Professor(){
 const nl=namedProfs();if(!nl.length)return '';
 const count=nl.length;
 const avatarSize=count>=4?42:count===3?52:count===2?66:84;
 const longestName=Math.max(0,...nl.map(x=>[...x.n].length));
 const baseNameSize=count>=4?18:count===3?21:count===2?25:30;
 const nameSize=Math.round(baseNameSize*(longestName>27?.78:longestName>23?.86:longestName>19?.93:1));
 const gap=count>=3?4:6;
 const reserved=(avatarSize*count)+(gap*(count-1))+24;
 const portraits=nl.map(x=>`<img class="d6-prof-portrait" src="${x.g==='female'?ASSETS.professorFemale:ASSETS.professor}" alt="${x.g==='female'?'الأستاذة':'الأستاذ'}">`).join('');
 const names=nl.map(x=>`<span>${esc(x.n)}</span>`).join('');
 return `<div class="d6-prof" style="--d6-prof-count:${count};--d6-avatar-size:${avatarSize}px;--d6-name-size:${nameSize}px;--d6-prof-gap:${gap}px;--d6-prof-reserved:${reserved}px">
  <div class="d6-prof-copy"><small>${esc(professorRole())}</small><strong class="d6-prof-names">${names}</strong></div>
  <div class="d6-prof-avatars" aria-label="صور هيئة التدريس">${portraits}</div>
 </div>`;
}
function design6(){
 const tag=examTag();
 const title=draft.title.trim();
 const examClass=draft.examType==='midterm'?'midterm':draft.examType.indexOf('quiz')===0?'quiz':draft.examType==='custom'?'custom':'other';
 return `<div class="design-root d6">
  <div class="d6-header">
   <div class="d6-college-mark"><img src="${ASSETS.logo}" alt="شعار كلية التجارة"></div>
   <div class="d6-announcement"><svg viewBox="0 0 64 64" aria-hidden="true"><path d="M7 25h13l29-13v40L20 39H7z"/><path d="M20 39l7 17h12L29 42"/><path d="M55 22l5-6M55 42l5 6M58 32h5"/></svg><span>إعلان هام</span></div>
  </div>
  <section class="d6-copy">
   ${cleanSubject('d6-subject',62)}
   ${title||tag?`<div class="d6-exam-line">${title?`<span class="d6-exam-title">${esc(title)}</span>`:''}${tag?`<bdi class="d6-exam-tag d6-exam-${examClass}" dir="ltr">${esc(tag)}</bdi>`:''}</div>`:''}
   <i class="d6-gold-underline"></i>
  </section>
  ${design6Academic()}
  ${design6Professor()}
  ${design6Schedule()}
 </div>`;
}
function design7(){return `<div class="design-root d7"><div class="d7-grid"></div><div class="d7-orbit d7-orbit-a"></div><div class="d7-orbit d7-orbit-b"></div><header class="d7-head">${brandLine('d7-brand')}<span class="d7-live"><i></i> ACADEMIC SYSTEM</span></header><div class="d7-main"><section class="d7-panel"><div class="d7-panel-top"><span>UNIVERSITY ANNOUNCEMENT</span><b>07</b></div><p class="d7-alert">إعلان هام</p>${headline('d7-title')}${cleanSubject('d7-subject',68)}${cleanMeta('d7-meta')}</section><div class="d7-object"><img src="assets/designs/design-07-glass-orbit.svg" alt="مجسم زجاجي ثلاثي الأبعاد"><span class="d7-node d7-node-a"></span><span class="d7-node d7-node-b"></span></div></div><div class="d7-bottom">${cleanSchedule('d7-schedule')}${cleanProfessor('d7-prof')}</div><footer class="d7-foot"><span>MENOUFIA UNIVERSITY</span><span dir="ltr">FACULTY / COMMERCE / 07</span></footer></div>`}
function design8(){return `<div class="design-root d8"><div class="d8-paper-shadow"></div><div class="d8-sheet"><header class="d8-head">${brandLine('d8-brand')}<span class="d8-number">08</span></header><div class="d8-intro"><span class="d8-tape">إعلان هام</span><span class="d8-note" dir="ltr">NOTICE / NO. 08</span></div>${headline('d8-title')}${cleanSubject('d8-subject',70)}<div class="d8-lower"><div class="d8-left-art"><img src="assets/designs/design-08-paper-tools.svg" alt="أدوات مكتبية وطبقات ورقية ثلاثية الأبعاد"><span class="d8-pin"></span></div><div class="d8-details">${cleanMeta('d8-meta')}${cleanSchedule('d8-schedule')}${cleanProfessor('d8-prof')}</div></div><footer class="d8-foot"><span>كلية التجارة — جامعة المنوفية</span><span>08 / 10</span></footer></div></div>`}
const CROWN_SVG='<svg class="crown" viewBox="0 0 64 44" aria-hidden="true" focusable="false"><path d="M6 36 L2 10 L18 22 L32 4 L46 22 L62 10 L58 36 Z" fill="#f6d46a" stroke="#8a5f0c" stroke-width="3" stroke-linejoin="round"/><rect x="6" y="36" width="52" height="6" rx="2.5" fill="#d9a63a" stroke="#8a5f0c" stroke-width="3"/><circle cx="32" cy="12" r="3.2" fill="#c8102e"/><circle cx="6" cy="14" r="2.6" fill="#c8102e"/><circle cx="58" cy="14" r="2.6" fill="#c8102e"/></svg>';
function isGoldL3(){return draft.level==='3'&&draft.section==='ar'&&draft.system==='credit'&&!draft.bis}
function d9GroupLabel(){
 if(draft.level==='custom')return draft.customLevel.trim();
 const o={'1':'الأولى','2':'الثانية','3':'الثالثة','4':'الرابعة'}[draft.level];
 return o?'الفرقة '+o:'';
}
function d9Avatars(){
 const nl=namedProfs();
 const list=nl.length?nl.slice(0,4):[{g:draft.gender==='female'?'female':'male'}];
 const cls=list.length===1?'one':list.length===2?'two':'many';
 return `<div class="d9x-people ${cls}">${list.map(x=>`<img src="${x.g==='female'?ASSETS.professorFemale:ASSETS.professor}" alt="">`).join('')}</div>`;
}
function design9(){
 const subject=draft.subject.trim();
 const people=namedProfs();
 const title=draft.title.trim(),tag=examTag();
 const intro=(title||tag)
  ?`${title?`<span class="d9x-exam-title">${esc(title)}</span>`:''}${tag?`<bdi class="d9x-tag d9x-tag-${draft.examType}" dir="ltr">${esc(tag)}</bdi>`:''}`
  :`<span class="d9x-exam-title">امتحان</span>`;
 const chips=[];
 const grp=d9GroupLabel();
 if(grp){const lv=draft.level&&draft.level!=='custom'?draft.level:'x';const gold=isGoldL3();chips.push(`<span class="d9x-chip d9x-lv d9x-lv${lv}${lv==='3'&&!gold?'b':''}${gold?' gold':''}">${esc(grp)}${gold?CROWN_SVG:''}</span>`)}
 if(sectionLabel())chips.push(`<span class="d9x-chip d9x-sec">${esc(sectionLabel())}</span>`);
 if(systemLabel())chips.push(`<span class="d9x-chip d9x-sys">${esc(systemLabel())}</span>`);
 if(draft.bis&&draft.system!=='bis')chips.push(`<span class="d9x-chip d9x-sys">BIS</span>`);
 const time=timeParts(),day=draft.day.trim(),dt=formatDate(draft.date);
 const hasDate=!!(draft.showDate&&(day||dt));
 const cells=[];
 if(hasDate)cells.push(`<div class="d9x-cell"><svg viewBox="0 0 64 64" aria-hidden="true"><rect x="7" y="10" width="50" height="47" rx="6"/><path d="M19 5v12M45 5v12M8 23h48M18 33h7M30 33h7M42 33h5M18 44h7M30 44h7"/></svg><small>${day?'يوم '+esc(day):'التاريخ'}</small>${dt?`<strong dir="ltr">${dt}</strong>`:''}</div>`);
 if(time)cells.push(`<div class="d9x-cell"><svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="26"/><path d="M32 16v17l12 7"/></svg><small>الساعة</small><strong><bdi dir="ltr">${time.clock}</bdi> ${draft.period==='pm'?'م':'ص'}</strong></div>`);
 const roleTxt=professorRole();
 return `<div class="design-root d9 d9x">
  <img class="d9x-bg" src="${ASSETS.notebookBg}" alt="دفتر حلزوني على مكتب وأدوات دراسية">
  <div class="d9x-brand"><b>كلية التجارة</b><small>جامعة المنوفية</small></div>
  <div class="d9x-faculty-logo" aria-label="شعار كلية التجارة"><img src="${ASSETS.logo}" alt="شعار كلية التجارة"></div>
  <div class="d9x-university" aria-label="جامعة المنوفية"><strong>جامعة المنوفية</strong><span dir="ltr">Menoufia University</span></div>
  <div class="d9x-photo">${d9Avatars()}</div>
  <img class="d9x-clip" src="${ASSETS.notebookBg}" alt="">
  <div class="d9x-intro" data-fit="1">${intro}</div>
  <div class="d9x-subject-wrap"><small class="d9x-pre">في مادة</small><div class="d9x-subject" data-fit="1" ${subject?'':'data-export="omit"'}>${esc(subject||'اسم المادة')}</div></div>
  <svg class="d9x-brush" viewBox="0 0 440 44" aria-hidden="true"><path d="M6 30C90 12 250 34 432 8" fill="none" stroke="#7438ae" stroke-width="11" stroke-linecap="round"/><path d="M60 40C160 28 280 36 392 22" fill="none" stroke="#8d4cc4" stroke-width="5" stroke-linecap="round" opacity=".8"/></svg>
  ${chips.length?`<div class="d9x-chips" data-fit="1">${chips.join('')}</div>`:''}
  ${people.length?`<div class="d9x-tape"><small>${esc(roleTxt)}</small><strong data-fit="1">${people.map(x=>esc(x.n)).join(' — ')}</strong></div>`:''}
  ${cells.length?`<div class="d9x-info ${cells.length===1?'single':''}">${cells.join('')}</div>`:''}
 </div>`
}
function design10(){
 const day=draft.day.trim(),dateText=formatDate(draft.date),time=timeParts();
 const exactHonorsCombo=draft.level==='3'&&draft.section==='ar'&&draft.system==='credit'&&!draft.bis;
 const compactLevel=stripLbl(levelLabel(),'level');
 const compactSection=stripLbl(sectionLabel(),'section');
 const metaRows=[
  {label:'المستوى',value:compactLevel,key:'level',honored:exactHonorsCombo},
  {label:'الشعبة',value:compactSection,key:'section'},
  {label:'البرنامج',value:draft.system==='bis'?'BIS':stripLbl(systemLabel(),'system'),key:'program'},
 ];
 if(draft.bis&&draft.system!=='bis')metaRows.push({label:'برنامج إضافي',value:'BIS',key:'extra'});
 const visibleMeta=metaRows.filter(x=>x.value);
 const cells=[];
 if(visibleMeta.length){
  const rows=visibleMeta.map(row=>{
   const value=row.honored
    ? `<strong class="d10-honored-level"><svg class="d10-crown" viewBox="0 0 64 44" aria-hidden="true"><path d="M6 35 3 10l15 12L32 4l14 18L61 10l-3 25Z" fill="#F5D56B" stroke="#94651B" stroke-width="3" stroke-linejoin="round"/><rect x="7" y="35" width="50" height="6" rx="2.5" fill="#D8A43A" stroke="#94651B" stroke-width="2.5"/><circle cx="32" cy="12" r="3" fill="#A51F35"/><circle cx="5" cy="13" r="2.4" fill="#A51F35"/><circle cx="59" cy="13" r="2.4" fill="#A51F35"/></svg><span>${esc(row.value)}</span></strong>`
    : `<strong>${esc(row.value)}</strong>`;
   return `<div class="d10-meta-row${row.honored?' d10-meta-honored':''}"><small>${esc(row.label)}</small>${value}</div>`;
  }).join('');
  cells.push(`<div class="d10-info-cell d10-info-group"><div class="d10-meta-stack">${rows}</div></div>`);
 }
 if(time)cells.push(`<div class="d10-info-cell d10-info-time"><svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="25"/><path d="M32 17v16l11 7"/></svg><small>الوقت</small><strong><bdi dir="ltr">${time.clock}</bdi> ${time.period}</strong></div>`);
 if(draft.showDate&&(day||dateText))cells.push(`<div class="d10-info-cell d10-info-date"><svg viewBox="0 0 64 64" aria-hidden="true"><rect x="7" y="10" width="50" height="47" rx="7"/><path d="M19 6v10M45 6v10M7 23h50M19 33h7M36 33h7M19 43h7M36 43h7"/></svg><small>التاريخ</small><strong>${day?`يوم ${esc(day)}`:''}${day&&dateText?' · ':''}${dateText?`<bdi dir="ltr">${dateText}</bdi>`:''}</strong></div>`);
 const profs=namedProfs();
 const genders=profGenders();
 const profCount=Math.max(1,profs.length);
 const profClass=genders.m&&genders.f?'mixed':genders.f?'female':'male';
 const avatar=genders.m&&genders.f
  ? `<span class="d10-avatar-pair"><img src="${ASSETS.professor}" alt="أستاذ"><img src="${ASSETS.professorFemale}" alt="أستاذة"></span>`
  : `<img class="d10-avatar-single" src="${genders.f?ASSETS.professorFemale:ASSETS.professor}" alt="${genders.f?'الأستاذة':'الأستاذ'}">`;
 const professorNames=profs.length
  ? profs.map(x=>`<span class="d10-prof-name">${esc(x.n)}</span>`).join('')
  : `<span class="d10-prof-name d10-prof-placeholder">اسم ${genders.f?'الأستاذة':'الأستاذ'}</span>`;
 const professor=`<div class="d10-professor d10-prof-count-${profCount} d10-prof-${profClass}"><span class="d10-person-icon">${avatar}</span><div class="d10-prof-copy"><small>${esc(professorRole())}</small><div class="d10-prof-names">${professorNames}</div></div></div>`;
 const titleHtml=headline('d10-title')||'<div class="d10-title"><p>محاضرة / امتحان</p></div>';
 const subjectValue=String(draft.subject||'').trim()||'اسم المادة';
 const subjectHtml=`<div class="d10-subject"><h2 class="display" style="font-size:${subjectSize(subjectValue,54)}px">${esc(subjectValue)}</h2></div>`;
 return `<div class="design-root d10"><img class="d10-scene" src="assets/images/design-10-scene.webp" alt="مفكرة مكتبية بنفسجية ثلاثية الأبعاد"><img class="d10-logo" src="${ASSETS.logo}" alt="شعار كلية التجارة"><div class="d10-headline">${titleHtml}</div>${subjectHtml}<div class="d10-info d10-cols-${Math.max(1,cells.length)}">${cells.join('')}</div>${professor}</div>`
}
function design11ExamKind(){if(/^quiz/.test(draft.examType))return 'quiz';if(draft.examType==='midterm')return 'midterm';return 'custom'}
function design11ExamBadge(titleMode=false){const tag=examTag();if(!tag)return '';const kind=design11ExamKind();const kicker=kind==='quiz'?'اختبار قصير':kind==='midterm'?'اختبار منتصف الفصل':'نوع الاختبار';return `<span class="d11-exam-tag d11-exam-${kind}${titleMode?' d11-exam-title-mode':''}" dir="ltr"><small dir="rtl">${kicker}</small><b>${esc(tag)}</b></span>`}
function design11LevelValue(){if(draft.level==='custom')return stripLbl(draft.customLevel,'level');return ({'1':'الأول','2':'الثاني','3':'الثالث','4':'الرابع'})[draft.level]||''}
function design11SectionValue(){if(draft.section==='ar')return 'عربي';if(draft.section==='en')return 'إنجليزي';if(draft.section==='custom')return stripLbl(draft.customSection,'section');return ''}
function design11SystemValue(){if(draft.system==='credit')return 'الساعات المعتمدة';if(draft.system==='bis')return 'BIS';if(draft.system==='old')return 'اللائحة القديمة';if(draft.system==='custom')return stripLbl(draft.customSystem,'system');return ''}
function design11Track(){const level=design11LevelValue(),section=design11SectionValue(),system=design11SystemValue();const special=draft.level==='3'&&draft.section==='ar'&&draft.system==='credit'&&!draft.bis;const tiles=[];if(level)tiles.push(`<div class="d11-track-item d11-track-level"><small>المستوى</small><strong>${esc(level)}</strong></div>`);if(section)tiles.push(`<div class="d11-track-item d11-track-section"><small>الشعبة</small><strong>${esc(section)}</strong></div>`);if(system)tiles.push(`<div class="d11-track-item d11-track-system"><small>${draft.system==='bis'?'البرنامج':'نظام الدراسة'}</small><strong>${esc(system)}${draft.bis&&draft.system!=='bis'?'<em>+ BIS</em>':''}</strong></div>`);if(!tiles.length)return '';const summary=[level?`المستوى ${level}`:'',section?`شعبة ${section}`:'',system?`${draft.system==='bis'?'برنامج':'نظام'} ${system}`:'',draft.bis&&draft.system!=='bis'?'BIS':''].filter(Boolean).join('  ·  ');return `<div class="d11-track-wrap${special?' d11-has-special':''}"><div class="d11-track-ribbon"><span>${esc(summary)}</span>${special?'<b class="d11-special-badge">مسار مميز</b>':''}</div><div class="d11-track">${tiles.join('')}</div></div>`}
function design11Professors(){const list=namedProfs();if(!list.length)return '';const count=list.length;const rows=list.map((x,i)=>`<div class="d11-prof-name d11-gender-${x.g}" dir="auto"><span class="d11-prof-dot"></span><b>${esc(x.n)}</b></div>`).join('');return `<div class="d11-professor"><div class="d11-prof-details"><div class="d-prof-avatar">${personBadge('')}</div><div class="d-prof-text d11-prof-text"><small>${esc(professorRole())}</small><div class="d11-prof-list" data-count="${count}">${rows}</div></div></div></div>`}
function design11Info(){const tm=timeParts(),day=draft.day.trim(),dt=draft.date?(()=>{const a=draft.date.split('-');return a.length===3?`${a[2]} / ${a[1]} / ${a[0]}`:formatDate(draft.date)})():'';const hasDate=!!(draft.showDate&&(day||dt));const items=[];if(tm)items.push(`<div class="d11-info-unit d11-time"><svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="26"/><path d="M32 16v17l12 7"/></svg><small>الوقت</small><strong><bdi dir="ltr">${tm.clock}</bdi> ${tm.period}</strong></div>`);if(hasDate)items.push(`<div class="d11-info-unit d11-date"><svg viewBox="0 0 64 64" aria-hidden="true"><rect x="7" y="11" width="50" height="45" rx="5"/><path d="M19 5v13M45 5v13M7 24h50M18 34h5M30 34h5M42 34h5M18 44h5M30 44h5M42 44h5"/></svg><small>التاريخ</small><strong>${day?esc(day):''}${day&&dt?' · ':''}${dt?`<bdi dir="ltr">${esc(dt)}</bdi>`:''}</strong></div>`);return items.length?`<div class="d11-info">${items.join('')}</div>`:''}
function design11(){const subject=subjectBlock('d11-subject',68),title=draft.title.trim(),exam=design11ExamBadge(!title);const heading=title?`<p class="d11-exam-title">${esc(title)}</p>${design11ExamBadge()}`:exam;return `<div class="design-root d11"><img class="d11-scene" src="assets/images/design-11-scene.jpg" alt="مكتب خشبي وورق وظرف وقهوة"><img class="d11-paper" src="assets/images/design-11-paper.png" alt=""><div class="d11-pin"></div><div class="d11-left-clip"></div><header class="d11-heading"><p class="d11-announcement">إعلان</p><span class="d11-red-underline"></span><div class="d11-exam-row">${heading}</div></header><div class="d11-college-logo"><img src="${ASSETS.logo}" alt="شعار كلية التجارة جامعة المنوفية"></div>${subject}${design11Professors()}${design11Track()}${design11Info()}<div class="d11-envelope"></div><img class="d11-wax" src="assets/images/design-11-wax-seal.png" alt="ختم شمعي أكاديمي"></div>`}
function design1(){return `<div class="design-root d1"><img class="fill-photo" src="${ASSETS.campus}" alt=""><div class="d1-shade"></div><div class="d1-frame"><header class="d1-head"><div class="d1-brand"><p class="display d1-college">كلية التجارة</p><i class="d1-rule"></i><p class="d1-sub">جامعة المنوفية</p></div><img class="d1-logo" src="${ASSETS.logo}" alt="شعار كلية التجارة جامعة المنوفية"><div class="d1-brand"><p class="display d1-uni">جامعة المنوفية</p><i class="d1-rule"></i><p class="d1-latin" dir="ltr">Menoufia University</p></div></header><div class="d1-ribbon"><p class="display">إعلان هام</p>${icon('megaphone')}</div><div class="d1-body">${headline('d1-title')}${subjectBlock('d1-subject',54,true)}${metaLine()?`<p class="d1-meta">${esc(metaLine())}</p>`:''}${whenRow('d1')}${professor('d1-prof','light')}</div></div><img class="d1-books" src="${booksSrc()}" alt=""></div>`}
function design2(){return `<div class="design-root d2"><div class="d2-sheet"><header class="d2-head"><img src="${ASSETS.logo}" alt="شعار كلية التجارة جامعة المنوفية"><p class="d2-kicker" dir="ltr">Faculty of Commerce</p><h2 class="display">كلية التجارة</h2><p class="d2-uni">جامعة المنوفية<span dir="ltr">Menoufia University</span></p></header><div class="d2-photo"><img src="${ASSETS.campus}" alt=""><span>حرم جامعة المنوفية — شبين الكوم</span></div><p class="d2-alert display">إعلان هام</p>${headline('d2-title')}${subjectBlock('d2-subject',46)}${metaLine()?`<p class="d2-meta">${esc(metaLine())}</p>`:''}${whenRow('d2')}${professor('d2-prof','dark')}</div></div>`}
function design3(){return `<div class="design-root d3"><img class="fill-photo" src="${ASSETS.campus}" alt=""><div class="d3-shade"></div>${corners()}<header class="d3-top"><img src="${ASSETS.logo}" alt="شعار كلية التجارة جامعة المنوفية"><div><p class="display">كلية التجارة</p><p>جامعة المنوفية</p><p class="latin" dir="ltr">Menoufia University</p></div></header><div class="d3-copy"><p class="d3-alert">إعلان هام</p>${headline('d3-title')}${subjectBlock('d3-subject',60)}${metaLine()?`<p class="d3-meta">${esc(metaLine())}</p>`:''}${whenRow('d3')}${professor('d3-prof','light')}</div><img class="d3-books" src="${booksSrc()}" alt=""></div>`}
function design4(){return `<div class="design-root d4"><img class="fill-photo d4-photo" src="${ASSETS.campus}" alt=""><div class="d4-shade"></div><div class="d4-frame"></div><header class="d4-top"><div class="d4-brand"><p class="display">كلية التجارة</p><p>جامعة المنوفية</p></div><img src="${ASSETS.logo}" alt="شعار كلية التجارة جامعة المنوفية"><div class="d4-brand end"><p class="display">جامعة المنوفية</p><p dir="ltr">Menoufia University</p></div></header><div class="d4-stack"><div class="d4-alert"><p class="display">إعلان هام</p>${icon('megaphone')}</div>${headline('d4-title')}${subjectBlock('d4-subject',56,true)}${metaLine()?`<p class="d4-meta">${esc(metaLine())}</p>`:''}${whenRow('d4')}${professor('d4-prof','light')}</div></div>`}
function design5(){return `<div class="design-root d5">${corners()}<div class="d5-inner"><div class="d5-seal"><img src="${ASSETS.logo}" alt="شعار كلية التجارة جامعة المنوفية"></div><p class="d5-faculty display">كلية التجارة</p><p class="d5-uni">جامعة المنوفية</p><p class="d5-latin" dir="ltr">Faculty of Commerce · Menoufia University</p><p class="d5-alert">إعلان هام</p>${headline('d5-title')}${subjectBlock('d5-subject',58)}${metaLine()?`<p class="d5-meta">${esc(metaLine())}</p>`:''}${whenRow('d5')}${professor('d5-prof','light')}</div></div>`}


/* Imported-template helpers. These are intentionally scoped to the new designs so the original nine stay unchanged. */
function cleanMetaValueExtra(value,prefixes){let v=String(value||'').trim();for(const prefix of prefixes){v=v.replace(new RegExp('^(?:'+prefix+')\\s*[:：-]?\\s*','i'),'').trim()}return v}
function cleanMetaExtra(cls){
 const level=draft.level==='custom'?cleanMetaValueExtra(draft.customLevel,['المستوى','مستوى','الفرقة','فرقة']):({'1':'الأول','2':'الثاني','3':'الثالث','4':'الرابع'})[draft.level]||'';
 const section=draft.section==='ar'?'عربي':draft.section==='en'?'إنجليزي':draft.section==='custom'?cleanMetaValueExtra(draft.customSection,['الشعبة','شعبة']):'';
 const program=draft.system==='credit'?'الساعات المعتمدة':draft.system==='bis'?'BIS':draft.system==='old'?'اللائحة القديمة':draft.system==='custom'?cleanMetaValueExtra(draft.customSystem,['نظام الدراسة','نظام','البرنامج','برنامج']):'';
 const values=[['المستوى',level],['الشعبة',section],['البرنامج',program]];
 if(draft.bis&&draft.system!=='bis')values.push(['مسار إضافي','BIS']);
 const visible=values.filter(x=>x[1]);
 if(!visible.length)return '';
 return `<div class="${cls}" data-chips="1" aria-label="بيانات المستوى والشعبة والبرنامج">${visible.map(([label,value])=>`<div class="meta-unit"><small>${label}</small><strong>${esc(value)}</strong></div>`).join('')}</div>`;
}
function cleanProfessorExtra(cls){const nl=namedProfs();if(!nl.length)return '';const names=nl.map(x=>esc(x.n)).join(' <i>—</i> ');return `<div class="${cls}"><div class="d-prof-avatar">${personBadge('')}</div><div class="d-prof-text"><small>${esc(professorRole())}</small><strong>${names}</strong></div></div>`}
function scheduleVisualExtra(cls){
 const day=String(draft.day||'').trim(),hasDate=!!(draft.showDate&&(day||draft.date));
 const time=timeParts();
 if(!hasDate&&!time)return '';
 const parts=String(draft.date||'').split('-');
 const valid=parts.length===3&&parts.every(Boolean);
 const number=valid?String(Number(parts[2])):'';
 const year=valid?parts[0]:'';
 const monthNames=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
 const month=valid?monthNames[Math.max(0,Math.min(11,Number(parts[1])-1))]:'';
 const dateHtml=hasDate?`<div class="sv-date"><div class="sv-top"><svg viewBox="0 0 64 64" aria-hidden="true"><rect x="7" y="10" width="50" height="47" rx="8"/><path d="M18 5v12M46 5v12M8 23h48"/><path d="M19 33h7m7 0h7m7 0h1M19 43h7m7 0h7"/></svg><span>التاريخ</span></div><div class="sv-date-main"><strong>${number||'—'}</strong><span class="sv-month-year">${month?`<b>${month}</b>`:''}${year?`<small>${year}</small>`:''}</span></div>${day?`<div class="sv-day">${esc(day)}</div>`:''}</div>`:'';
 const timeHtml=time?`<div class="sv-time"><div class="sv-top"><svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="25"/><path d="M32 16v17l12 7"/></svg><span>التوقيت</span></div><div class="sv-time-main"><strong dir="ltr">${time.clock}</strong><small>${time.period}</small></div></div>`:'';
 return `<div class="${cls}-schedule-visual schedule-visual">${dateHtml}${timeHtml}</div>`;
}
function headlineSevenExtra(cls){const title=draft.title.trim(),tag=examTag();if(!title&&!tag)return '';return `<div class="${cls}"><p style="font-size:${headlineSize(title,tag)}px">${title?`<span class="headline-text">${esc(title)}</span>`:''}${tag?`<span class="exam-tag exam-${draft.examType}" dir="ltr">( ${esc(tag)} )</span>`:''}</p></div>`}
function cleanMetaSevenExtra(cls){const values=[['المستوى',stripLbl(levelLabel(),'level')],['الشعبة',stripLbl(sectionLabel(),'section')],['البرنامج',stripLbl(systemLabel(),'system')]];if(draft.bis&&draft.system!=='bis')values.push(['مسار إضافي','BIS']);const visible=values.filter(x=>x[1]);if(!visible.length)return '';return `<div class="${cls}" data-chips="1" aria-label="بيانات المستوى والشعبة والبرنامج">${visible.map(([label,value])=>`<div class="meta-unit"><small>${label}</small><strong>${esc(value)}</strong></div>`).join('')}</div>`}
function cleanScheduleSevenExtra(cls){const day=draft.day.trim(),dateText=formatDate(draft.date),time=timeParts();const hasDate=!!(draft.showDate&&(day||dateText));const items=[];if(hasDate)items.push(`<div class="schedule-unit schedule-date"><span class="schedule-symbol" aria-hidden="true">▦</span><div><small>التاريخ</small><strong>${day?`يوم ${esc(day)}`:''}${day&&dateText?' · ':''}${dateText?`<bdi dir="ltr">${dateText}</bdi>`:''}</strong></div></div>`);if(time)items.push(`<div class="schedule-unit schedule-time"><span class="schedule-symbol" aria-hidden="true">◷</span><div><small>الوقت</small><strong><bdi dir="ltr">${time.clock}</bdi> ${time.period}</strong></div></div>`);return items.length?`<div class="${cls}" data-schedule-count="${items.length}">${items.join('')}</div>`:''}
function cleanProfessorSevenExtra(cls){const nl=namedProfs();if(!nl.length)return '';const names=nl.map((x,i)=>`<span class="d-prof-name" data-prof-index="${i+1}">${esc(x.n)}</span>`).join('');return `<div class="${cls}" data-prof-count="${nl.length}"><div class="d-prof-avatar">${personBadge('')}</div><div class="d-prof-text"><small>${esc(professorRole())}</small><strong class="d-prof-names">${names}</strong></div></div>`}


function design12(){return `<div class="design-root d12"><div class="d12-table"></div><div class="d12-sheet">
 <header class="d12-head">${brandLine('d12-brand')}<span class="d12-paper-clip"></span></header>
 <div class="d12-intro"><span class="d12-tape">إعلان هام</span><span class="d12-handline">معلومة مهمة لطلاب الكلية</span></div>
 <section class="d12-copy">${headline('d12-title')}${cleanSubject('d12-subject',70)}${cleanMetaExtra('d12-meta')}</section>
 <div class="d12-lower ${draft.showDate&&(draft.day||draft.date)?'has-date':'no-date'}">${draft.showDate&&(draft.day||draft.date)?`<div class="d12-calendar-illustration"><span class="d12-pin"></span><div class="d12-calendar-top"><span></span><span></span></div><div class="d12-calendar-number">${draft.date?String(Number(draft.date.split('-')[2]||0)):'موعد'}</div><div class="d12-calendar-caption">${draft.date?String(draft.date.split('-')[0]):'التاريخ'}</div></div>`:''}<div class="d12-details">${scheduleVisualExtra('d12')}${cleanProfessorExtra('d12-prof')}</div></div>
 <footer class="d12-foot"><span>كلية التجارة — جامعة المنوفية</span><span>إعلان طلابي</span></footer>
 </div></div>`}

function design13(){return `<div class="design-root d13"><div class="d13-wall"></div><div class="d13-lamp"><i></i><b></b></div><header class="d13-head">${brandLine('d13-brand')}<span class="d13-head-label">إشعار المحاضرة</span></header>
 <div class="d13-main"><section class="d13-note"><span class="d13-note-pin"></span><p class="d13-alert">إعلان هام</p>${headline('d13-title')}${cleanSubject('d13-subject',62)}${cleanMetaExtra('d13-meta')}</section><div class="d13-side"><img src="${ASSETS.books}" alt="كتب المحاسبة والاقتصاد"><div class="d13-pen"></div></div></div>
 <div class="d13-bottom">${scheduleVisualExtra('d13')}${cleanProfessorExtra('d13-prof')}</div><footer class="d13-foot">مساحة الدراسة · كلية التجارة</footer></div>`}

function design14(){return `<div class="design-root d14"><div class="d14-side"></div><div class="d14-rings"><i></i><i></i><i></i><i></i><i></i><i></i></div><header class="d14-head">${brandLine('d14-brand')}<span class="d14-bell">🔔</span></header>
 <section class="d14-planner"><div class="d14-copy"><p class="d14-alert">إعلان هام</p>${headline('d14-title')}${cleanSubject('d14-subject',68)}${cleanMetaExtra('d14-meta')}</div></section>
 <div class="d14-bottom">${scheduleVisualExtra('d14')}${cleanProfessorExtra('d14-prof')}</div><footer class="d14-foot">كلية التجارة — جامعة المنوفية</footer></div>`}

function design15(){const meta=cleanMetaSevenExtra('d15-meta'),schedule=cleanScheduleSevenExtra('d15-schedule'),prof=cleanProfessorSevenExtra('d15-prof');return `<div class="design-root d15"><div class="d15-room"></div><div class="d15-sheet"><header class="d15-head">${brandLine('d15-brand')}<span class="d15-issue">كلية التجارة</span></header><div class="d15-sticker">إعلان هام <i>✦</i></div><div class="d15-main"><section class="d15-copy">${headlineSevenExtra('d15-title')}${cleanSubject('d15-subject',54)}</section><div class="d15-art"><img src="assets/designs/design-06-study-desk.svg" alt="مكتب دراسي وكتب وأدوات مذاكرة"></div></div>${meta||schedule||prof?`<div class="d15-bottom">${meta}${schedule}${prof}</div>`:''}<footer class="d15-foot"><span>كلية التجارة — جامعة المنوفية</span><i></i><span>FACULTY OF COMMERCE</span></footer></div></div>`}

function design16(){return `<div class="design-root d16"><div class="d16-backdrop"></div><header class="d16-head">${brandLine('d16-brand')}<span class="d16-label">إعلان هام</span></header><div class="d16-layout"><section class="d16-content"><span class="d16-kicker">تنبيه للطلاب</span>${headlineSevenExtra('d16-title')}${cleanSubject('d16-subject',72)}${cleanMetaSevenExtra('d16-meta')}</section><div class="d16-art"><img src="assets/designs/design-11-planner.svg" alt="مفكرة وتقويم ورقي"></div></div><div class="d16-bottom">${cleanScheduleSevenExtra('d16-schedule')}${cleanProfessorSevenExtra('d16-prof')}</div><footer class="d16-foot">كلية التجارة <b>جامعة المنوفية</b></footer></div>`}


function design17(){return `<div class="design-root d17"><div class="d17-block d17-red"></div><div class="d17-block d17-blue"></div><div class="d17-block d17-yellow"></div><header class="d17-head">${brandLine('d17-brand')}<span>بيان أكاديمي</span></header><div class="d17-copy"><span class="d17-kicker">إعلان هام</span>${headlineSevenExtra('d17-title')}${cleanSubject('d17-subject',76)}</div><div class="d17-art"><img src="assets/designs/design-13-bauhaus.svg" alt="تكوين هندسي تجريدي"></div><div class="d17-bottom">${cleanMetaSevenExtra('d17-meta')}${cleanScheduleSevenExtra('d17-schedule')}${cleanProfessorSevenExtra('d17-prof')}</div></div>`}

function design18(){return `<div class="design-root d18"><div class="d18-margin"></div><div class="d18-rings"><i></i><i></i><i></i><i></i><i></i></div><header class="d18-head">${brandLine('d18-brand')}<span>دفتر المحاضرة</span></header><div class="d18-paper"><div class="d18-tape">إعلان هام</div>${headlineSevenExtra('d18-title')}${cleanSubject('d18-subject',70)}${cleanMetaSevenExtra('d18-meta')}<div class="d18-bottom">${cleanScheduleSevenExtra('d18-schedule')}${cleanProfessorSevenExtra('d18-prof')}</div></div><img class="d18-art" src="assets/designs/design-14-notes.svg" alt="قلم وملاحظات ومشابك ورقية"></div>`}

function design19(){return `<div class="design-root d19"><div class="d19-wave d19-wave-a"></div><div class="d19-wave d19-wave-b"></div><header class="d19-head">${brandLine('d19-brand')}<span class="d19-tag">مساحة للتعلّم</span></header><div class="d19-panel"><div class="d19-orb"><img src="assets/designs/design-15-flow.svg" alt="طبقات متموجة ثلاثية الأبعاد"></div><section class="d19-copy"><span class="d19-kicker">إعلان هام</span>${headlineSevenExtra('d19-title')}${cleanSubject('d19-subject',72)}${cleanMetaSevenExtra('d19-meta')}</section></div><div class="d19-bottom">${cleanScheduleSevenExtra('d19-schedule')}${cleanProfessorSevenExtra('d19-prof')}</div></div>`}

function design20(){return `<div class="design-root d20"><div class="d20-arch"><img src="assets/designs/design-17-arch.svg" alt="قوس معماري جامعي"></div><header class="d20-head">${brandLine('d20-brand')}</header><div class="d20-plaque"><span class="d20-kicker">إعلان هام</span>${headlineSevenExtra('d20-title')}${cleanSubject('d20-subject',70)}</div><div class="d20-base">${cleanMetaSevenExtra('d20-meta')}${cleanScheduleSevenExtra('d20-schedule')}${cleanProfessorSevenExtra('d20-prof')}</div><footer class="d20-foot">كلية التجارة — جامعة المنوفية</footer></div>`}

function design21(){return `<div class="design-root d21"><header class="d21-masthead"><span>كلية التجارة · جامعة المنوفية</span><b>النشرة الأكاديمية</b><span dir="ltr">FACULTY BULLETIN</span></header><div class="d21-brand">${brandLine('d21-brand')}</div><div class="d21-grid"><section class="d21-copy"><span class="d21-kicker">إعلان هام</span>${headlineSevenExtra('d21-title')}${cleanSubject('d21-subject',76)}</section><div class="d21-art"><img src="assets/designs/design-18-news.svg" alt="قصاصات صحيفة ومجلد أكاديمي"></div></div><div class="d21-bottom">${cleanMetaSevenExtra('d21-meta')}${cleanScheduleSevenExtra('d21-schedule')}${cleanProfessorSevenExtra('d21-prof')}</div><footer class="d21-foot"><span>التعليم أساس التقدم</span><i></i><span>MENOUFIA</span></footer></div>`}

function overflows(el,H){
 for(const r of el.querySelectorAll('.d1-frame,.d2-sheet,.d5-inner,.design-root')){if(r.scrollHeight>r.clientHeight+1)return true}
 for(const n of el.querySelectorAll('div,p,h2,strong,small')){if(n.closest('[class$="-prof"]'))continue;if(n.clientWidth>0&&n.scrollWidth>n.clientWidth+2)return true}
 const top=el.getBoundingClientRect(),ratio=top.height/el.offsetHeight||1;let mb=0;
 el.querySelectorAll('.display,p,h2,strong,[class$="-prof"],[class$="-card"]').forEach(n=>{const r=n.getBoundingClientRect();if(r.height>0)mb=Math.max(mb,(r.bottom-top.top)/ratio)});
 return mb>H-40}
function renderInto(el,key,forceK){const f0=FORMATS[key]||FORMATS.sq;const prev=curFmt;const funcs={1:design1,2:design2,3:design3,4:design4,5:design5,6:design6,9:design9,10:design10,11:design11,12:design12, 13:design13, 14:design14, 15:design15, 16:design16, 17:design17, 18:design18, 19:design19, 20:design20, 21:design21};
 const paint=k=>{curFmt={...f0,k};el.className='poster'+(key==='land'?'':' fx fx-'+key);el.style.width=f0.w+'px';el.style.height=f0.h+'px';el.style.setProperty('--k',k);el.innerHTML=funcs[draft.design]();fitProf(el);if(draft.design===9)fitNotebookDesign(el);if(window.__itvAfterRender)window.__itvAfterRender(el)};
 if(forceK>0){paint(forceK);curFmt=prev;return}
 if(key==='land'||!f0.kmax||draft.design===11){paint(f0.k);curFmt=prev;return}
 let lo=1,hi=f0.kmax,best=1;paint(hi);
 if(!overflows(el,f0.h)){best=hi}else{for(let i=0;i<8;i++){const mid=(lo+hi)/2;paint(mid);if(overflows(el,f0.h))hi=mid;else{lo=mid;best=mid}}}
 paint(Math.round(best*.97*100)/100);curFmt=prev}
function fitProf(root){root.querySelectorAll('[class$="-prof"] p').forEach(p=>{const par=p.parentElement,cs=getComputedStyle(par);const pcs=par.parentElement?getComputedStyle(par.parentElement):null;const capW=pcs?par.parentElement.clientWidth-parseFloat(pcs.paddingLeft)-parseFloat(pcs.paddingRight):1e9;let avail=Math.min(par.clientWidth,capW)-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight);const gap=parseFloat(cs.columnGap)||0;[...par.children].forEach(c=>{if(c!==p)avail-=c.offsetWidth+gap});avail=avail*.97-6;const spans=[...p.children];spans.forEach(sp=>{sp.dataset.f=parseFloat(getComputedStyle(sp).fontSize)});let r=1;const set=()=>spans.forEach(sp=>sp.style.fontSize=(sp.dataset.f*r)+'px');set();while(p.scrollWidth>avail&&r>.45){r-=.03;set()}if(p.dataset.wrap==='1'&&r<.8){r=1;set();p.style.whiteSpace='normal';p.style.maxWidth=avail+'px';p.style.textWrap='balance';p.style.setProperty('line-height','1.4','important');const mfs=()=>Math.max(...spans.map(sp=>parseFloat(getComputedStyle(sp).fontSize)));const fixP=()=>{p.style.fontSize=mfs()+'px'};fixP();const one=()=>{p.style.whiteSpace='nowrap';const h=p.scrollHeight;p.style.whiteSpace='normal';return h};while((p.scrollHeight>one()*2.15||p.scrollWidth>avail+1)&&r>.45){r-=.03;set();fixP()}}})}
/* Restore the notebook template's original content-fit pass. Without this, long professor names can spill outside the paper ribbon and the exam-type badge (Quiz/Midterm) can be clipped by the fixed intro area. Keep it scoped to design 9 so other designs remain unchanged. */
function fitNotebookDesign(root){root.querySelectorAll('.d9x [data-fit]').forEach(n=>{n.style.fontSize='';let fs=parseFloat(getComputedStyle(n).fontSize),i=0;while((n.scrollHeight>n.clientHeight+1||n.scrollWidth>n.clientWidth+1)&&i<45){fs*=.95;n.style.fontSize=fs+'px';i++}})}
function applyStage(){const f=FORMATS[draft.format];curFmt=f;stage.style.aspectRatio=f.w+' / '+f.h;stage.style.maxWidth=f.maxw+'px';stageScale.style.width=f.w+'px';stageScale.style.height=f.h+'px';setScale()}
function renderPoster(){applyStage();renderInto(poster,draft.format);fitProf(poster)}
function update(patch){draft={...draft,...patch};renderPoster();syncConditionalUI();statusEl.textContent='أي تعديل في الإعدادات يظهر فورًا على الإعلان.';statusEl.classList.remove('error')}
function syncConditionalUI(){
 document.querySelector('[data-field="customExam"]').closest('label').hidden=draft.examType!=='custom';
 const map=[['customLevelWrap',draft.level==='custom'],['customSectionWrap',draft.section==='custom'],['customSystemWrap',draft.system==='custom']];
 map.forEach(([id,show])=>document.getElementById(id).hidden=!show);
 document.getElementById('customMetaWrap').hidden=!map.some(x=>x[1]);
 document.getElementById('bisRow').hidden=false;
 document.getElementById('bisHint').hidden=false;
 document.getElementById('dateHint').hidden=draft.showDate;
 document.getElementById('timeWrap').hidden=!draft.showTime;
 document.getElementById('timeHint').hidden=draft.showTime;
 document.querySelectorAll('[data-toggle]').forEach(b=>{const on=!!draft[b.dataset.toggle];b.classList.toggle('on',on);b.setAttribute('aria-checked',String(on));});
 document.querySelectorAll('[data-gender]').forEach(b=>b.classList.toggle('is-on',draft.gender===b.dataset.gender));
 document.querySelectorAll('[data-design]').forEach(b=>{const on=Number(b.dataset.design)===draft.design;b.classList.toggle('is-on',on);b.setAttribute('aria-checked',String(on));});
 document.getElementById('designHint').textContent=DESIGN_INFO[draft.design].hint;
 document.querySelectorAll('[data-format]').forEach(b=>{const on=b.dataset.format===draft.format;b.classList.toggle('is-on',on);b.setAttribute('aria-checked',String(on));});
}

function design18(){return `<div class="design-root d18"><div class="d18-margin"></div><div class="d18-rings"><i></i><i></i><i></i><i></i><i></i></div><header class="d18-head">${brandLine('d18-brand')}<span>دفتر المحاضرة</span></header><div class="d18-paper"><div class="d18-tape">إعلان هام</div>${headlineSevenExtra('d18-title')}${cleanSubject('d18-subject',70)}${cleanMetaSevenExtra('d18-meta')}<div class="d18-bottom">${cleanScheduleSevenExtra('d18-schedule')}${cleanProfessorSevenExtra('d18-prof')}</div></div><img class="d18-art" src="assets/designs/design-14-notes.svg" alt="قلم وملاحظات ومشابك ورقية"></div>`}

function design19(){return `<div class="design-root d19"><div class="d19-wave d19-wave-a"></div><div class="d19-wave d19-wave-b"></div><header class="d19-head">${brandLine('d19-brand')}<span class="d19-tag">مساحة للتعلّم</span></header><div class="d19-panel"><div class="d19-orb"><img src="assets/designs/design-15-flow.svg" alt="طبقات متموجة ثلاثية الأبعاد"></div><section class="d19-copy"><span class="d19-kicker">إعلان هام</span>${headlineSevenExtra('d19-title')}${cleanSubject('d19-subject',72)}${cleanMetaSevenExtra('d19-meta')}</section></div><div class="d19-bottom">${cleanScheduleSevenExtra('d19-schedule')}${cleanProfessorSevenExtra('d19-prof')}</div></div>`}

function design20(){return `<div class="design-root d20"><div class="d20-arch"><img src="assets/designs/design-17-arch.svg" alt="قوس معماري جامعي"></div><header class="d20-head">${brandLine('d20-brand')}</header><div class="d20-plaque"><span class="d20-kicker">إعلان هام</span>${headlineSevenExtra('d20-title')}${cleanSubject('d20-subject',70)}</div><div class="d20-base">${cleanMetaSevenExtra('d20-meta')}${cleanScheduleSevenExtra('d20-schedule')}${cleanProfessorSevenExtra('d20-prof')}</div><footer class="d20-foot">كلية التجارة — جامعة المنوفية</footer></div>`}

function design21(){return `<div class="design-root d21"><header class="d21-masthead"><span>كلية التجارة · جامعة المنوفية</span><b>النشرة الأكاديمية</b><span dir="ltr">FACULTY BULLETIN</span></header><div class="d21-brand">${brandLine('d21-brand')}</div><div class="d21-grid"><section class="d21-copy"><span class="d21-kicker">إعلان هام</span>${headlineSevenExtra('d21-title')}${cleanSubject('d21-subject',76)}</section><div class="d21-art"><img src="assets/designs/design-18-news.svg" alt="قصاصات صحيفة ومجلد أكاديمي"></div></div><div class="d21-bottom">${cleanMetaSevenExtra('d21-meta')}${cleanScheduleSevenExtra('d21-schedule')}${cleanProfessorSevenExtra('d21-prof')}</div><footer class="d21-foot"><span>التعليم أساس التقدم</span><i></i><span>MENOUFIA</span></footer></div>`}

function overflows(el,H){
 for(const r of el.querySelectorAll('.d1-frame,.d2-sheet,.d5-inner,.design-root')){if(r.scrollHeight>r.clientHeight+1)return true}
 for(const n of el.querySelectorAll('div,p,h2,strong,small')){if(n.closest('[class$="-prof"]'))continue;if(n.clientWidth>0&&n.scrollWidth>n.clientWidth+2)return true}
 const top=el.getBoundingClientRect(),ratio=top.height/el.offsetHeight||1;let mb=0;
 el.querySelectorAll('.display,p,h2,strong,[class$="-prof"],[class$="-card"]').forEach(n=>{const r=n.getBoundingClientRect();if(r.height>0)mb=Math.max(mb,(r.bottom-top.top)/ratio)});
 return mb>H-40}
function renderInto(el,key,forceK){const f0=FORMATS[key]||FORMATS.sq;const prev=curFmt;const funcs={1:design1,2:design2,3:design3,4:design4,5:design5,6:design6,7:design7,8:design8,9:design9,10:design10,11:design11,12:design12,13:design13,14:design14,15:design15,16:design16,17:design17,18:design18,19:design19,20:design20,21:design21};
 const paint=k=>{curFmt={...f0,k};el.className='poster'+(key==='land'?'':' fx fx-'+key);el.style.width=f0.w+'px';el.style.height=f0.h+'px';el.style.setProperty('--k',k);el.innerHTML=funcs[draft.design]();fitProf(el);if(draft.design===9)fitNotebookDesign(el);if(window.__itvAfterRender)window.__itvAfterRender(el)};
 if(forceK>0){paint(forceK);curFmt=prev;return}
 if(key==='land'||!f0.kmax||draft.design===11){paint(f0.k);curFmt=prev;return}
 let lo=1,hi=f0.kmax,best=1;paint(hi);
 if(!overflows(el,f0.h)){best=hi}else{for(let i=0;i<8;i++){const mid=(lo+hi)/2;paint(mid);if(overflows(el,f0.h))hi=mid;else{lo=mid;best=mid}}}
 paint(Math.round(best*.97*100)/100);curFmt=prev}
function fitProf(root){root.querySelectorAll('[class$="-prof"] p').forEach(p=>{const par=p.parentElement,cs=getComputedStyle(par);const pcs=par.parentElement?getComputedStyle(par.parentElement):null;const capW=pcs?par.parentElement.clientWidth-parseFloat(pcs.paddingLeft)-parseFloat(pcs.paddingRight):1e9;let avail=Math.min(par.clientWidth,capW)-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight);const gap=parseFloat(cs.columnGap)||0;[...par.children].forEach(c=>{if(c!==p)avail-=c.offsetWidth+gap});avail=avail*.97-6;const spans=[...p.children];spans.forEach(sp=>{sp.dataset.f=parseFloat(getComputedStyle(sp).fontSize)});let r=1;const set=()=>spans.forEach(sp=>sp.style.fontSize=(sp.dataset.f*r)+'px');set();while(p.scrollWidth>avail&&r>.45){r-=.03;set()}if(p.dataset.wrap==='1'&&r<.8){r=1;set();p.style.whiteSpace='normal';p.style.maxWidth=avail+'px';p.style.textWrap='balance';p.style.setProperty('line-height','1.4','important');const mfs=()=>Math.max(...spans.map(sp=>parseFloat(getComputedStyle(sp).fontSize)));const fixP=()=>{p.style.fontSize=mfs()+'px'};fixP();const one=()=>{p.style.whiteSpace='nowrap';const h=p.scrollHeight;p.style.whiteSpace='normal';return h};while((p.scrollHeight>one()*2.15||p.scrollWidth>avail+1)&&r>.45){r-=.03;set();fixP()}}})}
/* Restore the notebook template's original content-fit pass. Without this, long professor names can spill outside the paper ribbon and the exam-type badge (Quiz/Midterm) can be clipped by the fixed intro area. Keep it scoped to design 9 so other designs remain unchanged. */
function fitNotebookDesign(root){root.querySelectorAll('.d9x [data-fit]').forEach(n=>{n.style.fontSize='';let fs=parseFloat(getComputedStyle(n).fontSize),i=0;while((n.scrollHeight>n.clientHeight+1||n.scrollWidth>n.clientWidth+1)&&i<45){fs*=.95;n.style.fontSize=fs+'px';i++}})}
function applyStage(){const f=FORMATS[draft.format];curFmt=f;stage.style.aspectRatio=f.w+' / '+f.h;stage.style.maxWidth=f.maxw+'px';stageScale.style.width=f.w+'px';stageScale.style.height=f.h+'px';setScale()}
function renderPoster(){applyStage();renderInto(poster,draft.format);fitProf(poster)}
function update(patch){draft={...draft,...patch};renderPoster();syncConditionalUI();statusEl.textContent='أي تعديل في الإعدادات يظهر فورًا على الإعلان.';statusEl.classList.remove('error')}
function syncConditionalUI(){
 document.querySelector('[data-field="customExam"]').closest('label').hidden=draft.examType!=='custom';
 const map=[['customLevelWrap',draft.level==='custom'],['customSectionWrap',draft.section==='custom'],['customSystemWrap',draft.system==='custom']];
 map.forEach(([id,show])=>document.getElementById(id).hidden=!show);
 document.getElementById('customMetaWrap').hidden=!map.some(x=>x[1]);
 document.getElementById('bisRow').hidden=false;
 document.getElementById('bisHint').hidden=false;
 document.getElementById('dateHint').hidden=draft.showDate;
 document.getElementById('timeWrap').hidden=!draft.showTime;
 document.getElementById('timeHint').hidden=draft.showTime;
 document.querySelectorAll('[data-toggle]').forEach(b=>{const on=!!draft[b.dataset.toggle];b.classList.toggle('on',on);b.setAttribute('aria-checked',String(on));});
 document.querySelectorAll('[data-gender]').forEach(b=>b.classList.toggle('is-on',draft.gender===b.dataset.gender));
 document.querySelectorAll('[data-design]').forEach(b=>{const on=Number(b.dataset.design)===draft.design;b.classList.toggle('is-on',on);b.setAttribute('aria-checked',String(on));});
 document.querySelectorAll('[data-format]').forEach(b=>{const on=b.dataset.format===draft.format;b.classList.toggle('is-on',on);b.setAttribute('aria-checked',String(on));});
}
function writeForm(){document.querySelectorAll('[data-field]').forEach(el=>{const key=el.dataset.field;if(draft[key]!==undefined)el.value=draft[key]});syncConditionalUI();if(window.renderExtraProfs)window.renderExtraProfs()}
document.querySelectorAll('[data-field]').forEach(el=>{const ev=el.tagName==='SELECT'||el.type==='date'?'change':'input';el.addEventListener(ev,e=>{const key=el.dataset.field;const v=e.target.value;if(key==='date'){const day=v?new Date(v+'T12:00:00').getDay():null;const dayName=day===null?null:['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'][day];update({date:v,day:dayName||''});const dayField=document.querySelector('[data-field="day"]');if(dayField)dayField.value=dayName||''}else update({[key]:v})})});
document.querySelectorAll('[data-toggle]').forEach(b=>b.addEventListener('click',()=>update({[b.dataset.toggle]:!draft[b.dataset.toggle]})));
document.querySelectorAll('[data-gender]').forEach(b=>b.addEventListener('click',()=>update({gender:b.dataset.gender})));
document.querySelectorAll('[data-format]').forEach(b=>b.addEventListener('click',()=>update({format:b.dataset.format})));
document.querySelectorAll('[data-design]').forEach(b=>b.addEventListener('click',()=>update({design:Number(b.dataset.design)})));
document.getElementById('sampleBtn').addEventListener('click',()=>{draft={...sampleDraft,format:draft.format,design:draft.design};writeForm();renderPoster();statusEl.textContent='تم تحميل المثال الجاهز.'});
document.getElementById('emptyBtn').addEventListener('click',()=>{draft={...emptyDraft,title:'',design:draft.design};writeForm();renderPoster();statusEl.textContent='تم تجهيز إعلان فارغ. ابدأ بإدخال البيانات.'});
function setScale(){const w=stage.clientWidth;stageScale.style.transform=`scale(${w/FORMATS[draft.format].w})`}
if('ResizeObserver' in window)new ResizeObserver(setScale).observe(stage);else window.addEventListener('resize',setScale);
setScale();
const DNUM_FALLBACK={9:1,10:2,6:3,8:4,16:5,12:6,19:7,18:8,15:9,13:10,14:11,7:12,11:13,1:14,2:15,3:16,4:17,5:18,17:19};
/* ترتيب التصميمات يتحدد من الكروت الموجودة فعلًا في الصفحة (لو مسحت/رتّبت كروت، التحميل الكامل يتبعها تلقائيًا) */
function designOrder(){const ids=[];document.querySelectorAll('.design-card[data-design]').forEach(el=>{const d=Number(el.dataset.design);if(DESIGN_INFO[d]&&!ids.includes(d))ids.push(d)});return ids.length?ids:Object.keys(DNUM_FALLBACK).map(Number)}
const DNUM=new Proxy({},{get(_,k){const i=designOrder().indexOf(Number(k));return i>=0?i+1:DNUM_FALLBACK[k]}});
function fileName(ext,key,design){const base=(draft.subject||draft.title||'إعلان-امتحان').trim().replace(/\s+/g,'-').slice(0,48);const d=design||draft.design;return `إعلان-${base}-تصميم-${DNUM[d]}-${DESIGN_INFO[d].name}.${ext}`}
/* ===== التصدير =====
   المبدأ: الصورة المصدّرة تتبني من نفس عنصر المعاينة اللي قدامك (مش من نسخة مخفية تتحسب من الصفر)،
   وكل عنصر بنثبّت له الأبعاد وارتفاع السطر بالقيم اللي المتصفح حاسبها فعلًا في المعاينة.
   كده الشكل المحمّل ما يعتمدش على أي فرق في الوراثة أو مقاييس الخط أو توقيت تحميل الصور. */
const nextFrame=()=>new Promise(r=>requestAnimationFrame(()=>r()));
const imgsReady=root=>[...root.querySelectorAll('img')].every(im=>im.complete&&im.naturalWidth>0);
async function decodeAll(root){await Promise.all([...root.querySelectorAll('img')].map(async im=>{try{if(!im.complete)await new Promise(r=>{im.addEventListener('load',r,{once:true});im.addEventListener('error',r,{once:true})});await im.decode()}catch(e){}}))}
async function preloadAssets(){const urls=[...new Set(Object.values(ASSETS).filter(v=>typeof v==='string'&&(v.startsWith('data:image')||v===ASSETS.scene)))];await Promise.all(urls.map(async u=>{try{const im=new Image();im.src=u;await im.decode()}catch(e){}}))}
const _nlhCache={};
function normalLineHeight(cs){
 const key=[cs.fontFamily,cs.fontSize,cs.fontWeight,cs.fontStyle,cs.fontStretch].join('|');
 if(_nlhCache[key]!=null)return _nlhCache[key];
 const p=document.createElement('div');
 p.style.cssText='position:absolute;left:-99999px;top:0;visibility:hidden;white-space:pre;line-height:normal;margin:0;padding:0;border:0;direction:rtl;';
 p.style.fontFamily=cs.fontFamily;p.style.fontSize=cs.fontSize;p.style.fontWeight=cs.fontWeight;p.style.fontStyle=cs.fontStyle;p.style.fontStretch=cs.fontStretch;
 p.textContent='أبجx1';document.body.appendChild(p);const h=p.getBoundingClientRect().height;p.remove();
 return _nlhCache[key]=h;
}
function buildFrozenClone(live){
 const W=live.offsetWidth,H=live.offsetHeight;
 const s=(live.getBoundingClientRect().width/W)||1;
 const host=document.createElement('div');
 host.setAttribute('data-export-host','true');
 host.style.cssText=`position:fixed;left:0;top:0;width:${W}px;height:${H}px;transform:translateX(-300vw);pointer-events:none;z-index:0;`;
 const clone=live.cloneNode(true);clone.removeAttribute('id');clone.setAttribute('dir','rtl');
 host.appendChild(clone);document.body.appendChild(host);
 const Ls=[live,...live.querySelectorAll('*')],Cs=[clone,...clone.querySelectorAll('*')];
 const n=Math.min(Ls.length,Cs.length);const shaveKids=new Set();
 for(let i=0;i<n;i++){
  const L=Ls[i],C=Cs[i];
  if(L.ownerSVGElement)continue;                       /* داخل SVG: مفيش تثبيت */
  const cs=getComputedStyle(L);
  if(cs.display==='none'||cs.display==='contents')continue;
  /* 1) ارتفاع السطر بالبكسل (بدل normal اللي بيعتمد على مقاييس الخط) */
  let lh=cs.lineHeight;if(lh==='normal'||!lh)lh=normalLineHeight(cs)+'px';
  C.style.setProperty('line-height',lh,'important');
  /* السطر الواحد في المعاينة يفضل سطر واحد في الصورة */
  if((/^(P|H1|H2|H3|SMALL|STRONG|SPAN|I|B|EM|LABEL|A)$/.test(L.tagName)||(L.tagName==='DIV'&&!L.firstElementChild))&&L.textContent.trim()){
   const lhp=parseFloat(lh);const hh=L.scrollHeight||0;
   if(lhp>0&&hh>0&&hh<=lhp*1.7)C.style.setProperty('white-space','nowrap','important');
  }
  /* حاوية flex-wrap: لو كل أبنائها في صف واحد (أو عمود واحد) في المعاينة، نمنع اللف في الصورة المصدّرة.
     بعد تثبيت الأبعاد، كسور البكسل كانت بتخلّي مجموع العروض يزيد عن الحاوية فيلف عنصر لمكان تاني
     (ده كان بيحرّك خانة الوقت/المستوى في بعض التصميمات) */
  if(/flex/.test(cs.display)&&cs.flexWrap!=='nowrap'){
   const kids=[...L.children].filter(k=>{const d=getComputedStyle(k).display;return d!=='none'&&d!=='contents'&&getComputedStyle(k).position!=='absolute'});
   if(kids.length>1){
    const col=cs.flexDirection.indexOf('column')===0,rs=kids.map(k=>k.getBoundingClientRect());
    const one=rs.every(r=>Math.abs((col?r.left:r.top)-(col?rs[0].left:rs[0].top))<2);
    if(one)C.style.setProperty('flex-wrap','nowrap','important');else shaveKids.add(L);
   }
  }
  /* 2) أبعاد العنصر زي ما هي في المعاينة */
  if(i===0||cs.display==='inline')continue;
  let w,h;
  if(cs.transform&&cs.transform!=='none'&&L.offsetWidth){w=L.offsetWidth;h=L.offsetHeight}
  else{const r=L.getBoundingClientRect();w=r.width/s;h=r.height/s}
  if(!(w>0)||!(h>0))continue;
  const st=C.style;
  if(L.parentElement&&shaveKids.has(L.parentElement)){w=Math.max(1,w-.75);h=Math.max(1,h-.75)}
  st.setProperty('box-sizing','border-box','important');
  st.setProperty('width',w+'px','important');st.setProperty('height',h+'px','important');
  st.setProperty('min-width','0','important');st.setProperty('min-height','0','important');
  st.setProperty('max-width','none','important');st.setProperty('max-height','none','important');
  st.setProperty('flex','0 0 auto','important');
 }
 return {host,clone};
}
async function exportPoster(kind,key,quiet,design,asBlob){
 key=key||'sq';const f=FORMATS[key];
 const btns=[document.getElementById('downloadPng'),document.getElementById('downloadJpg'),document.getElementById('downloadAll')].filter(Boolean);btns.forEach(b=>b.disabled=true);
 if(!quiet){statusEl.textContent='جارٍ تجهيز الصورة بجودة عالية…';statusEl.classList.remove('error')}
 const prevDesign=draft.design;let host;
 try{
  await document.fonts.ready;await preloadAssets();
  if(design&&design!==draft.design){draft.design=design}
  /* Local file URLs cannot be fetched by modern-screenshot. Load bundled data URLs once,
     so exported PNG/JPG files contain every background, logo, portrait, texture and font. */
  if(location.protocol==='file:'&&typeof window.__ensureLocalExportAssets==='function'){
   if(!quiet)statusEl.textContent='جارٍ تجهيز الصور والخطوط المضمّنة للتصدير المحلي…';
   await window.__ensureLocalExportAssets();
  }
  /* نرسم المعاينة الحية، ونتأكد إن الصور اتحمّلت، ونعيد الرسم عشان حجم الخط يتحسب والصور جاهزة */
  for(let i=0;i<4;i++){renderPoster();await decodeAll(poster);await nextFrame();if(imgsReady(poster))break}
  await document.fonts.ready;renderPoster();await decodeAll(poster);await nextFrame();await nextFrame();
  const built=buildFrozenClone(poster);host=built.host;const clone=built.clone;
  clone.classList.add('is-capturing');
  await decodeAll(clone);await nextFrame();
  const type=kind==='jpeg'?'image/jpeg':'image/png';
  const ua=navigator.userAgent;const desktopChromium=/Chrome\//.test(ua)&&!/CriOS|EdgiOS|FxiOS|Mobile/.test(ua);
  const opts={width:f.w,height:f.h,scale:f.s,quality:.96,type,backgroundColor:draft.design===2?'#efe4d0':'#07111f'};
  if(typeof window.__localExportAssetFetch==='function')opts.fetchFn=window.__localExportAssetFetch;
  if(draft.design===11&&typeof window.__localExportFontCss==='function'){
   const embeddedFonts=window.__localExportFontCss();
   if(embeddedFonts)opts.font={cssText:embeddedFonts};
  }
  if(!desktopChromium){try{await window.domToBlob(clone,opts)}catch(e){}await new Promise(r=>setTimeout(r,250))}
  const blob=await window.domToBlob(clone,opts);
  if(asBlob)return blob;
  const downloadUrl=URL.createObjectURL(blob);const a=document.createElement('a');a.href=downloadUrl;a.download=fileName(kind==='jpeg'?'jpg':'png',key,draft.design);document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(downloadUrl),5000);
  if(!quiet)statusEl.textContent=`تم تنزيل الإعلان بجودة عالية (${f.w*f.s} × ${f.h*f.s}).`;
  return true;
 }catch(err){console.error(err);statusEl.textContent='تعذّر إنشاء الصورة. جرّب الضغط مرة أخرى.';statusEl.classList.add('error');return false}
 finally{const changed=draft.design!==prevDesign;draft.design=prevDesign;if(changed)renderPoster();if(host)host.remove();if(!quiet)btns.forEach(b=>b.disabled=false)}
}
async function exportAll(){
 const btns=[document.getElementById('downloadPng'),document.getElementById('downloadJpg'),document.getElementById('downloadAll')].filter(Boolean);btns.forEach(b=>b.disabled=true);
 statusEl.classList.remove('error');let ok=0;const entries=[];const failed=[];const order=designOrder(),N=order.length;
 const withTimeout=(p,ms)=>Promise.race([p,new Promise((_,rej)=>setTimeout(()=>rej(new Error('timeout')),ms))]);
 try{for(let i=0;i<order.length;i++){const d=order[i];
   let blob=null;
   for(let attempt=1;attempt<=3&&!blob;attempt++){
    statusEl.textContent=`جارٍ تجهيز التصميم ${DNUM[d]} من ${N} (${DESIGN_INFO[d].name})${attempt>1?` · محاولة ${attempt}`:''}…`;
    try{blob=await withTimeout(exportPoster('png','sq',true,d,true),90000)}catch(e){blob=null}
    if(blob&&!(blob.size>0))blob=null;
    if(!blob)await new Promise(r=>setTimeout(r,1200*attempt));
   }
   if(blob){ok++;entries.push({name:`${String(DNUM[d]).padStart(2,'0')}-${DESIGN_INFO[d].name}.png`,blob})}else failed.push(DNUM[d]);
   await new Promise(r=>setTimeout(r,350));
  }
  if(entries.length){statusEl.textContent='جارٍ تجميع الصور في ملف ZIP…';const zip=await window.__makeZip(entries,(k,n)=>{statusEl.textContent=`جارٍ تجميع ملف ZIP… ${k} من ${n}`});const url=URL.createObjectURL(zip);const a=document.createElement('a');a.href=url;a.download=`كل-التصميمات-${entries.length}-تصميم.zip`;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),180000);window.__lastZip={count:entries.length,size:zip.size,failed:failed.slice()}}}
 catch(err){console.error(err);statusEl.textContent='تعذّر تجميع ملف ZIP. جرّب مرة أخرى.';statusEl.classList.add('error');btns.forEach(b=>b.disabled=false);return}
 finally{btns.forEach(b=>b.disabled=false)}
 if(ok===N)statusEl.textContent=`تم تنزيل ${N} تصميمًا داخل ملف ZIP واحد (2400 × 2400).`;else{statusEl.textContent=`تم تجهيز ${ok} من ${N} تصميمًا داخل ملف ZIP. التصميمات التي لم تكتمل: ${failed.join('، ')}. جرّب مرة أخرى للباقي.`;statusEl.classList.add('error')}
}
document.getElementById('downloadAll').addEventListener('click',exportAll);
document.getElementById('downloadPng').addEventListener('click',()=>exportPoster('png'));
writeForm();renderPoster();
