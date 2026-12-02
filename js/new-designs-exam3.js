/* Designs 40-48 for the exam studio: nine more layouts, each a different "object" or screen. */
(function () {
  'use strict';
  var H = window.__nvH; if (!H) return;
  var D = H.D, subj = H.subj, title = H.title, names = H.names, brand = H.brand, when = H.when, clock = H.clock, cp = H.cp, root = H.root, E = H.E, ttl = H.ttl, tsz = H.tsz;
  var NAMES = {
    40: ['ورقة الإجابة', 'بابل شيت', 'ورقة تصحيح آلي بدوائر معبّأة وعلامات توقيت على الحافة.'],
    41: ['البردية', 'خرطوشة فرعونية', 'بردية على لازورد وذهب، المادة داخل خرطوشة والموعد على لوح حجري.'],
    42: ['الكتاب المفتوح', 'صفحتان', 'كتاب مفتوح: صفحة للمادة وصفحة للموعد، بشريط علامة.'],
    45: ['الخطاب البريدي', 'بريد جوي', 'ظرف بريد جوي بطابع وختم بريد وعنوان المادة.'],
    46: ['نافذة الكود', 'محرر برمجي', 'نافذة محرر أكواد بأرقام أسطر وألوان.'],
    47: ['المدار', 'نظام شمسي', 'المادة كشمس في المنتصف وحولها أقمار الموعد والوقت.']
  };
  function boxed(l, v, c) { return v ? '<div class="' + c + '"><small>' + l + '</small><strong>' + v + '</strong></div>' : ''; }
  function chipsTxt(d) { return d.chips.map(function (c) { return E(c[1]); }).join(' · '); }
  function av(d) { return d.profs.length ? '<span class="nv-av">' + personBadge('') + '</span>' : ''; }

  window.nv40 = function () { var d = D(); var rows = '';
    ['أ', 'ب', 'ج', 'د'].forEach(function (l, i) { var s = ''; for (var k = 0; k < 4; k++) s += '<i class="' + (k === (i * 2 + 1) % 4 ? 'on' : '') + '">' + ['A', 'B', 'C', 'D'][k] + '</i>'; rows += '<div class="om-row"><b>' + (i + 1) + '</b>' + s + '</div>'; });
    return root(40, '<div class="om-top">' + brand() + '<span class="om-id">ANSWER SHEET</span></div>' + title(d, 'om-ttl', 54) +
      '<div class="om-field om-big"><small>اسم المادة · SUBJECT</small>' + subj(d, 'om-sub', 120) + '</div>' +
      '<div class="om-grid">' + boxed('اليوم والتاريخ', d.hasDate ? when(d) : '', 'om-f') + boxed('الساعة', d.t ? clock(d) : '', 'om-f') + boxed('بيانات الطالب', chipsTxt(d), 'om-f om-wide') + '</div>' +
      '<div class="om-low"><div class="om-bubs">' + rows + '</div>' + (d.profs.length ? '<div class="om-prof">' + av(d) + '<div class="nv-pt"><small>' + E(d.role) + '</small><strong>' + names(d) + '</strong></div></div>' : '') + '</div>'); };

  window.nv41 = function () { var d = D(); return root(41,
    '<div class="pp-sun"></div><div class="pp-top">' + brand() + '</div>' + title(d, 'pp-ttl', 52) +
    (d.subject ? '<div class="pp-cart"><div class="pp-cin">' + subj(d, 'pp-sub', 140) + '</div></div>' : '') +
    '<div class="pp-tab">' + (d.hasDate ? '<div class="pp-cell"><small>اليوم</small><strong>' + when(d) + '</strong></div>' : '') + (d.t ? '<div class="pp-cell"><small>الساعة</small><strong>' + clock(d) + '</strong></div>' : '') + '</div>' +
    (d.chips.length ? '<div class="pp-chips">' + cp(d, 'pp-chip') + '</div>' : '') + (d.profs.length ? '<div class="pp-prof">' + av(d) + '<div class="nv-pt"><small>' + E(d.role) + '</small><strong>' + names(d) + '</strong></div></div>' : '')); };

  window.nv42 = function () { var d = D(); return root(42,
    '<div class="bk-top">' + brand() + '</div><div class="bk"><div class="bk-p bk-r"><span class="bk-no">١</span>' + title(d, 'bk-ttl', 46) + subj(d, 'bk-sub', 96) + (d.chips.length ? '<div class="bk-chips">' + cp(d, 'bk-chip') + '</div>' : '') + '</div>' +
    '<div class="bk-p bk-l"><span class="bk-no">٢</span>' + (d.hasDate ? '<div class="bk-when"><small>الموعد</small><strong>' + when(d) + '</strong></div>' : '') + (d.t ? '<div class="bk-when"><small>الساعة</small><strong class="bk-time">' + clock(d) + '</strong></div>' : '') + (d.profs.length ? '<div class="bk-prof">' + av(d) + '<div class="nv-pt"><small>' + E(d.role) + '</small><strong>' + names(d) + '</strong></div></div>' : '') + '</div><i class="bk-rib"></i></div>'); };

  window.nv45 = function () { var d = D(); return root(45,
    '<div class="ml-edge"></div><div class="ml-head">' + brand() + '<div class="ml-stamp"><i></i><div class="ml-pm"><small>' + (d.dd ? d.dd.m : 'EXAM') + '</small><b>' + (d.dd ? d.dd.d : '★') + '</b><small>' + (d.dd ? d.dd.y : '') + '</small></div></div></div>' +
    '<div class="ml-addr"><small>إلى السادة · TO</small>' + subj(d, 'ml-sub', 140) + title(d, 'ml-ttl', 50) + (d.chips.length ? '<div class="ml-chips">' + chipsTxt(d) + '</div>' : '') + '</div>' +
    '<div class="ml-low"><div class="ml-par"><b>PAR AVION</b>' + (d.hasDate ? '<span>' + when(d) + '</span>' : '') + (d.t ? '<span class="ml-t">' + clock(d) + '</span>' : '') + '</div>' + (d.profs.length ? '<div class="ml-from">' + av(d) + '<div class="nv-pt"><small>من · ' + E(d.role) + '</small><strong>' + names(d) + '</strong></div></div>' : '') + '</div>'); };

  window.nv46 = function () { var d = D(), n = 0; function ln(k, v) { n++; return v ? '<div class="cd-l"><b>' + n + '</b><span class="cd-k">' + k + '</span><span class="cd-v">' + v + '</span></div>' : ''; }
    return root(46,
    '<div class="cd-win"><div class="cd-bar"><i></i><i></i><i></i><span>exam.config</span></div><div class="cd-tabs"><span class="on">exam.json</span><span>level.md</span></div><div class="cd-code">' +
    '<div class="cd-l"><b>0</b><span class="cd-c" style="direction:ltr">// ' + (d.tag ? E(d.tag) : 'exam') + ' · كلية التجارة جامعة المنوفية</span></div>' +
    ln('title', d.title ? '"' + E(d.title) + '"' : '') + (d.subject ? '<div class="cd-l cd-s"><b>' + (++n) + '</b><span class="cd-k">subject</span></div><div class="cd-sw">' + subj(d, 'cd-sub', 104) + '</div>' : '') +
    ln('date', d.hasDate ? when(d) : '') + ln('time', d.t ? clock(d) : '') + ln('group', chipsTxt(d)) + ln('prof', d.profs.length ? names(d) : '') +
    '</div><div class="cd-foot">' + brand() + '</div></div>'); };

  window.nv47 = function () { var d = D(); return root(47,
    '<i class="or-s s1"></i><i class="or-s s2"></i><i class="or-ring o1"></i><i class="or-ring o2"></i><div class="or-top">' + brand() + '</div>' + title(d, 'or-ttl', 56) +
    '<div class="or-sun">' + subj(d, 'or-sub', 118) + '</div>' +
    '<div class="or-moons">' + (d.hasDate ? '<div class="or-m m1"><small>الموعد</small><strong>' + when(d) + '</strong></div>' : '') + (d.t ? '<div class="or-m m2"><small>الساعة</small><strong>' + clock(d) + '</strong></div>' : '') + (d.chips.length ? '<div class="or-m m3"><small>الفئة</small><strong>' + chipsTxt(d) + '</strong></div>' : '') + '</div>' +
    (d.profs.length ? '<div class="or-prof">' + av(d) + '<div class="nv-pt"><small>' + E(d.role) + '</small><strong>' + names(d) + '</strong></div></div>' : '')); };

  Object.keys(NAMES).forEach(function (n) { DESIGN_INFO[n] = { name: NAMES[n][0], tag: NAMES[n][1], hint: NAMES[n][2] }; });
  var src = String(renderInto);
  if (src.indexOf('40:nv40') < 0) {
    var patched = src.replace('39:nv39}', '39:nv39,40:nv40,41:nv41,42:nv42,45:nv45,46:nv46,47:nv47}');
    window.renderInto = (0, eval)('(' + patched + ')');
  }
  var groups = document.querySelector('.design-groups');
  if (groups && !document.querySelector('[data-design="40"]')) {
    var order = [40, 41, 42, 45, 46, 47];
    var sec = document.createElement('section');
    sec.className = 'design-group design-group-featured'; sec.setAttribute('role', 'group');
    sec.innerHTML = '<header class="design-group-head"><div class="design-group-heading"><span class="design-group-kicker"><i>✦</i> جديد</span><h3>ستة تصميمات من عالم تاني</h3><p>ورقة إجابة، بردية، كتاب مفتوح، بريد جوي، محرر أكواد، مدار.</p></div><span class="design-group-count">06</span></header><div class="designs">' +
      order.map(function (n) { return '<button class="design-card" data-design="' + n + '" type="button" role="radio" aria-checked="false"><span class="mini mini-' + n + '"><i></i><i></i><i></i></span><strong>' + NAMES[n][0] + '</strong><span>' + NAMES[n][1] + '</span></button>'; }).join('') + '</div>';
    groups.insertBefore(sec, groups.firstChild);
    sec.querySelectorAll('[data-design]').forEach(function (b) { b.addEventListener('click', function () { update({ design: Number(b.dataset.design) }); }); });
  }
})();
