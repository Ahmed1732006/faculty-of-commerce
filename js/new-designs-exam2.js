/* Designs 31-39 for the exam studio: nine layouts that differ in structure, not only in color. */
(function () {
  'use strict';
  var NAMES = {
    31: ['تذكرة الصعود', 'تصريح امتحان', 'تذكرة طيران مثقبة: جزء رئيسي وكعب فيه الموعد وباركود.'],
    32: ['ورقة النتيجة', 'تقويم حائط', 'ورقة تقويم بحلقات: رقم اليوم ضخم وشهر في شريط أحمر.'],
    33: ['ساعة الامتحان', 'عقارب حقيقية', 'ساعة تناظرية عقاربها على وقت الامتحان الفعلي.'],
    34: ['لوحة المغادرة', 'مطار', 'لوحة رحلات بخانات صفراء، كل معلومة في صف.'],
    35: ['محادثة الكلية', 'فقاعات رسائل', 'شكل محادثة جروب: الإعلان في فقاعات رسائل.'],
    36: ['بطاقة الهوية', 'كارنيه', 'كارنيه رأسي بحبل التعليق وصورة الدكتور وباركود.'],
    37: ['جريدة الكلية', 'صفحة أولى', 'صفحة أولى لجريدة: عنوان رئيسي وأعمدة وصورة.'],
    38: ['شاشة القفل', 'إشعارات', 'شاشة قفل الموبايل: ساعة ضخمة وإشعارات متتالية.'],
    39: ['خط المترو', 'محطات', 'خريطة خط مترو بمحطات: المادة ثم الموعد ثم الوقت ثم الدكتور.']
  };
  var MON = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
  var E = function (s) { return esc(String(s == null ? '' : s)); };

  function D() {
    var t = timeParts(), day = String(draft.day || '').trim(), iso = draft.date || '', p = iso.split('-'), has = !!(draft.showDate && (day || iso));
    var chips = [['المستوى', stripLbl(levelLabel(), 'level')], ['الشعبة', stripLbl(sectionLabel(), 'section')], ['البرنامج', stripLbl(systemLabel(), 'system')]];
    if (draft.bis && draft.system !== 'bis') chips.push(['مسار إضافي', 'BIS']);
    return {
      title: String(draft.title || '').trim(), tag: examTag(), subject: String(draft.subject || '').trim(),
      t: t, hasDate: has, day: day, dateText: formatDate(iso), dd: (has && p.length === 3) ? { d: Number(p[2]), m: MON[Number(p[1]) - 1] || '', y: p[0] } : null,
      chips: chips.filter(function (x) { return x[1]; }), profs: namedProfs(), role: professorRole()
    };
  }
  function ttl(d) { return (d.title ? '<span class="headline-text">' + E(d.title) + '</span>' : '') + (d.tag ? '<span class="exam-tag" dir="ltr"> ( ' + E(d.tag) + ' )</span>' : ''); }
  function tsz(d, b) { var n = d.title.length + d.tag.length; return Math.round(b * (n > 48 ? .62 : n > 36 ? .72 : n > 26 ? .84 : 1)); }
  function ssz(s, b) { var n = Array.from(String(s)).length; return Math.round(b * (n > 48 ? .5 : n > 38 ? .58 : n > 30 ? .68 : n > 22 ? .8 : n > 16 ? .9 : 1)); }
  function subj(d, cls, base) { return d.subject ? '<h2 class="display ' + cls + '" style="font-size:' + ssz(d.subject, base) + 'px">' + E(d.subject) + '</h2>' : ''; }
  function title(d, cls, base) { return (d.title || d.tag) ? '<p class="nv-t ' + cls + '" style="font-size:' + tsz(d, base) + 'px">' + ttl(d) + '</p>' : ''; }
  function names(d) { return d.profs.map(function (x) { return '<span class="d-prof-name">' + E(x.n) + '</span>'; }).join('<i class="nv-sep">،</i>'); }
  function brand() { return brandLine('nv-brand'); }
  function when(d) { return (d.day ? 'يوم ' + E(d.day) : '') + (d.day && d.dateText ? ' · ' : '') + (d.dateText ? '<bdi dir="ltr">' + d.dateText + '</bdi>' : ''); }
  function clock(d) { return d.t ? '<bdi dir="ltr">' + d.t.clock + '</bdi> ' + d.t.period : ''; }
  function cp(d, cls) { return d.chips.map(function (c) { return '<div class="' + cls + '"><small>' + c[0] + '</small><strong>' + E(c[1]) + '</strong></div>'; }).join(''); }
  function prof(d, cls) { return d.profs.length ? '<div class="' + cls + '"><div class="nv-av">' + personBadge('') + '</div><div class="nv-pt"><small>' + E(d.role) + '</small><strong>' + names(d) + '</strong></div></div>' : ''; }
  function bars() { var s = ''; for (var i = 0; i < 34; i++) s += '<i style="width:' + (2 + (i * 7 % 5)) + 'px"></i>'; return '<div class="nv-bars">' + s + '</div>'; }
  function root(n, inner) { return '<div class="design-root nv nv' + n + '">' + inner + '</div>'; }

  window.nv31 = function () { var d = D(); return root(31,
    '<div class="tk-top">' + brand() + '<span class="tk-class">EXAM PASS</span></div>' +
    '<div class="tk"><div class="tk-main"><div class="tk-lab">تصريح امتحان · ' + (d.tag ? E(d.tag) : 'EXAM') + '</div>' + title(d, 'tk-ttl', 34) + subj(d, 'tk-sub', 120) +
    '<div class="tk-chips">' + cp(d, 'tk-chip') + '</div>' + prof(d, 'tk-prof') + '</div>' +
    '<div class="tk-cut"></div><div class="tk-stub">' + (d.hasDate ? '<small>التاريخ</small><div class="tk-date">' + (d.dd ? '<b>' + d.dd.d + '</b><span>' + d.dd.m + '</span>' : '') + '</div><em>' + (d.day ? 'يوم ' + E(d.day) : '') + '</em>' : '') + (d.t ? '<small>الوقت</small><div class="tk-time" dir="ltr">' + d.t.clock + '<span>' + d.t.period + '</span></div>' : '') + bars() + '</div></div>'); };

  window.nv32 = function () { var d = D(); return root(32,
    '<div class="cal-top">' + brand() + '</div><div class="cal"><div class="cal-rings"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>' +
    '<div class="cal-head">' + (d.dd ? d.dd.m + ' ' + d.dd.y : 'موعد الامتحان') + '</div>' +
    '<div class="cal-body"><div class="cal-left">' + (d.hasDate ? '<div class="cal-day">' + (d.dd ? d.dd.d : '') + '</div><div class="cal-wd">' + (d.day ? 'يوم ' + E(d.day) : '') + '</div>' : '') + (d.t ? '<div class="cal-time">' + icon('clock') + '<span>' + clock(d) + '</span></div>' : '') + '</div>' +
    '<div class="cal-right">' + title(d, 'cal-ttl', 34) + subj(d, 'cal-sub', 104) + '<div class="cal-chips">' + cp(d, 'cal-chip') + '</div>' + prof(d, 'cal-prof') + '</div></div></div>'); };

  window.nv33 = function () {
    var d = D(), hd = '';
    if (d.t) { var h = Number(d.t.clock.split(':')[0]) % 12, m = Number(d.t.clock.split(':')[1]); hd = '<g transform="rotate(' + ((h + m / 60) * 30) + ' 200 200)"><rect x="192" y="110" width="16" height="100" rx="8" fill="#16213a"/></g><g transform="rotate(' + (m * 6) + ' 200 200)"><rect x="195" y="62" width="10" height="148" rx="5" fill="#16213a"/></g><circle cx="200" cy="200" r="13" fill="#e8483c"/>'; }
    var ticks = ''; for (var i = 0; i < 12; i++) ticks += '<rect x="' + (i % 3 ? 198 : 195) + '" y="22" width="' + (i % 3 ? 4 : 10) + '" height="' + (i % 3 ? 14 : 24) + '" fill="#16213a" transform="rotate(' + (i * 30) + ' 200 200)"/>';
    var svg = '<svg viewBox="0 0 400 400" class="ck-svg"><circle cx="200" cy="200" r="190" fill="#f7f0de" stroke="#16213a" stroke-width="12"/><circle cx="200" cy="200" r="168" fill="none" stroke="#c9a24a" stroke-width="2"/>' + ticks + '<text x="200" y="88" text-anchor="middle" font-family="Cairo" font-weight="900" font-size="30" fill="#16213a">12</text><text x="200" y="330" text-anchor="middle" font-family="Cairo" font-weight="900" font-size="30" fill="#16213a">6</text><text x="326" y="212" text-anchor="middle" font-family="Cairo" font-weight="900" font-size="30" fill="#16213a">3</text><text x="74" y="212" text-anchor="middle" font-family="Cairo" font-weight="900" font-size="30" fill="#16213a">9</text>' + hd + '</svg>';
    return root(33, '<div class="ck-top">' + brand() + '<span class="ck-badge">' + (d.t ? clock(d) : 'موعد الامتحان') + '</span></div><div class="ck-body"><div class="ck-clock">' + svg + (d.hasDate ? '<div class="ck-date">' + when(d) + '</div>' : '') + '</div><div class="ck-info">' + title(d, 'ck-ttl', 36) + subj(d, 'ck-sub', 100) + '<div class="ck-chips">' + cp(d, 'ck-chip') + '</div>' + prof(d, 'ck-prof') + '</div></div>'); };

  window.nv34 = function () { var d = D(); function row(l, v, big) { return v ? '<div class="bd-row"><div class="bd-l">' + l + '</div><div class="bd-v' + (big ? ' big' : '') + '">' + v + '</div></div>' : ''; }
    return root(34, '<div class="bd-top">' + brand() + '<div class="bd-hd"><b>EXAMS</b><span>لوحة الامتحانات</span></div></div><div class="bd-board">' + (d.title || d.tag ? '<div class="bd-ttl">' + title(d, 'bd-tt', 34) + '</div>' : '') +
      (d.subject ? '<div class="bd-row"><div class="bd-l">المادة</div><div class="bd-v big">' + subj(d, 'bd-sub', 66) + '</div></div>' : '') + row('اليوم والتاريخ', d.hasDate ? when(d) : '', 0) + row('الساعة', clock(d), 1) +
      d.chips.map(function (c) { return row(c[0], E(c[1]), 0); }).join('') + (d.profs.length ? '<div class="bd-row"><div class="bd-l">' + E(d.role) + '</div><div class="bd-v"><span class="bd-av">' + personBadge('') + '</span><span class="bd-pn">' + names(d) + '</span></div></div>' : '') + '</div>'); };

  window.nv35 = function () { var d = D(); return root(35,
    '<div class="ch-bar">' + brand() + '<span class="ch-st">متصل الآن</span></div><div class="ch-body">' +
    (d.title || d.tag ? '<div class="ch-b b1"><small>إعلان الكلية</small>' + title(d, 'ch-ttl', 40) + '<time>9:41 ✓✓</time></div>' : '') +
    (d.subject ? '<div class="ch-b b2">' + subj(d, 'ch-sub', 96) + '<time>9:41 ✓✓</time></div>' : '') +
    (d.hasDate || d.t ? '<div class="ch-b b3">' + (d.hasDate ? '<div class="ch-line">' + icon('calendar') + '<strong>' + when(d) + '</strong></div>' : '') + (d.t ? '<div class="ch-line">' + icon('clock') + '<strong>' + clock(d) + '</strong></div>' : '') + '<time>9:42 ✓✓</time></div>' : '') +
    (d.chips.length ? '<div class="ch-b b4">' + cp(d, 'ch-chip') + '<time>9:42 ✓✓</time></div>' : '') + (d.profs.length ? '<div class="ch-b b5">' + prof(d, 'ch-prof') + '<time>9:43 ✓✓</time></div>' : '') + '</div>'); };

  window.nv36 = function () { var d = D(); return root(36,
    '<div class="id-strap"><i></i></div><div class="id-card"><div class="id-slot"></div><div class="id-head">' + brand() + '</div>' +
    '<div class="id-main"><div class="id-photo">' + personBadge('') + '<small>' + E(d.role) + '</small></div><div class="id-data">' + title(d, 'id-ttl', 32) + subj(d, 'id-sub', 92) + '</div></div>' +
    '<div class="id-rows">' + (d.hasDate ? '<div class="id-r"><small>التاريخ</small><strong>' + when(d) + '</strong></div>' : '') + (d.t ? '<div class="id-r"><small>الوقت</small><strong>' + clock(d) + '</strong></div>' : '') + cp(d, 'id-r') + (d.profs.length ? '<div class="id-r wide"><small>' + E(d.role) + '</small><strong>' + names(d) + '</strong></div>' : '') + '</div>' + bars() + '</div>'); };

  window.nv37 = function () { var d = D(); return root(37,
    '<div class="np-mast"><h1>جريدة الكلية</h1><div class="np-meta"><span>كلية التجارة · جامعة المنوفية</span><span>' + (d.hasDate ? when(d) : '') + '</span></div></div>' +
    '<div class="np-head">' + title(d, 'np-ttl', 32) + subj(d, 'np-sub', 112) + '</div><div class="np-cols"><div class="np-col">' +
    (d.hasDate ? '<h4>الموعد</h4><p>' + when(d) + '</p>' : '') + (d.t ? '<h4>الساعة</h4><p>' + clock(d) + '</p>' : '') + (d.chips.length ? '<h4>لمن؟</h4><p>' + d.chips.map(function (c) { return E(c[1]); }).join(' · ') + '</p>' : '') + '</div>' +
    '<div class="np-photo">' + (d.profs.length ? personBadge('') + '<small>' + E(d.role) + ': ' + names(d) + '</small>' : '') + '</div></div>'); };

  window.nv38 = function () { var d = D(); return root(38,
    '<div class="lk-top"><small>' + (d.hasDate ? when(d) : 'موعد الامتحان') + '</small><div class="lk-time" dir="ltr">' + (d.t ? d.t.clock : '--:--') + '</div><em>' + (d.t ? d.t.period : '') + '</em></div><div class="lk-list">' +
    '<div class="lk-n"><div class="lk-app">' + brand() + '<span>الآن</span></div>' + title(d, 'lk-ttl', 40) + subj(d, 'lk-sub', 92) + '</div>' +
    (d.hasDate || d.t ? '<div class="lk-n"><div class="lk-line">' + (d.hasDate ? icon('calendar') + '<strong>' + when(d) + '</strong>' : '') + (d.t ? icon('clock') + '<strong>' + clock(d) + '</strong>' : '') + '</div></div>' : '') +
    (d.chips.length ? '<div class="lk-n lk-cp">' + cp(d, 'lk-chip') + '</div>' : '') + (d.profs.length ? '<div class="lk-n">' + prof(d, 'lk-prof') + '</div>' : '') + '</div>'); };

  window.nv39 = function () { var d = D(); function st(n, l, v, c) { return v ? '<div class="mt-st ' + c + '"><b>' + n + '</b><div><small>' + l + '</small>' + v + '</div></div>' : ''; }
    return root(39, '<div class="mt-top">' + brand() + '<div class="mt-line">' + title(d, 'mt-ttl', 36) + '</div></div><div class="mt-map"><i class="mt-rail"></i>' +
      st(1, 'المحطة الأولى: المادة', d.subject ? subj(d, 'mt-sub', 100) : '', 'c1') + st(2, 'الموعد', d.hasDate ? '<strong>' + when(d) + '</strong>' : '', 'c2') + st(3, 'الساعة', d.t ? '<strong>' + clock(d) + '</strong>' : '', 'c3') +
      st(4, 'لمن؟', d.chips.length ? '<strong>' + d.chips.map(function (c) { return E(c[1]); }).join(' · ') + '</strong>' : '', 'c4') + (d.profs.length ? '<div class="mt-st c5"><b>5</b><div><small>' + E(d.role) + '</small><div class="mt-pr"><span class="nv-av">' + personBadge('') + '</span><strong>' + names(d) + '</strong></div></div></div>' : '') + '</div>'); };

  window.__nvH = { D: D, ttl: ttl, tsz: tsz, ssz: ssz, subj: subj, title: title, names: names, brand: brand, when: when, clock: clock, cp: cp, prof: prof, root: root, E: E, MON: MON };
  Object.keys(NAMES).forEach(function (n) { DESIGN_INFO[n] = { name: NAMES[n][0], tag: NAMES[n][1], hint: NAMES[n][2] }; });
  var src = String(renderInto);
  if (src.indexOf('31:nv31') < 0) {
    var patched = src.replace('30:nx30}', '30:nx30,31:nv31,32:nv32,33:nv33,34:nv34,35:nv35,36:nv36,37:nv37,38:nv38,39:nv39}');
    window.renderInto = (0, eval)('(' + patched + ')');
  }
  var groups = document.querySelector('.design-groups');
  if (groups && !document.querySelector('[data-design="31"]')) {
    var order = [31, 32, 33, 34, 35, 36, 37, 38, 39];
    var sec = document.createElement('section');
    sec.className = 'design-group design-group-featured'; sec.setAttribute('role', 'group');
    sec.innerHTML = '<header class="design-group-head"><div class="design-group-heading"><span class="design-group-kicker"><i>✦</i> جديد</span><h3>تسعة تصميمات بتركيب مختلف</h3><p>كل تصميم له بنية عرض مختلفة: تذكرة، تقويم، ساعة، لوحة مطار، محادثة، كارنيه، جريدة، شاشة قفل، خط مترو.</p></div><span class="design-group-count">09</span></header><div class="designs">' +
      order.map(function (n) { return '<button class="design-card" data-design="' + n + '" type="button" role="radio" aria-checked="false"><span class="mini mini-' + n + '"><i></i><i></i><i></i></span><strong>' + NAMES[n][0] + '</strong><span>' + NAMES[n][1] + '</span></button>'; }).join('') + '</div>';
    groups.insertBefore(sec, groups.firstChild);
    sec.querySelectorAll('[data-design]').forEach(function (b) { b.addEventListener('click', function () { update({ design: Number(b.dataset.design) }); }); });
  }
})();
