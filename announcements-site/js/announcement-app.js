(function () {
  'use strict';

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[ch]);
  const DESIGN_IDS = [17, 15, 19, 6, 9, 4, 2, 5, 11, 20, 21, 16, 14, 13, 12, 18, 10, 1, 3];
  const DEFAULT_STYLE = 17;
  const DESIGN_NAMES = {
    1: 'الديوان', 3: 'الرخام', 2: 'الوثيقة', 4: 'الحرم', 5: 'الختم', 6: 'المفكرة',
    9: 'الدفتر', 10: 'المفكرة ثلاثية الأبعاد', 11: 'الظرف الأكاديمي', 12: 'المسودة',
    13: 'دفتر الأفكار', 14: 'المفكرة البنفسجية', 15: 'المكتب', 16: 'المفكرة التحريرية',
    17: 'الباوهاوس', 18: 'دفتر المحاضرة', 19: 'المدار', 20: 'الرواق', 21: 'الجريدة'
  };
  const DESIGN_ART = {
    1: '../assets/images/announcement-scene.webp',
    2: '../assets/images/campus.jpg',
    3: '../assets/images/books.png',
    4: '../assets/images/campus.jpg',
    5: '../assets/images/design-11-wax-seal.png',
    6: '../assets/designs/design-11-planner.svg',
    9: '../assets/images/design-09-notebook-clean.png',
    10: '../assets/images/megaphone.webp',
    11: '../assets/images/design-11-wax-seal.png',
    12: '../assets/designs/design-06-folded-grid.svg',
    13: '../assets/designs/design-06-study-desk.svg',
    14: '../assets/designs/design-14-notes.svg',
    15: '../assets/designs/design-06-study-desk.svg',
    16: '../assets/designs/design-11-planner.svg',
    17: '../assets/designs/design-13-bauhaus.svg',
    18: '../assets/designs/design-14-notes.svg',
    19: '../assets/designs/design-15-flow.svg',
    20: '../assets/designs/design-17-arch.svg',
    21: '../assets/designs/design-18-news.svg'
  };
  const STORE_KEY = 'menoufiaAnnouncementStudio.v1';
  const blankState = () => ({
    mode: 'normal', style: DEFAULT_STYLE, topicEnabled: false, topic: '', content: '', highlights: [],
    date: '', time: '', schedule: [], locations: [], students: [], supervisionTitle: 'تحت إشراف', supervisionPrefix: '', supervisors: [], guidanceText: '', guidanceTitle: 'توجيه مهم', guidanceColor: '#efb34f'
  });
  let state = blankState();
  let activeSelection = null;
  let pagesCache = [];
  let activePreviewPage = 0;
  const stagePages = $('#stagePages');
  const stage = $('#stage');
  const status = $('#status');
  const noticeText = $('#noticeText');

  function setStatus(message, isError = false) {
    status.textContent = message;
    status.classList.toggle('error', !!isError);
  }

  function persist() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) { /* private browsing / storage disabled */ }
  }

  function loadSaved() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw);
      if (!saved || typeof saved !== 'object') return;
      state = { ...blankState(), ...saved };
      if (!['normal', 'students'].includes(state.mode)) state.mode = 'normal';
      if (!DESIGN_IDS.includes(Number(state.style))) state.style = DEFAULT_STYLE;
      if (!Array.isArray(state.schedule)) state.schedule = [];
      if (!state.schedule.length && (state.date || state.time)) state.schedule = [{ id: nextId(), date: state.date || '', time: state.time || '' }];
      state.date = ''; state.time = '';
      state.schedule = state.schedule.filter(x => x && typeof x === 'object').map(x => ({ id: x.id || nextId(), date: String(x.date || ''), time: String(x.time || '') })).slice(0, 8);
      state.highlights = Array.isArray(state.highlights) ? state.highlights.filter(x => x && Number.isInteger(x.start) && Number.isInteger(x.end) && x.start >= 0 && x.end > x.start) : [];
      state.locations = Array.isArray(state.locations) ? state.locations : [];
      state.students = Array.isArray(state.students) ? state.students : [];
      state.supervisors = Array.isArray(state.supervisors) ? state.supervisors.slice(0, 5) : [];
      state.supervisionTitle = typeof state.supervisionTitle === 'string' ? state.supervisionTitle : 'تحت إشراف';
      state.supervisionPrefix = typeof state.supervisionPrefix === 'string' ? state.supervisionPrefix : '';
      state.guidanceText = typeof state.guidanceText === 'string' ? state.guidanceText : '';
      state.guidanceTitle = typeof state.guidanceTitle === 'string' ? state.guidanceTitle : 'توجيه مهم';
      state.guidanceColor = /^#[0-9a-f]{6}$/i.test(state.guidanceColor || '') ? state.guidanceColor : '#efb34f';
      state.highlights = state.highlights.map(item => ({ ...item, style: ['frame','fill','underline','double','pill','marker'].includes(item.style) ? item.style : 'frame', color: /^#[0-9a-f]{6}$/i.test(item.color || '') ? item.color : '' }));
    } catch (e) { state = blankState(); }
  }

  function formatWeekday(value) {
    if (!value) return '';
    const [year, month, day] = value.split('-');
    if (!year || !month || !day) return '';
    const dateObject = new Date(Number(year), Number(month) - 1, Number(day));
    return new Intl.DateTimeFormat('ar-EG', { weekday: 'long' }).format(dateObject);
  }

  function formatDate(value) {
    if (!value) return '';
    const [year, month, day] = value.split('-');
    if (!year || !month || !day) return value;
    return `${formatWeekday(value)}، ${Number(day)}/${Number(month)}/${year}`;
  }

  function renderScheduleEditor() {
    const root = $('#scheduleEditor');
    if (!root) return;
    if (!state.schedule.length) {
      root.innerHTML = '<p class="hint">لم تضف موعدًا بعد. التاريخ والوقت اختياريان، ويمكنك إضافة أكثر من يوم أو ساعة.</p>';
      return;
    }
    root.innerHTML = state.schedule.map((row, index) => `<div class="dynamic-row schedule-row" data-schedule-row="${index}">
      <div class="dynamic-row-main">
        <label class="field"><span>التاريخ${state.schedule.length > 1 ? ` (${index + 1})` : ''}</span><input type="date" data-schedule-date="${index}" value="${escapeHtml(row.date)}">${row.date ? `<small class="date-weekday-hint">اليوم: ${escapeHtml(formatWeekday(row.date))}</small>` : ''}</label>
        <label class="field"><span>الوقت${state.schedule.length > 1 ? ` (${index + 1})` : ''}</span><input type="time" data-schedule-time="${index}" value="${escapeHtml(row.time)}"></label>
      </div>
      <button type="button" class="row-delete" data-delete-schedule="${index}" aria-label="حذف الموعد">×</button>
    </div>`).join('');
  }

  function addSchedule() {
    if (state.schedule.length >= 8) { setStatus('الحد الأقصى 8 مواعيد.'); return; }
    const prev = state.schedule[state.schedule.length - 1];
    state.schedule.push({ id: nextId(), date: '', time: prev ? prev.time : '' });
    persist(); renderScheduleEditor(); renderPreview();
  }

  function getPlaceLabel(place) {
    if (!place) return '';
    const value = String(place.value || '').trim();
    if (!value) return '';
    if (place.type === 'amphitheater') return `مدرج ${value}`;
    if (place.type === 'hall') return `قاعة ${value}`;
    return value;
  }

  function collectMeta() {
    const meta = [];
    const rows = (state.schedule || []).filter(r => r.date || r.time);
    if (rows.length === 1) {
      if (rows[0].date) meta.push({ icon: '▦', label: 'التاريخ', value: formatDate(rows[0].date) });
      if (rows[0].time) meta.push({ icon: '◷', label: 'الوقت', value: rows[0].time });
    } else {
      rows.forEach((r, i) => {
        const value = [r.date ? formatDate(r.date) : '', r.time || ''].filter(Boolean).join(' — ');
        meta.push({ icon: i + 1 < 10 ? String(i + 1) : '▦', label: r.date && r.time ? 'التاريخ والوقت' : r.date ? 'التاريخ' : 'الوقت', value });
      });
    }
    (state.locations || []).forEach(place => {
      const value = getPlaceLabel(place);
      if (value) meta.push({ icon: '⌖', label: 'المكان', value });
    });
    return meta;
  }

  // ======================================================================
  // Smart word-based pagination
  //  - a normal page holds 150–180 words (more room because the extra panels
  //    live only on the last page)
  //  - the last page holds ~140 words because it also carries: guidance,
  //    "تحت إشراف", date / time / place
  //  - the last page never has fewer than 30 words (words move back to it)
  //  - the font is auto-fitted on every page, and pagination is verified by
  //    real measurement so nothing is ever clipped or hidden.
  // ======================================================================
  const CAP_FULL = 180;
  const MIN_LAST = 30;
  const FONT_MAX = 41;
  const FONT_MIN = 22;
  const STUDENT_WEIGHT = 6;
  const GAP = 14;

  const normalizedContent = () => String(state.content || '').replace(/\r\n?/g, '\n');
  const supervisorNames = () => (state.supervisors || []).map(item => String(item.name || '').trim()).filter(Boolean).slice(0, 5);
  const rowWords = row => (row && row.type === 'text' && row.text ? (row.text.match(/\S+/gu) || []).length : 0);

  function studentItems() {
    const out = [];
    (state.students || []).forEach((student, index) => {
      const name = String(student.name || '').trim();
      if (!name) return;
      const details = Array.isArray(student.details) ? student.details : [];
      const info = details.map(item => {
        const label = String(item.label || '').trim();
        const value = String(item.value || '').trim();
        return label && value ? `${label}: ${value}` : value || label;
      }).filter(Boolean).join('  ·  ');
      out.push({ t: 's', w: STUDENT_WEIGHT, row: { type: 'student', index: index + 1, name, info } });
    });
    return out;
  }

  function buildItems() {
    const items = [];
    const source = normalizedContent();
    let offset = 0, pIndex = 0, pendingGap = false;
    const paragraphs = source.split('\n');
    paragraphs.forEach((paragraph, i) => {
      const regex = /\S+/gu;
      let match, any = false;
      while ((match = regex.exec(paragraph)) !== null) {
        if (pendingGap && items.length) items.push({ t: 'gap', w: 0, start: offset, end: offset });
        pendingGap = false;
        items.push({ t: 'w', w: 1, p: pIndex, start: offset + match.index, end: offset + match.index + match[0].length });
        any = true;
      }
      if (any) pIndex++; else pendingGap = true;
      offset += paragraph.length + (i < paragraphs.length - 1 ? 1 : 0);
    });
    if (state.mode === 'students') studentItems().forEach(it => items.push(it));
    return items;
  }

  function rowsFor(items, a, b) {
    const source = normalizedContent();
    const rows = [];
    let cur = null;
    for (let i = a; i < b; i++) {
      const it = items[i];
      if (it.t === 'w') {
        if (cur && cur.p === it.p) cur.end = it.end;
        else { cur = { type: 'text', p: it.p, start: it.start, end: it.end }; rows.push(cur); }
      } else if (it.t === 'gap') {
        cur = null;
        if (rows.length) rows.push({ type: 'text', text: '', start: it.start, end: it.end, gap: true });
      } else { cur = null; rows.push(it.row); }
    }
    while (rows.length && rows[rows.length - 1].gap) rows.pop();
    rows.forEach(r => { if (r.type === 'text' && !r.gap) r.text = source.slice(r.start, r.end); });
    return rows;
  }

  // ---- real measurement in a hidden 1200×1200 host -----------------------
  let measureHost = null;
  function getMeasureHost() {
    if (!measureHost) {
      measureHost = document.createElement('div');
      measureHost.className = 'announcement-studio export-render-host';
      measureHost.setAttribute('aria-hidden', 'true');
      measureHost.style.cssText = 'position:fixed;left:-300vw;top:0;width:1200px;height:1200px;pointer-events:none;visibility:hidden;z-index:-1;';
      document.body.appendChild(measureHost);
    }
    return measureHost;
  }

  function fitPoster(poster) {
    const body = $('.notice-body', poster);
    if (!body) return true;
    const topic = $('.notice-topic', poster);
    const stack = ['.notice-meta', '.notice-supervision', '.notice-guidance'].map(sel => $(sel, poster)).filter(Boolean);
    // stack the extra panels from the bottom up, with real measured heights
    let cursor = 118;
    stack.forEach(el => {
      el.style.bottom = `${cursor}px`;
      cursor += el.offsetHeight + GAP;
    });
    const bodyTop = topic ? topic.offsetTop + topic.offsetHeight + 16 : 214;
    const bodyBottom = stack.length ? 1200 - cursor + 2 : 1092;
    const height = Math.max(60, bodyBottom - bodyTop);
    body.style.top = `${bodyTop}px`;
    body.style.height = `${height}px`;
    const overflow = () => body.scrollHeight - body.clientHeight > 1 || body.scrollWidth - body.clientWidth > 1;
    let lo = FONT_MIN, hi = FONT_MAX, best = FONT_MIN;
    body.style.setProperty('--nl', `${hi}px`);
    if (!overflow()) return true;
    while (lo <= hi) {
      const mid = (lo + hi) >> 1;
      body.style.setProperty('--nl', `${mid}px`);
      if (!overflow()) { best = mid; lo = mid + 1; } else hi = mid - 1;
    }
    body.style.setProperty('--nl', `${best}px`);
    return !overflow();
  }

  function layoutPage(rows, isFirst, isLast, styleId, index = 0, total = 1) {
    const host = getMeasureHost();
    host.innerHTML = buildPageMarkup(rows, index, total, styleId, isFirst, isLast);
    const poster = host.firstElementChild;
    const fits = fitPoster(poster);
    const html = poster.outerHTML;
    host.innerHTML = '';
    return { fits, html };
  }

  function fittedMarkup(rows, index, total, styleId) {
    return layoutPage(rows, index === 0, index === total - 1, styleId, index, total).html;
  }

  function paginateRows(styleId = state.style) {
    const items = buildItems();
    if (!items.length) return [[{ type: 'empty', text: 'اكتب نص الإعلان ليظهر هنا' }]];
    const N = items.length;
    const prefix = [0];
    items.forEach(it => prefix.push(prefix[prefix.length - 1] + it.w));
    const W = prefix[N];
    const hasExtras = collectMeta().length > 0 || supervisorNames().length > 0 || !!String(state.guidanceText || '').trim();
    const CAP_LAST = hasExtras ? 140 : CAP_FULL;

    const fits = (a, b, isFirst, isLast) => layoutPage(rowsFor(items, a, b), isFirst, isLast, styleId).fits;
    const weightEnd = (a, cap) => { let e = a + 1; while (e < N && prefix[e + 1] - prefix[a] <= cap) e++; return e; };
    const maxFit = (a, isFirst, isLast, cap, limit) => {
      let lo = a + 1, hi = Math.min(limit, weightEnd(a, cap));
      if (lo >= hi) return lo;
      if (!fits(a, lo, isFirst, isLast)) return lo;
      while (lo < hi) {
        const mid = (lo + hi + 1) >> 1;
        if (fits(a, mid, isFirst, isLast)) lo = mid; else hi = mid - 1;
      }
      return lo;
    };

    // ---- plan --------------------------------------------------------
    let ranges;
    if (W <= CAP_FULL && (W <= CAP_LAST || fits(0, N, true, true))) {
      ranges = [[0, N]];
    } else {
      let n = 2;
      while ((n - 1) * CAP_FULL + CAP_LAST < W) n++;
      const last = Math.max(MIN_LAST, W - (n - 1) * CAP_FULL);
      const nonLast = W - last;
      ranges = [];
      let a = 0;
      for (let k = 1; k < n; k++) {
        const target = Math.round(nonLast * k / (n - 1));
        let b = a + 1;
        while (b < N && prefix[b] < target) b++;
        b = Math.min(b, N - (n - k));
        if (b <= a) b = a + 1;
        ranges.push([a, b]);
        a = b;
      }
      ranges.push([a, N]);
    }

    // ---- verify by real measurement; move overflow forward -----------
    let i = 0, guard = 0;
    while (i < ranges.length && guard++ < 200) {
      const [a, b] = ranges[i];
      const isFirst = i === 0, isLast = i === ranges.length - 1;
      if (!fits(a, b, isFirst, isLast)) {
        if (isLast && ranges.length >= 1 && b - a > 1) {
          let e = maxFit(a, isFirst, false, CAP_FULL, b);
          if (e >= b) e = b - 1;
          while (e > a + 1 && prefix[b] - prefix[e] < MIN_LAST) e--;
          ranges[i] = [a, e];
          ranges.push([e, b]);
        } else if (!isLast) {
          const e = maxFit(a, isFirst, false, Infinity, b);
          if (e < b) { ranges[i] = [a, e]; ranges[i + 1][0] = e; }
        }
      }
      i++;
    }

    // ---- last page must keep at least MIN_LAST words -----------------
    if (ranges.length > 1) {
      const [la, lb] = ranges[ranges.length - 1];
      if (prefix[lb] - prefix[la] < MIN_LAST) {
        const [pa, pb] = ranges[ranges.length - 2];
        let nb = pb;
        while (nb > pa + 1 && prefix[lb] - prefix[nb] < MIN_LAST) nb--;
        if (nb < pb && fits(nb, lb, false, true)) {
          ranges[ranges.length - 2] = [pa, nb];
          ranges[ranges.length - 1] = [nb, lb];
        }
      }
    }
    // ---- balance: pages before the last one should stay near 150–180 words ----
    if (ranges.length > 2) {
      const weightOf = ([a, b]) => prefix[b] - prefix[a];
      const nonLast = ranges.slice(0, -1);
      const total = nonLast.reduce((n, r) => n + weightOf(r), 0);
      if (nonLast.some(r => weightOf(r) < 145) && total >= 140 * nonLast.length) {
        const k = nonLast.length;
        const next = [];
        let a = 0;
        for (let j = 1; j <= k; j++) {
          const target = Math.round(total * j / k);
          let b = a + 1;
          while (b < ranges[k - 1][1] && prefix[b] < target) b++;
          if (j === k) b = ranges[k - 1][1];
          next.push([a, b]);
          a = b;
        }
        const ok = next.every((r, j) => weightOf(r) <= CAP_FULL && fits(r[0], r[1], j === 0, false));
        if (ok) next.forEach((r, j) => { ranges[j] = r; });
      }
    }
    return ranges.map(([a, b]) => rowsFor(items, a, b));
  }

  function markedLine(text, start, end) {
    if (!text) return '&nbsp;';
    const ranges = (state.highlights || [])
      .map(item => ({ start: Math.max(start, item.start), end: Math.min(end, item.end), style: item.style || 'frame', color: item.color || '' }))
      .filter(item => item.end > item.start)
      .sort((a, b) => a.start - b.start);
    if (!ranges.length) return escapeHtml(text);
    let output = '';
    let cursor = start;
    ranges.forEach(range => {
      if (range.start > cursor) output += escapeHtml(noticeText.value.slice(cursor, range.start));
      const s = Math.max(cursor, range.start);
      if (range.end > s) {
        const markStyle = ['frame','fill','underline','double','pill','marker'].includes(range.style) ? range.style : 'frame';
        output += `<span class="notice-mark mark-${markStyle}" style="--mark-custom:${escapeHtml(range.color || '')}">${escapeHtml(noticeText.value.slice(s, range.end))}</span>`;
      }
      cursor = Math.max(cursor, range.end);
    });
    if (cursor < end) output += escapeHtml(noticeText.value.slice(cursor, end));
    return output || escapeHtml(text);
  }

  function studentHtml(row) {
    return `<div class="notice-student-row"><span class="notice-student-number">${row.index}</span><div class="notice-student-copy"><strong>${escapeHtml(row.name)}</strong>${row.info ? `<small>${escapeHtml(row.info)}</small>` : ''}</div></div>`;
  }

  function renderRows(rows) {
    let html = '';
    let buf = [];
    const flush = () => { if (buf.length) { html += `<div class="notice-students">${buf.join('')}</div>`; buf = []; } };
    rows.forEach(row => {
      if (row.type === 'student') { buf.push(studentHtml(row)); return; }
      flush();
      if (row.type === 'empty') html += `<p class="notice-line notice-empty">${escapeHtml(row.text)}</p>`;
      else html += `<p class="notice-line${row.text ? '' : ' is-empty'}">${markedLine(row.text, row.start, row.end)}</p>`;
    });
    flush();
    return html;
  }

  function renderMeta(meta) {
    if (!meta.length) return '';
    return `<section class="notice-meta" aria-label="التاريخ والوقت والمكان">${meta.map(item => `
      <div class="notice-meta-chip"><span class="notice-meta-icon">${escapeHtml(item.icon)}</span><span class="notice-meta-copy"><small>${escapeHtml(item.label)}</small><strong>${escapeHtml(item.value)}</strong></span></div>
    `).join('')}</section>`;
  }

  function renderSupervisionMarkup() {
    const names = (state.supervisors || []).map(item => String(item.name || '').trim()).filter(Boolean).slice(0, 5);
    if (!names.length) return '';
    const title = String(state.supervisionTitle || '').trim() || 'تحت إشراف';
    const prefix = String(state.supervisionPrefix || '').trim();
    return `<section class="notice-supervision" aria-label="${escapeHtml(title)}">
      <h3>${escapeHtml(title)}</h3>
      <div class="notice-supervision-list sup-count-${names.length}">${names.map(name => `<div class="notice-supervisor"><strong>${escapeHtml(prefix ? `${prefix} ${name}` : name)}</strong></div>`).join('')}</div>
    </section>`;
  }

  function renderGuidanceMarkup() {
    const text = String(state.guidanceText || '').trim();
    if (!text) return '';
    const color = /^#[0-9a-f]{6}$/i.test(state.guidanceColor || '') ? state.guidanceColor : '#efb34f';
    const gTitle = String(state.guidanceTitle ?? 'توجيه مهم').trim();
    return `<section class="notice-guidance" style="--guidance-color:${escapeHtml(color)}" aria-label="توجيه عاجل"><span class="notice-guidance-icon">!</span><div>${gTitle ? `<small>${escapeHtml(gTitle)}</small>` : ''}<strong>${escapeHtml(text)}</strong></div></section>`;
  }

  function buildPageMarkup(pageRows, index, total, styleId, forceFirst, forceLast) {
    const isFirst = forceFirst !== undefined ? forceFirst : index === 0;
    const isLast = forceLast !== undefined ? forceLast : index === total - 1;
    const topic = isFirst && state.topicEnabled ? String(state.topic || '').trim() : '';
    const meta = isLast ? collectMeta() : [];
    const supervision = isLast ? renderSupervisionMarkup() : '';
    const supervisorCount = supervision ? Math.min(5, (state.supervisors || []).filter(item => String(item.name || '').trim()).length) : 0;
    const art = DESIGN_ART[styleId] || DESIGN_ART[1];
    const guidance = isLast ? renderGuidanceMarkup() : '';
    const pageClasses = `poster notice-page nd-${styleId}${topic ? ' has-topic' : ''}${meta.length ? ' has-meta' : ''}${supervision ? ` has-supervision sup-count-${supervisorCount}` : ''}${guidance ? ' has-guidance' : ''}`;
    const titleSize = topic.length > 62 ? 43 : topic.length > 43 ? 50 : topic.length > 27 ? 56 : 64;
    const pageNum = total > 1 ? `<span class="pages-count" dir="ltr">${index + 1} / ${total}</span>` : '<span class="pages-count">إعلان الكلية</span>';
    return `<article class="${pageClasses}" dir="rtl" data-page="${index + 1}">
      <div class="notice-bg-orbit"></div>
      <header class="notice-header">
        <div class="notice-brand"><img src="../assets/images/university-logo.png" alt=""><div class="notice-brand-copy"><strong>كلية التجارة</strong><span>جامعة المنوفية · Menoufia University</span></div></div>
      </header>
      ${topic ? `<div class="notice-topic"><span style="font-size:${titleSize}px">${escapeHtml(topic)}</span></div>` : ''}
      <section class="notice-body">${renderRows(pageRows)}</section>
      ${guidance}
      ${supervision}
      ${meta.length ? renderMeta(meta) : ''}
      <img class="notice-art" src="${art}" alt="">
      <footer class="notice-footer"><span>كلية التجارة — جامعة المنوفية</span>${pageNum}</footer>
      <span class="dsig" dir="ltr">Design Ahmed Mousa</span>
    </article>`;
  }

  let previewTimer = null;
  function renderPreview() {
    clearTimeout(previewTimer);
    previewTimer = setTimeout(renderPreviewNow, 80);
  }

  function renderPreviewNow() {
    clearTimeout(previewTimer);
    const pages = paginateRows();
    pagesCache = pages;
    const count = pages.length;
    if (activePreviewPage >= count) activePreviewPage = count - 1;
    stagePages.innerHTML = pages.map((rows, index) => `<div class="stage-page-shell${count === 1 ? ' single-page' : ''}${index === activePreviewPage ? '' : ' is-preview-hidden'}"><span class="page-label">الصفحة ${index + 1}</span>${fittedMarkup(rows, index, count, state.style)}</div>`).join('');
    adjustPreviewScales();
    $$('.design-card').forEach(button => {
      const active = Number(button.dataset.style) === Number(state.style);
      button.classList.toggle('is-on', active);
      button.setAttribute('aria-checked', String(active));
    });
    $$('[data-mode]').forEach(button => {
      const active = button.dataset.mode === state.mode;
      button.classList.toggle('is-on', active);
      button.setAttribute('aria-pressed', String(active));
    });
    $('#studentsCard').hidden = state.mode !== 'students';
    $('#supervisionCard').hidden = false;
    $('#studentGuidanceBtn').hidden = state.mode !== 'students';
    $('#guidanceInput').value = state.guidanceText || '';
    const gt = $('#guidanceTitleInput'); if (gt && document.activeElement !== gt) gt.value = state.guidanceTitle ?? 'توجيه مهم';
    $('#guidanceColorInput').value = state.guidanceColor || '#efb34f';
    $('#addSupervisorBtn').disabled = (state.supervisors || []).length >= 5;
    $('#addSupervisorBtn').textContent = (state.supervisors || []).length >= 5 ? 'تم الوصول إلى الحد الأقصى (5)' : '＋ إضافة اسم تحت الإشراف';
    renderPreviewStrip(count);
    const wordList = pages.map((rows, i) => { const w = rows.reduce((n, r) => n + rowWords(r), 0); const st = rows.filter(r => r.type === 'student').length; return `ص${i + 1}: ${st ? `${w} كلمة + ${st} طالب` : `${w} كلمة`}`; }).join(' · ');
    $('#pageHint').textContent = count === 1
      ? `إعلان من صفحة واحدة (${wordList}). عند زيادة النص سيُقسّم تلقائيًا بشكل ذكي: 150–180 كلمة في الصفحة، ومساحة محفوظة للإشراف والتاريخ والمكان في الصفحة الأخيرة.`
      : `الإعلان مقسّم تلقائيًا إلى ${count} صفحات (${wordList}). التاريخ والوقت والمكان وتحت الإشراف تظهر في الصفحة الأخيرة، وحجم الخط يتظبط تلقائيًا ليظهر كل الكلام.`;
    const multi = count > 1;
    $('#downloadPng').textContent = multi ? `تحميل ${count} صفحات PNG` : 'تحميل PNG';
  }

  function renderPreviewStrip(count) {
    const root = $('#previewStrip');
    if (!root) return;
    root.innerHTML = Array.from({ length: count }, (_, i) => `<button type="button" class="preview-page-tab${i === activePreviewPage ? ' is-active' : ''}" data-preview-page="${i}" aria-label="معاينة الصفحة ${i + 1}" aria-pressed="${i === activePreviewPage}">الصفحة ${i + 1}</button>`).join('');
    root.classList.toggle('is-hidden', count < 2);
  }

  function adjustPreviewScales() {
    $$('.stage-page-shell', stagePages).forEach(shell => {
      const poster = $('.notice-page', shell);
      if (!poster) return;
      const scale = shell.clientWidth / 1200;
      poster.style.transform = `scale(${scale})`;
    });
  }

  function renderTopicControl() {
    const button = $('#topicToggle');
    button.classList.toggle('on', !!state.topicEnabled);
    button.setAttribute('aria-checked', String(!!state.topicEnabled));
    $('#topicField').hidden = !state.topicEnabled;
    $('#topicInput').value = state.topic || '';
  }

  const STYLE_NAMES = { frame: 'إطار', fill: 'خلفية', underline: 'سفلي', double: 'مزدوج', pill: 'شارة', marker: 'قلم' };
  function renderHighlightChips() {
    const root = $('#savedHighlights');
    root.innerHTML = (state.highlights || []).map((range, index) => {
      const label = noticeText.value.slice(range.start, range.end).trim();
      const styleName = STYLE_NAMES[range.style || 'frame'] || 'إطار';
      return `<span class="saved-mark"><button type="button" class="saved-mark-label" data-edit-highlight="${index}" title="اضغط لتعديل نوع التمييز أو لونه"><i class="mark-dot" style="background:${escapeHtml(range.color || '#f0c76b')}"></i>${escapeHtml(label || `تمييز ${index + 1}`)}</button> <small>${styleName}</small><button type="button" data-remove-highlight="${index}" aria-label="حذف التمييز">×</button></span>`;
    }).join('');
  }

  function renderLocationEditor() {
    const root = $('#locationsEditor');
    if (!state.locations.length) {
      root.innerHTML = '<p class="hint">لم تضف أي مكان بعد. إضافة المكان اختيارية.</p>';
      return;
    }
    root.innerHTML = state.locations.map((place, index) => {
      const type = place.type || 'amphitheater';
      const selectValues = type === 'amphitheater'
        ? ['أ', 'ب', 'ج', 'د'].map(v => `<option value="${v}" ${place.value === v ? 'selected' : ''}>مدرج ${v}</option>`).join('')
        : type === 'hall'
          ? Array.from({ length: 16 }, (_, i) => String(i + 1)).map(v => `<option value="${v}" ${place.value === v ? 'selected' : ''}>قاعة ${v}</option>`).join('')
          : '';
      return `<div class="dynamic-row" data-location-row="${index}">
        <div class="dynamic-row-main">
          <label class="field"><span>نوع المكان</span><select data-location-type="${index}"><option value="amphitheater" ${type === 'amphitheater' ? 'selected' : ''}>مدرج</option><option value="hall" ${type === 'hall' ? 'selected' : ''}>قاعة</option><option value="custom" ${type === 'custom' ? 'selected' : ''}>اكتب بنفسك</option></select></label>
          ${type === 'custom'
            ? `<label class="field"><span>اسم المكان</span><input data-location-value="${index}" value="${escapeHtml(place.value || '')}" placeholder="مثال: مكتب شؤون الطلاب"></label>`
            : `<label class="field"><span>اختيار ${type === 'hall' ? 'القاعة' : 'المدرج'}</span><select data-location-value="${index}">${selectValues || (type === 'hall' ? '<option value="1">قاعة 1</option>' : '<option value="أ">مدرج أ</option>')}</select></label>`}
        </div>
        <button type="button" class="row-delete" data-delete-location="${index}" aria-label="حذف المكان">×</button>
      </div>`;
    }).join('');
  }

  function renderStudentsEditor() {
    const root = $('#studentsEditor');
    if (!state.students.length) {
      root.innerHTML = '<p class="hint">لم تتم إضافة أسماء بعد. استخدم زر «إضافة طالب» للبدء.</p>';
      return;
    }
    root.innerHTML = state.students.map((student, index) => {
      const details = Array.isArray(student.details) ? student.details : [];
      return `<div class="student-row" data-student-row="${index}">
        <label class="field"><span>اسم الطالب رقم ${index + 1}</span><input data-student-name="${index}" value="${escapeHtml(student.name || '')}" placeholder="اكتب اسم الطالب" dir="auto"></label>
        <div class="student-tools"><button type="button" class="student-extra-toggle" data-toggle-student-details="${index}">${student.showDetails ? 'إخفاء المعلومات' : '＋ معلومات إضافية'}</button></div>
        <button type="button" class="row-delete" data-delete-student="${index}" aria-label="حذف الطالب">×</button>
        ${student.showDetails ? `<div class="student-details">
          ${details.map((item, detailIndex) => `<div class="student-detail-row"><label class="field"><span>نوع المعلومة</span><input data-student-detail-label="${index}" data-detail-index="${detailIndex}" value="${escapeHtml(item.label || '')}" placeholder="مثال: الفرقة"></label><label class="field"><span>البيانات</span><input data-student-detail-value="${index}" data-detail-index="${detailIndex}" value="${escapeHtml(item.value || '')}" placeholder="مثال: الثالثة"></label><button type="button" class="row-delete" data-delete-student-detail="${index}" data-detail-index="${detailIndex}" aria-label="حذف المعلومة">×</button></div>`).join('')}
          <button type="button" class="btn btn-quiet add-row-btn" data-add-student-detail="${index}">＋ إضافة معلومة أخرى</button>
        </div>` : ''}
      </div>`;
    }).join('');
  }

  function renderSupervisorsEditor() {
    const root = $('#supervisorsEditor');
    const titleInput = $('#supervisionTitleInput');
    if (titleInput) titleInput.value = state.supervisionTitle || 'تحت إشراف';
    const prefixInput = $('#supervisionPrefixInput');
    if (prefixInput) prefixInput.value = state.supervisionPrefix || '';
    if (!state.supervisors.length) {
      root.innerHTML = '<p class="hint">لم تضف أسماء تحت الإشراف بعد. هذا القسم اختياري.</p>';
      return;
    }
    root.innerHTML = state.supervisors.map((supervisor, index) => `
      <div class="supervisor-editor-row" data-supervisor-row="${index}">
        <label class="field"><span>الاسم رقم ${index + 1}</span><input type="text" data-supervisor-name="${index}" value="${escapeHtml(supervisor.name || '')}" placeholder="اسم المشرف أو المسؤول" dir="auto"></label>
        <button type="button" class="row-delete" data-delete-supervisor="${index}" aria-label="حذف الاسم">×</button>
      </div>`).join('');
  }

  function renderAllControls() {
    renderScheduleEditor();
    noticeText.value = state.content || '';
    renderTopicControl();
    renderHighlightChips();
    renderLocationEditor();
    renderStudentsEditor();
    renderSupervisorsEditor();
    renderPreview();
  }

  function saveHighlight() {
    const selectionStart = noticeText.selectionStart;
    const selectionEnd = noticeText.selectionEnd;
    const selected = selectionEnd > selectionStart
      ? { start: selectionStart, end: selectionEnd }
      : activeSelection;
    if (!selected || selected.end <= selected.start) {
      setStatus('حدد كلمة أو عبارة داخل نص الإعلان أولًا، ثم اضغط «حفظ التمييز».');
      noticeText.focus();
      return;
    }
    const range = { ...selected, style: $('#highlightStyle').value || 'frame', color: $('#highlightColor').value || '#f0c76b' };
    // Avoid nested spans: a newly saved selection replaces any older selection it overlaps.
    state.highlights = (state.highlights || []).filter(item => item.end <= range.start || item.start >= range.end);
    state.highlights.push(range); learnFrom(range);
    state.highlights.sort((a, b) => a.start - b.start);
    activeSelection = null;
    persist();
    renderHighlightChips();
    renderPreview();
    $('#selectionHint').textContent = `تم حفظ «${noticeText.value.slice(range.start, range.end)}» بشكل ${$('#highlightStyle option:checked').textContent}. يمكنك تحديد عبارة أخرى واختيار شكل مختلف.`;
  }

  function removeHighlight(index) {
    ignoreIfAuto(state.highlights[index]);
    state.highlights.splice(index, 1);
    persist(); renderHighlightChips(); renderPreview();
  }

  function nextId() { return `${Date.now()}-${Math.floor(Math.random() * 100000)}`; }

  function addLocation() {
    state.locations.push({ id: nextId(), type: 'amphitheater', value: 'أ' });
    persist(); renderLocationEditor(); renderPreview();
  }

  function addStudent() {
    state.students.push({ id: nextId(), name: '', showDetails: false, details: [] });
    persist(); renderStudentsEditor(); renderPreview();
    const inputs = $$('[data-student-name]');
    if (inputs.length) inputs[inputs.length - 1].focus();
  }

  function addSupervisor() {
    if ((state.supervisors || []).length >= 5) {
      setStatus('يمكن إضافة 5 أسماء فقط تحت الإشراف.');
      return;
    }
    state.supervisors.push({ id: nextId(), name: '' });
    persist(); renderSupervisorsEditor(); renderPreview();
    const inputs = $$('[data-supervisor-name]');
    if (inputs.length) inputs[inputs.length - 1].focus();
  }

  function setMode(mode) {
    state.mode = mode === 'students' ? 'students' : 'normal';
    persist(); renderPreview();
  }

  function getPlainPost() {
    const parts = [];
    if (state.topicEnabled && state.topic.trim()) parts.push(state.topic.trim());
    if (state.content.trim()) parts.push(state.content.trim());
    const meta = collectMeta();
    if (meta.length) parts.push(meta.map(item => `${item.label}: ${item.value}`).join('\n'));
    if (state.mode === 'students') {
      const names = state.students.map((student, index) => {
        const name = String(student.name || '').trim();
        if (!name) return '';
        const details = (student.details || []).map(item => `${item.label || ''}: ${item.value || ''}`).filter(v => v.replace(/[:\s]/g, '')).join('، ');
        return `${index + 1}. ${name}${details ? ` — ${details}` : ''}`;
      }).filter(Boolean);
      if (names.length) parts.push(names.join('\n'));
    }
    const supervisors = (state.supervisors || []).map(item => String(item.name || '').trim()).filter(Boolean);
    if (supervisors.length) {
      const prefix = String(state.supervisionPrefix || '').trim();
      parts.push(`${String(state.supervisionTitle || 'تحت إشراف').trim() || 'تحت إشراف'}: ${supervisors.map(name => prefix ? `${prefix} ${name}` : name).join('، ')}`);
    }
    if (String(state.guidanceText || '').trim()) parts.push(`${String(state.guidanceTitle ?? 'توجيه مهم').trim() || 'توجيه'}: ${String(state.guidanceText).trim()}`);
    return parts.join('\n\n');
  }

  function copyPost() {
    const value = getPlainPost();
    if (!value) { setStatus('لا يوجد نص لنسخه بعد.'); return; }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(value).then(() => setStatus('تم نسخ نص الإعلان.')).catch(() => fallbackCopy(value));
    } else fallbackCopy(value);
  }

  function fallbackCopy(value) {
    const temp = document.createElement('textarea');
    temp.value = value; document.body.appendChild(temp); temp.select();
    try { document.execCommand('copy'); setStatus('تم نسخ نص الإعلان.'); }
    catch (e) { setStatus('لم يتم النسخ تلقائيًا. حدّد النص وانسخه يدويًا.', true); }
    temp.remove();
  }

  function sample() {
    state = {
      ...blankState(), mode: 'normal', style: state.style, topicEnabled: true,
      topic: 'تنبيه مهم لطلاب الكلية',
      content: 'تعلن إدارة كلية التجارة عن اقتراب آخر موعد لسداد المصروفات الدراسية للعام الجامعي الحالي.\n\nيرجى من جميع الطلاب سرعة التوجه إلى إدارة شؤون الطلاب لاستكمال الإجراءات المطلوبة، والالتزام بالموعد المحدد حتى لا تتعرض معاملاتهم للتأخير.\n\nللاستفسار، يرجى مراجعة الموظف المختص بإدارة شؤون الطلاب خلال مواعيد العمل الرسمية.',
      date: '', time: '', schedule: [], locations: [{ id: nextId(), type: 'custom', value: 'إدارة شؤون الطلاب' }], students: []
    };
    activeSelection = null; persist(); renderAllControls();
    setStatus('تم تحميل مثال لإعلان عادي. يمكنك تعديل النص أو تحويله إلى إعلان طالب.');
  }

  function resetAll() {
    state = { ...blankState(), style: state.style };
    activeSelection = null; persist(); renderAllControls();
    $('#selectionHint').textContent = 'حدد الكلمة أو العبارة بإصبعك داخل نص الإعلان، ثم اختر شكل التمييز واضغط «حفظ التمييز».';
    setStatus('تم تجهيز إعلان فارغ.');
  }

  async function waitForFonts() {
    if (document.fonts && document.fonts.ready) {
      try { await document.fonts.ready; } catch (e) { /* fonts may be unavailable */ }
    }
  }

  function makeExportClone(source) {
    const host = document.createElement('div');
    host.className = 'announcement-studio export-render-host';
    host.style.cssText = 'position:fixed;left:-300vw;top:0;width:1200px;height:1200px;pointer-events:none;z-index:-1;';
    const clone = source.cloneNode(true);
    clone.style.position = 'relative';
    clone.style.inset = 'auto';
    clone.style.transform = 'none';
    clone.style.width = '1200px';
    clone.style.height = '1200px';
    host.appendChild(clone);
    document.body.appendChild(host);
    return { host, clone };
  }

  async function renderBlobForMarkup(markup, kind) {
    const holder = document.createElement('div');
    holder.innerHTML = markup;
    const source = holder.firstElementChild;
    const built = makeExportClone(source);
    try {
      await waitForFonts();
      const options = {
        width: 1200, height: 1200, scale: 2,
        type: kind === 'jpg' ? 'image/jpeg' : 'image/png',
        quality: .96, backgroundColor: (getComputedStyle(built.clone).backgroundColor && getComputedStyle(built.clone).backgroundColor !== 'rgba(0, 0, 0, 0)') ? getComputedStyle(built.clone).backgroundColor : '#fff'
      };
      if (typeof window.__localExportAssetFetch === 'function') options.fetchFn = window.__localExportAssetFetch;
      if (typeof window.__localExportFontCss === 'function') {
        const fonts = window.__localExportFontCss();
        if (fonts) options.font = { cssText: fonts };
      }
      return await window.domToBlob(built.clone, options);
    } finally { built.host.remove(); }
  }

  async function ensureOfflineAssets() {
    if (location.protocol === 'file:' && typeof window.__ensureLocalExportAssets === 'function') {
      await window.__ensureLocalExportAssets();
    }
  }

  function u16(value) { const a = new Uint8Array(2); new DataView(a.buffer).setUint16(0, value, true); return a; }
  function u32(value) { const a = new Uint8Array(4); new DataView(a.buffer).setUint32(0, value >>> 0, true); return a; }
  const crcTable = (() => {
    const table = new Uint32Array(256);
    for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; table[n] = c >>> 0; }
    return table;
  })();
  function crc32(bytes) { let crc = 0xffffffff; for (let i = 0; i < bytes.length; i++) crc = crcTable[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8); return (crc ^ 0xffffffff) >>> 0; }

  function writeZipFields(view, fields) {
    let offset = 0;
    fields.forEach(([value, bytes]) => {
      if (bytes === 2) view.setUint16(offset, value, true);
      else view.setUint32(offset, value >>> 0, true);
      offset += bytes;
    });
  }

  async function makeZip(entries) {
    // Build ZIP records with typed-array writes; spreading image bytes into an
    // array literal can exceed JavaScript's argument limit for large PNGs.
    if (entries.length > 65535) throw new Error('Too many files for a standard ZIP archive.');
    const localParts = [], centralParts = [];
    let offset = 0;
    const now = new Date();
    const dosTime = ((now.getHours() & 31) << 11) | ((now.getMinutes() & 63) << 5) | (Math.floor(now.getSeconds() / 2) & 31);
    const dosDate = (((Math.max(1980, now.getFullYear()) - 1980) & 127) << 9) | (((now.getMonth() + 1) & 15) << 5) | (now.getDate() & 31);
    for (const entry of entries) {
      const name = new TextEncoder().encode(entry.name);
      const data = new Uint8Array(await entry.blob.arrayBuffer());
      if (name.length > 65535 || data.length > 0xffffffff || offset > 0xffffffff) throw new Error('A file is too large for a standard ZIP archive.');
      const crc = crc32(data);
      const local = new Uint8Array(30 + name.length + data.length);
      const localView = new DataView(local.buffer);
      writeZipFields(localView, [
        [0x04034b50,4],[20,2],[0x0800,2],[0,2],[dosTime,2],[dosDate,2],
        [crc,4],[data.length,4],[data.length,4],[name.length,2],[0,2]
      ]);
      local.set(name, 30);
      local.set(data, 30 + name.length);
      localParts.push(local);

      const central = new Uint8Array(46 + name.length);
      const centralView = new DataView(central.buffer);
      writeZipFields(centralView, [
        [0x02014b50,4],[20,2],[20,2],[0x0800,2],[0,2],[dosTime,2],[dosDate,2],
        [crc,4],[data.length,4],[data.length,4],[name.length,2],[0,2],[0,2],
        [0,2],[0,2],[0,4],[offset,4]
      ]);
      central.set(name, 46);
      centralParts.push(central);
      offset += local.length;
    }
    const centralSize = centralParts.reduce((sum, part) => sum + part.length, 0);
    if (offset + centralSize > 0xffffffff) throw new Error('The ZIP archive is too large for the standard ZIP format.');
    const end = new Uint8Array(22);
    writeZipFields(new DataView(end.buffer), [
      [0x06054b50,4],[0,2],[0,2],[entries.length,2],[entries.length,2],
      [centralSize,4],[offset,4],[0,2]
    ]);
    return new Blob([...localParts, ...centralParts, end], { type: 'application/zip' });
  }

  function downloadBlob(blob, name) {
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url; link.download = name; document.body.appendChild(link); link.click(); link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 12000);
  }

  function safeFilePart(value) {
    return String(value || 'إعلان').trim().replace(/[\\/:*?"<>|]+/g, '-').replace(/\s+/g, '-').slice(0, 42) || 'إعلان';
  }

  async function exportCurrent(kind) {
    const buttons = [$('#downloadPng'), $('#downloadJpg'), $('#downloadAll')].filter(Boolean);
    buttons.forEach(button => button.disabled = true);
    try {
      await ensureOfflineAssets(); await waitForFonts();
      const pages = paginateRows();
      const total = pages.length;
      const ext = kind === 'jpg' ? 'jpg' : 'png';
      const entries = [];
      for (let index = 0; index < total; index++) {
        setStatus(`جارٍ تجهيز الصورة ${index + 1} من ${total}...`);
        const markup = fittedMarkup(pages[index], index, total, state.style);
        const blob = await renderBlobForMarkup(markup, ext);
        entries.push({ name: `page-${String(index + 1).padStart(2, '0')}.${ext}`, blob });
      }
      const base = safeFilePart(state.topicEnabled && state.topic ? state.topic : 'إعلان-كلية-التجارة');
      if (entries.length === 1) {
        downloadBlob(entries[0].blob, `${base}-${DESIGN_NAMES[state.style]}.${ext}`);
        setStatus('تم تنزيل الإعلان بجودة عالية (2400 × 2400).');
      } else {
        const zip = await makeZip(entries);
        downloadBlob(zip, `${base}-${DESIGN_NAMES[state.style]}-${total}-صفحات.zip`);
        setStatus(`تم تجهيز ${total} صور داخل ملف ZIP واحد.`);
      }
    } catch (error) {
      console.error(error); setStatus('تعذّر تجهيز الصور. جرّب مرة أخرى، وتأكد من فتح الموقع في متصفح حديث.', true);
    } finally { buttons.forEach(button => button.disabled = false); }
  }

  /* ترتيب التصميمات من الكروت الموجودة فعلًا في الصفحة: لو مسحت أو رتّبت كروت، التحميل الكامل يتبعها */
  function designOrder() {
    const ids = [];
    document.querySelectorAll('.design-card[data-style]').forEach(el => { const d = Number(el.dataset.style); if (DESIGN_IDS.includes(d) && !ids.includes(d)) ids.push(d); });
    return ids.length ? ids : DESIGN_IDS.slice();
  }
  async function exportAllStyles() {
    const buttons = [$('#downloadPng'), $('#downloadJpg'), $('#downloadAll')].filter(Boolean);
    buttons.forEach(button => button.disabled = true);
    const entries = [];
    const ORDER = designOrder();
    try {
      await ensureOfflineAssets(); await waitForFonts();
      const pages = paginateRows();
      const totalTasks = ORDER.length * pages.length;
      let done = 0;
      for (const styleId of ORDER) {
        const styleEntries = [];
        for (let pageIndex = 0; pageIndex < pages.length; pageIndex++) {
          done++;
          setStatus(`جارٍ تجهيز التصميم ${done} من ${totalTasks}...`);
          const markup = fittedMarkup(pages[pageIndex], pageIndex, pages.length, styleId);
          const blob = await renderBlobForMarkup(markup, 'png');
          styleEntries.push({ name: `page-${String(pageIndex + 1).padStart(2, '0')}.png`, blob });
        }
        const label = `${String(ORDER.indexOf(styleId) + 1).padStart(2, '0')}-${safeFilePart(DESIGN_NAMES[styleId])}`;
        // One page -> a plain PNG; several pages -> a regular ZIP inside the main ZIP.
        if (styleEntries.length === 1) entries.push({ name: `${label}.png`, blob: styleEntries[0].blob });
        else entries.push({ name: `${label}-${styleEntries.length}-صفحات.zip`, blob: await makeZip(styleEntries) });
      }
      const zip = await makeZip(entries);
      downloadBlob(zip, `كل-التصميمات-${ORDER.length}-تصميم-${pages.length}-صفحات.zip`);
      setStatus(`تم تجهيز ${ORDER.length} تصميمًا، بإجمالي ${totalTasks} صورة داخل ملف ZIP واحد${pages.length > 1 ? '، وكل تصميم متعدد الصفحات في ملف ZIP خاص به' : ''}.`);
    } catch (error) {
      console.error(error); setStatus('تعذّر تنزيل كل التصميمات. جرّب تنزيل التصميم الحالي أولًا.', true);
    } finally { buttons.forEach(button => button.disabled = false); renderPreviewNow(); }
  }

  // Main form fields
  $('#topicToggle').addEventListener('click', () => {
    state.topicEnabled = !state.topicEnabled; renderTopicControl(); persist(); renderPreview();
  });
  $('#topicInput').addEventListener('input', event => { state.topic = event.target.value; persist(); renderPreview(); });
  noticeText.addEventListener('input', event => {
    const next = event.target.value;
    if (next !== state.content) {
      // حماية التمييز: بدل المسح الكامل عند أي تعديل، نحسب مكان التغيير ونزحزح التمييزات اللي بعده ونحذف بس اللي اتلمس
      const prev = state.content || '';
      backupHighlights();
      state.highlights = shiftHighlights(state.highlights || [], prev, next);
      state.content = next;
      activeSelection = null;
      renderHighlightChips();
      $('#selectionHint').textContent = 'تم تحديث النص؛ التمييزات اللي ما اتلمستش فضلت زي ما هي.';
      persist(); renderPreview();
    }
  });
  // ---------- حماية التمييز من الضياع ----------
  const HL_BACKUP_KEY = 'ann_hl_backup_v1';
  function backupHighlights() {
    try {
      if (!(state.highlights || []).length) return;
      localStorage.setItem(HL_BACKUP_KEY, JSON.stringify({ content: state.content || '', highlights: state.highlights, at: Date.now() }));
    } catch (e) { /* ignore */ }
  }
  function shiftHighlights(list, prev, next) {
    if (!list.length) return list;
    let a = 0; const max = Math.min(prev.length, next.length);
    while (a < max && prev[a] === next[a]) a++;
    let b = 0;
    while (b < max - a && prev[prev.length - 1 - b] === next[next.length - 1 - b]) b++;
    const delta = next.length - prev.length, endPrev = prev.length - b;
    const out = [];
    list.forEach(h => {
      if (h.end <= a) out.push(h);                                   // قبل التعديل: ثابت
      else if (h.start >= endPrev) out.push({ ...h, start: h.start + delta, end: h.end + delta }); // بعد التعديل: يتزحزح
      // اللي بيتقاطع مع التعديل بيتشال (الكلمة نفسها اتغيرت)
    });
    return out.filter(h => h.start >= 0 && h.end > h.start && h.end <= next.length);
  }
  function restoreHighlights() {
    try {
      const o = JSON.parse(localStorage.getItem(HL_BACKUP_KEY) || 'null');
      if (!o || !Array.isArray(o.highlights) || !o.highlights.length) { setStatus('مفيش تمييز محفوظ للاسترجاع.'); return; }
      if ((o.content || '') !== (state.content || '')) {
        // النص اتغيّر: نرجّع التمييزات بالبحث عن نفس الكلمة في النص الحالي
        const out = []; const text = state.content || '';
        o.highlights.forEach(h => {
          const word = (o.content || '').slice(h.start, h.end); if (!word) return;
          const i = text.indexOf(word); if (i >= 0 && !out.some(x => i < x.end && i + word.length > x.start)) out.push({ ...h, start: i, end: i + word.length });
        });
        state.highlights = out.sort((x, y) => x.start - y.start);
      } else state.highlights = o.highlights;
      persist(); renderHighlightChips(); renderPreview();
      setStatus('تم استرجاع التمييز ✓');
    } catch (e) { /* ignore */ }
  }
  const rememberCurrentSelection = () => {
    if (noticeText.selectionEnd > noticeText.selectionStart) {
      activeSelection = { start: noticeText.selectionStart, end: noticeText.selectionEnd };
      $('#selectionHint').textContent = `تم تحديد: «${noticeText.value.slice(activeSelection.start, activeSelection.end)}». اختر شكل التمييز ثم اضغط «حفظ التمييز».`;
    }
  };
  noticeText.addEventListener('mouseup', rememberCurrentSelection);
  noticeText.addEventListener('keyup', rememberCurrentSelection);
  noticeText.addEventListener('touchend', () => setTimeout(rememberCurrentSelection, 0));
  noticeText.addEventListener('select', rememberCurrentSelection);
  $('#saveHighlightBtn').addEventListener('click', saveHighlight);
  { const rb = $('#restoreHighlightsBtn'); if (rb) rb.addEventListener('click', restoreHighlights); }
  $('#clearHighlightsBtn').addEventListener('click', () => { if ((state.highlights || []).length > 1 && !confirm('مسح كل التمييز؟ (تقدر ترجّعه بزر «استرجاع التمييز»)')) return; backupHighlights(); state.highlights = []; activeSelection = null; persist(); renderHighlightChips(); renderPreview(); $('#selectionHint').textContent = 'تم مسح كل التمييزات المحفوظة.'; });
  $('#savedHighlights').addEventListener('click', event => {
    const button = event.target.closest('[data-remove-highlight]');
    if (button) removeHighlight(Number(button.dataset.removeHighlight));
  });
  $('#addScheduleBtn').addEventListener('click', addSchedule);
  $('#scheduleEditor').addEventListener('change', event => {
    const d = event.target.closest('[data-schedule-date]'), t = event.target.closest('[data-schedule-time]');
    if (d) { state.schedule[Number(d.dataset.scheduleDate)].date = d.value; persist(); renderScheduleEditor(); renderPreview(); }
    else if (t) { state.schedule[Number(t.dataset.scheduleTime)].time = t.value; persist(); renderPreview(); }
  });
  $('#scheduleEditor').addEventListener('click', event => {
    const del = event.target.closest('[data-delete-schedule]');
    if (!del) return;
    state.schedule.splice(Number(del.dataset.deleteSchedule), 1);
    persist(); renderScheduleEditor(); renderPreview();
  });

  // Mode and design selection
  $$('[data-mode]').forEach(button => button.addEventListener('click', () => setMode(button.dataset.mode)));
  $('#designs').addEventListener('click', event => {
    const button = event.target.closest('[data-style]');
    if (!button) return;
    state.style = Number(button.dataset.style); persist(); renderPreview();
  });

  // Location controls (delegated so newly added rows keep working)
  $('#addLocationBtn').addEventListener('click', addLocation);
  $('#locationsEditor').addEventListener('change', event => {
    const typeSelect = event.target.closest('[data-location-type]');
    const valueSelect = event.target.closest('[data-location-value]');
    if (typeSelect) {
      const index = Number(typeSelect.dataset.locationType);
      const nextType = typeSelect.value;
      state.locations[index].type = nextType;
      state.locations[index].value = nextType === 'amphitheater' ? 'أ' : nextType === 'hall' ? '1' : '';
      persist(); renderLocationEditor(); renderPreview();
    } else if (valueSelect) {
      const index = Number(valueSelect.dataset.locationValue);
      state.locations[index].value = valueSelect.value;
      persist(); renderPreview();
    }
  });
  $('#locationsEditor').addEventListener('input', event => {
    const input = event.target.closest('input[data-location-value]');
    if (!input) return;
    const index = Number(input.dataset.locationValue);
    state.locations[index].value = input.value; persist(); renderPreview();
  });
  $('#locationsEditor').addEventListener('click', event => {
    const button = event.target.closest('[data-delete-location]');
    if (!button) return;
    state.locations.splice(Number(button.dataset.deleteLocation), 1);
    persist(); renderLocationEditor(); renderPreview();
  });

  // Student rows and optional custom metadata
  $('#addStudentBtn').addEventListener('click', addStudent);
  $('#studentsEditor').addEventListener('input', event => {
    const nameInput = event.target.closest('[data-student-name]');
    const labelInput = event.target.closest('[data-student-detail-label]');
    const valueInput = event.target.closest('[data-student-detail-value]');
    if (nameInput) {
      state.students[Number(nameInput.dataset.studentName)].name = nameInput.value;
      persist(); renderPreview();
    } else if (labelInput || valueInput) {
      const input = labelInput || valueInput;
      const studentIndex = Number(input.dataset[labelInput ? 'studentDetailLabel' : 'studentDetailValue']);
      const detailIndex = Number(input.dataset.detailIndex);
      state.students[studentIndex].details[detailIndex][labelInput ? 'label' : 'value'] = input.value;
      persist(); renderPreview();
    }
  });
  $('#studentsEditor').addEventListener('click', event => {
    const toggle = event.target.closest('[data-toggle-student-details]');
    const del = event.target.closest('[data-delete-student]');
    const addDetail = event.target.closest('[data-add-student-detail]');
    const delDetail = event.target.closest('[data-delete-student-detail]');
    if (toggle) {
      const student = state.students[Number(toggle.dataset.toggleStudentDetails)];
      student.showDetails = !student.showDetails;
      if (student.showDetails && !Array.isArray(student.details)) student.details = [];
      persist(); renderStudentsEditor();
    } else if (del) {
      state.students.splice(Number(del.dataset.deleteStudent), 1); persist(); renderStudentsEditor(); renderPreview();
    } else if (addDetail) {
      const student = state.students[Number(addDetail.dataset.addStudentDetail)];
      student.details = student.details || []; student.details.push({ label: '', value: '' });
      student.showDetails = true; persist(); renderStudentsEditor();
    } else if (delDetail) {
      const student = state.students[Number(delDetail.dataset.deleteStudentDetail)];
      student.details.splice(Number(delDetail.dataset.detailIndex), 1);
      persist(); renderStudentsEditor(); renderPreview();
    }
  });

  $('#supervisionPrefixInput').addEventListener('input', event => { state.supervisionPrefix = event.target.value; persist(); renderPreview(); });
  $('#guidanceTitleInput').addEventListener('input', event => { state.guidanceTitle = event.target.value; persist(); renderPreview(); });
  $('#guidanceInput').addEventListener('input', event => { state.guidanceText = event.target.value; persist(); renderPreview(); });
  $('#guidanceColorInput').addEventListener('input', event => { state.guidanceColor = event.target.value; persist(); renderPreview(); });
  $('#studentGuidanceBtn').addEventListener('click', () => { state.guidanceText = 'يرجى التوجه إلى شؤون الطلاب في أقصى سرعة'; persist(); renderPreview(); setStatus('تمت إضافة التوجيه الجاهز، ويمكنك تعديله بحرية.'); });
  $('#previewStrip').addEventListener('click', event => { const button = event.target.closest('[data-preview-page]'); if (!button) return; activePreviewPage = Number(button.dataset.previewPage) || 0; renderPreview(); setStatus(`تظهر الآن معاينة الصفحة ${activePreviewPage + 1}.`); });
  $('#supervisionTitleInput').addEventListener('input', event => {
    state.supervisionTitle = event.target.value;
    persist(); renderPreview();
  });
  $('#addSupervisorBtn').addEventListener('click', addSupervisor);
  $('#supervisorsEditor').addEventListener('input', event => {
    const input = event.target.closest('[data-supervisor-name]');
    if (!input) return;
    state.supervisors[Number(input.dataset.supervisorName)].name = input.value;
    persist(); renderPreview();
  });
  $('#supervisorsEditor').addEventListener('click', event => {
    const button = event.target.closest('[data-delete-supervisor]');
    if (!button) return;
    state.supervisors.splice(Number(button.dataset.deleteSupervisor), 1);
    persist(); renderSupervisorsEditor(); renderPreview();
  });

  // ---------- Text navigation (jump to first / last word, move by word, select) ----------
  const navExtend = $('#navExtend');
  function wordTokens() {
    const tokens = [], re = /\S+/gu, v = noticeText.value;
    let m;
    while ((m = re.exec(v)) !== null) tokens.push([m.index, m.index + m[0].length]);
    return tokens;
  }
  function getSel() {
    const s0 = noticeText.selectionStart, e0 = noticeText.selectionEnd;
    return noticeText.selectionDirection === 'backward' ? { anchor: e0, focus: s0 } : { anchor: s0, focus: e0 };
  }
  function setSel(anchor, focus) {
    noticeText.setSelectionRange(Math.min(anchor, focus), Math.max(anchor, focus), focus < anchor ? 'backward' : 'forward');
  }
  function moveCaret(kind) {
    const v = noticeText.value;
    const { anchor, focus } = getSel();
    const tokens = wordTokens();
    let a = anchor, target = focus;
    if (kind === 'start') target = 0;
    else if (kind === 'end') target = v.length;
    else if (kind === 'prev') { let f = 0; for (const t of tokens) { if (t[0] < focus) f = t[0]; else break; } target = f; }
    else if (kind === 'next') { let f = v.length; for (const t of tokens) { if (t[1] > focus) { f = t[1]; break; } } target = f; }
    else if (kind === 'word') {
      const t = tokens.find(x => focus >= x[0] && focus <= x[1]) || tokens.find(x => x[0] >= focus) || tokens[tokens.length - 1];
      if (!t) return;
      a = t[0]; target = t[1];
    }
    noticeText.focus({ preventScroll: true });
    if (kind === 'word') setSel(a, target);
    else if (navExtend && navExtend.checked) setSel(anchor, target);
    else setSel(target, target);
    if (kind === 'start') noticeText.scrollTop = 0;
    if (kind === 'end') noticeText.scrollTop = noticeText.scrollHeight;
    updateSelBar();
  }
  $('#textNav').addEventListener('pointerdown', event => { if (event.target.closest('button')) event.preventDefault(); });
  $('#textNav').addEventListener('click', event => {
    const button = event.target.closest('[data-nav]');
    if (button) moveCaret(button.dataset.nav);
  });

  // ---------- Selection bar: appears when a word is selected, edits existing highlights too ----------
  const selBar = $('#selBar'), selStyle = $('#selStyle'), selColor = $('#selColor');
  let barCtx = null, barMode = '';
  function hideSelBar() { selBar.hidden = true; barCtx = null; barMode = ''; }
  function updateSelBar() {
    const s0 = noticeText.selectionStart, e0 = noticeText.selectionEnd;
    const hl = state.highlights || [];
    const idx = e0 > s0 ? hl.findIndex(h => h.start < e0 && h.end > s0) : hl.findIndex(h => s0 > h.start && s0 < h.end);
    if (e0 <= s0 && idx < 0) { hideSelBar(); return; }
    const edit = idx >= 0;
    const mode = edit ? `edit-${idx}` : 'new';
    const range = edit ? hl[idx] : { start: s0, end: e0 };
    if (edit && barMode !== mode) {
      selStyle.value = range.style || 'frame';
      selColor.value = /^#[0-9a-f]{6}$/i.test(range.color || '') ? range.color : '#f0c76b';
    } else if (!edit && !barMode.startsWith('new')) {
      selStyle.value = $('#highlightStyle').value || 'frame';
      selColor.value = $('#highlightColor').value || '#f0c76b';
    }
    barCtx = { s: edit ? range.start : s0, e: edit ? range.end : e0, idx };
    barMode = mode;
    const text = noticeText.value.slice(barCtx.s, barCtx.e).trim();
    $('#selBarTitle').textContent = edit ? 'تعديل التمييز' : 'تمييز الكلمة المحددة';
    $('#selBarText').textContent = text.length > 34 ? `${text.slice(0, 34)}…` : text;
    $('#selApply').hidden = edit;
    $('#selDelete').hidden = !edit;
    selBar.classList.toggle('is-edit', edit);
    selBar.hidden = false;
  }
  function applyBar() {
    if (!barCtx || barCtx.e <= barCtx.s) return;
    const range = { start: barCtx.s, end: barCtx.e, style: selStyle.value || 'frame', color: selColor.value || '#f0c76b' };
    state.highlights = (state.highlights || []).filter(item => item.end <= range.start || item.start >= range.end);
    state.highlights.push(range); learnFrom(range);
    state.highlights.sort((x, y) => x.start - y.start);
    activeSelection = null;
    persist(); renderHighlightChips(); renderPreview();
    barMode = '';
    updateSelBar();
    setStatus('تم التمييز. غيّر النوع أو اللون من نفس الشريط متى شئت.');
  }
  function liveUpdateBar() {
    if (!barCtx || barCtx.idx < 0 || !state.highlights[barCtx.idx]) return;
    const h = state.highlights[barCtx.idx];
    h.style = selStyle.value || 'frame';
    h.color = selColor.value || '#f0c76b';
    delete h.auto; learnFrom(h, true);
    persist(); renderHighlightChips(); renderPreview();
  }
  selStyle.addEventListener('change', liveUpdateBar);
  selColor.addEventListener('input', liveUpdateBar);
  $('#selApply').addEventListener('click', applyBar);
  $('#selDelete').addEventListener('click', () => {
    if (!barCtx || barCtx.idx < 0) return;
    ignoreIfAuto(state.highlights[barCtx.idx]);
    state.highlights.splice(barCtx.idx, 1);
    persist(); renderHighlightChips(); renderPreview();
    barMode = '';
    updateSelBar();
  });
  $('#selBarClose').addEventListener('click', () => {
    const e0 = noticeText.selectionEnd;
    try { noticeText.setSelectionRange(e0, e0); } catch (err) { /* ignore */ }
    hideSelBar();
  });
  let selTimer = null;
  const scheduleSelBar = () => { clearTimeout(selTimer); selTimer = setTimeout(updateSelBar, 0); };
  ['mouseup', 'keyup', 'touchend', 'select', 'click'].forEach(name => noticeText.addEventListener(name, scheduleSelBar));
  document.addEventListener('selectionchange', () => { if (document.activeElement === noticeText) scheduleSelBar(); });
  $('#savedHighlights').addEventListener('click', event => {
    const button = event.target.closest('[data-edit-highlight]');
    if (!button) return;
    const h = state.highlights[Number(button.dataset.editHighlight)];
    if (!h) return;
    noticeText.focus({ preventScroll: true });
    noticeText.setSelectionRange(h.start, h.end);
    barMode = '';
    updateSelBar();
    selBar.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  });

  // ---------- Smart auto-format: 1) clean  2) smart highlight  3) both ----------
  const LEARN_KEY = 'ann_smart_learned_v1';
  const smartPanel = $('#smartPanel'), smartMsg = $('#smartMsg'), smartUndoBtn = $('#smartUndo'), smartLearnInfo = $('#smartLearnInfo');
  let smartUndoData = null;

  const nk = w => String(w).replace(/[\u064B-\u065F\u0670\u0640]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).toLowerCase();
  const nw = w => { const x = nk(w); return x.startsWith('ال') && x.length > 4 ? x.slice(2) : x; };
  const forms = raw => {
    const x = nk(raw), out = new Set([x]);
    const add = y => { out.add(y); if (y.startsWith('ال') && y.length > 4) out.add(y.slice(2)); };
    add(x);
    if (x.length > 3 && 'وفبلك'.includes(x[0])) add(x.slice(1));
    if (x.length > 4 && x.startsWith('لل')) out.add(x.slice(2));
    if (x.length > 5 && 'وف'.includes(x[0]) && 'بلك'.includes(x[1])) add(x.slice(2));
    return out;
  };

  // ----- القاموس (كل تصنيف: كلمات وعبارات مفصولة بـ |) -----
  const DICT = {
    level: 'فرقة|الفرقة|فرقه|الفرق|الفرقتين|جميع الفرق|كل الفرق|كافة الفرق|الفرق الاربع|سنة|السنة|سنه|مستوى|المستوى|level|year|class|ترم|فصل دراسي|الفصل الدراسي|سيمستر|semester|term|كورس|الكورس|دفعة|الدفعة|اولى تجارة|أولى تجارة|اول تجارة|تانية تجارة|ثانية تجارة|التانية تجارة|ثالثة تجارة|تالتة تجارة|رابعة تجارة|رابعه تجارة|ساعات معتمدة|الساعات المعتمدة|ساعات متعمدة|الساعات المتعمدة|ساعات معتمده|نظام الساعات|نظام الساعات المعتمدة|نظام الساعات المتعمدة|نظام ساعات|credit hours|credit hour|credit|لائحة قديمة|اللائحة القديمة|لائحة جديدة|اللائحة الجديدة|لايحة قديمة|اللايحة القديمة|لايحة جديدة|اللايحة الجديدة|لايحه|لايحة|لائحة|اللائحة|اللايحة|لائحه|نظام قديم|النظام القديم|نظام جديد|النظام الجديد|عربي|عربى|شعبة عربي|قسم عربي|انجليزي|إنجليزي|انجلش|english|arabic|bis|b.i.s|بيس|نظم معلومات الاعمال|نظم المعلومات|المنتظمين|منتظم|منتظمين|انتساب|منتسب|الانتساب|المنتسبين|خريجين|الخريجين|متخلفين|المتخلفين|تخلفات|مواد تخلف|برنامج خاص|البرنامج الخاص|البرنامج المتميز',
    urgent: 'عاجل|لن يتم|لن تقبل|لا تقبل|بحد أقصى|قبل الموعد|غرامة|لن يسمح|عاجلا|هام|هامة|مهم|مهمة|مهمين|تنبيه|تنويه|تحذير|ممنوع|يمنع|يحظر|حظر|محظور|ضروري|ضرورة|إلزامي|الزامية|إخطار|إنذار|طارئ|طارئة|خطير|انتباه|انتبه|هام جدا|مهم جدا|آخر موعد|اخر ميعاد|آخر يوم|آخر فرصة|الموعد النهائي|نهاية المدة|لا يجوز|لا يسمح|لا يمكن|بدون استثناء|تأجيل|تاجيل|إرجاء|إلغاء|الغاء|ألغي|تغيير موعد|تعديل موعد|تغيير ميعاد|تعديل ميعاد|تأخير|مستعجل|بسرعة|فورا|حالا|لازم|متنساش|ماتنساش|خلي بالك|اوعى|حرمان|رسوب|غش|فصل نهائي|غياب|عقوبة|مخالفة|نهائيا',
    action: 'يرجى|برجاء|نرجو|نرجوا|يتوجب|يجب|واجب|مطلوب|مطلوبة|يتوجه|التوجه|يتوجهوا|الحضور|يحضر|يحضروا|احضار|إحضار|تسليم|يسلم|سداد|سدد|دفع|استلام|يستلم|التسجيل|تسجيل|التقديم|تقديم|الدخول|مراجعة|يراجع|الاستعلام|التواصل|تواصل|الالتزام|يلتزم|المتابعة|متابعة|لاحظ|ملاحظة|يفضل|تأكد|التأكد|ارسال|إرسال|ارفاق|إرفاق|رفع|تحميل|الاشتراك|اشتراك|الانضمام|حجز|تحديث|تعبئة|ملء|توقيع|التوقيع|الرد|اجابة|الإجابة',
    academic: 'فاينال|final|midterm|mid term|quiz|assignment|شيت|شيتات|تمارين|حضور اجباري|نسبة الحضور|كشف الغياب|الحد الأدنى|الحد الأقصى|أعمال السنة|اعمال السنه|أعمال الفصل|محاضرات تعويضية|تعويضي|إجازة رسمية|عطلة|بدء الدراسة|بداية الدراسة|نهاية الدراسة|الحذف والإضافة|حذف وإضافة|سحب مادة|الانسحاب|الإرشاد الأكاديمي|المرشد الأكاديمي|مقابلة|اختبار قدرات|تدريب صيفي|فصل صيفي|الفصل الصيفي|دور سبتمبر|دور يناير|دور أغسطس|بدل فاقد|إخلاء طرف|كشوف|الكشوف|اسماء الناجحين|الناجحين|الراسبين|التسجيل المتأخر|ميعاد|موعد|المواعيد|الجدول الدراسي|جدول الامتحانات|جدول المحاضرات|امتحان|امتحانات|اختبار|اختبارات|كويز|ميدترم|ميد|نصفي|نهائي|نهائية|شفوي|شفهي|عملي|تحريري|اونلاين|أونلاين|اوفلاين|محاضرة|محاضرات|سكشن|سكاشن|تطبيقي|تكليف|تكاليف|بحث|أبحاث|مشروع|تقرير|بريزنتيشن|عرض تقديمي|درجات|درجة|نتيجة|نتائج|جدول|جداول|لجنة|لجان|كنترول|رقم الجلوس|أرقام الجلوس|بطاقة|كارنيه|الرقم القومي|مقرر|مقررات|مادة|مواد|ترم|فصل دراسي|الفرقة|الشعبة|القسم|تخلف|دور ثان|دور ثاني|الدور الثاني|ملحق|إعادة|تحسين|أعذار|اعتذار|تظلم|التظلم|كراسة|ورقة الأسئلة|ورقة الاجابة|أوراق الإجابة|مراجعة نهائية|سيمستر|الكورس|كورس|مقرر دراسي|تقدير|معدل|GPA|جي بي ايه|منحة|مصاريف|رسوم|المصروفات|استمارة|ترشيح|قبول|تحويل|إيقاف قيد|قيد',
    place: 'قاعة|قاعات|مدرج|مدرجات|معمل|معامل|مبنى|مبني|طابق|الطابق|بوابة|المكتبة|الكلية|الجامعة|الإدارة|إدارة|شؤون الطلاب|شئون الطلاب|شوون الطلاب|شؤون|شئون|مكتب|المعهد|المسرح|الملعب|الكافتيريا|المدينة الجامعية|الدور الأرضي|الدور الأول|الدور الثاني بالمبنى|السكرتارية|الاستقبال|المبنى الإداري|المبنى الاداري',
    contact: 'واتساب|واتس اب|واتس|تليجرام|تيليجرام|رابط|لينك|جروب|جروب الكلية|ايميل|إيميل|بريد|البريد الإلكتروني|فيسبوك|صفحة الكلية|الموقع الرسمي|بوابة الطالب'
  };

  // ----- إضافات القاموس -----
  const DICT_EXTRA = {
    urgent: 'آخر ميعاد للتقديم|اخر موعد للتسجيل|لن يلتفت|لا يلتفت|لن يتم قبول|لا يعتد|غير مسموح|مسموح فقط|بدون عذر|عذر مقبول|عذر طبي|الاعتذار|اعتذار|استبعاد|مستبعد|شطب|إيقاف|ايقاف|تنبيه هام|تنبيه مهم|إعلان هام|اعلان هام|اعلان مهم|رجاء الانتباه|برجاء الانتباه|يرجى الانتباه|عاجل جدا|الزامي|إجباري|اجباري|بشكل نهائي|نهائي وغير قابل|لا رجعة|آخر مهلة|اخر مهلة|مدة محددة|بحد اقصى|الحد الاقصى للتقديم',
    action: 'يتعين|على الطلاب|على جميع الطلاب|على الطالب|على كل طالب|تقديم طلب|تقديم الطلب|تقديم الاوراق|الاوراق المطلوبة|المستندات المطلوبة|صورة البطاقة|صورة الرقم القومي|البطاقة الشخصية|الرقم القومي|كارنيه|الكارنيه|إيصال|ايصال|ايصال السداد|مصروفات|المصروفات|رسوم|الرسوم|سداد المصروفات|استمارة|الاستمارة|اشعار|إشعار|الدخول على|الدخول إلى|ادخل على|ادخلوا على|اضغطوا|سجل|سجلوا|املأ|املئوا|ارفع|ارفعوا|حمل|حملوا|تابع|تابعوا|استفسار|الاستفسارات|للاستفسار|لمزيد من المعلومات',
    academic: 'جدول الامتحانات النهائية|امتحانات الميدترم|امتحان نهائي|امتحانات نهائية|امتحان نصف الفصل|اعمال الفصل|أعمال الفصل الدراسي|اختبار قصير|كويز قصير|اوراق الامتحان|ورقة الامتحان|ورقة اسئلة|نموذج الاجابة|نموذج الإجابة|مراجعة نهائية|مراجعات|محاضرة مراجعة|مراجعة المحاضرات|المقرر|المقررات|مقرر|المنهج الدراسي|المذكرة|مذكرة|المذكرات|الملخصات|التظلم|تظلم|التظلمات|طلب تظلم|اعادة تصحيح|إعادة تصحيح|رصد الدرجات|رصد|الجدول المعدل|جدول معدل|تعديل الجدول|تغيير القاعة|تغيير المكان|تغيير الموعد|مؤجل|مؤجلة|ملغي|ملغاة|محاضرات اونلاين|محاضرة اونلاين|زووم|zoom|teams|meet|المعدل التراكمي|gpa|cgpa|التقدير|ناجح|راسب|دور ثان|الدور الثاني|دور اول|الدور الاول|مادة اختيارية|مواد اختيارية|اختياري|متطلبات الجامعة|متطلبات الكلية|متطلب سابق',
    place: 'مدرج رقم|قاعة رقم|معمل الحاسب|معمل الحاسبات|معمل اللغات|مدرج الكلية|مدرج 1|مدرج 2|مدرج 3|مدرج 4|القاعة|المدرج|المعمل|الدور الاول|الدور الثاني|الدور الثالث|الدور الرابع|الدور الخامس|الدور السادس|الدور الارضي|الدور الأرضي|الدور الارضى|الدور الأول|الدور الثالث|بالدور|المدخل|المدخل الرئيسي|البوابة الرئيسية|البوابه|إدارة الكلية|وكيل الكلية|عميد الكلية|العميد|الوكيل|رئيس القسم|شئون التعليم والطلاب|شؤون التعليم والطلاب|الخزينة|الخزينه|الحسابات',
    contact: 'رقم الهاتف|رقم التليفون|رقم واتساب|للتواصل|تواصلوا|تواصل مع|عبر الواتساب|عبر واتساب|عبر الجروب|عبر الصفحة|عبر الموقع|عبر البوابة|الصفحة الرسمية|الصفحه الرسميه|الجروب الرسمي|جروب الفرقة|جروب الدفعة|قناة|القناة|قناة التليجرام|قناة تليجرام|البوابة الإلكترونية|البوابه الالكترونيه|البريد|الايميل|الإيميل|رابط التسجيل|رابط التقديم|رابط الاستمارة|رابط الجروب|اللينك'
  };
  Object.keys(DICT_EXTRA).forEach(cat => { DICT[cat] = (DICT[cat] ? DICT[cat] + '|' : '') + DICT_EXTRA[cat]; });
  const buildDict = () => {
    const m = new Map(); let maxLen = 1;
    Object.keys(DICT).forEach(cat => DICT[cat].split('|').forEach(p => {
      const k = p.trim().split(/\s+/).map(nw).join(' ');
      if (!k) return;
      if (!m.has(k)) m.set(k, cat);
      maxLen = Math.max(maxLen, k.split(' ').length);
    }));
    return { m, maxLen };
  };
  const D = buildDict();
  const toSet = s => new Set(s.split('|').map(nw));
  const WEEK = toSet('سبت|احد|اثنين|اتنين|ثلاثاء|تلات|ثلاثا|اربعاء|اربع|خميس|جمعة');
  const MONTH = toSet('يناير|فبراير|مارس|ابريل|أبريل|مايو|يونيو|يوليو|اغسطس|أغسطس|سبتمبر|اكتوبر|أكتوبر|نوفمبر|ديسمبر|رمضان|شعبان|شوال|محرم|رجب|كانون|شباط|اذار|نيسان|ايار|حزيران|تموز|ايلول|تشرين');
  const DAYW = new Set(['اليوم', 'غدا', 'غد', 'بكره', 'بكرا', 'امس', 'الليله', 'الاسبوع', 'الشهر'].map(nk));
  const TOD = toSet('صباحا|مساء|ظهرا|عصرا|ليلا|فجرا|ص|م|صباح|الصباح|الظهر|العصر|المغرب|العشاء|الفجر');
  const CONN = toSet('يوم|ليوم|يومي|الموافق|الساعة|في|من|الي|حتي|بتاريخ|تمام|و|بعد|قبل|عند|بين|حوالي|نحو|القادم|الجاي|المقبل');
  const CONN_KEEP = new Set(['يوم', 'ليوم', 'يومي', 'الموافق', 'الساعه', 'بتاريخ']);
  const CONN_NOLEAD = new Set(['القادم', 'الجاي', 'المقبل']);
  const UNITS = toSet('جنيه|جنيها|جنيهات|ج|درجة|درجات|ساعة|ساعات|دقيقة|دقايق|دقائق|يوم|ايام|اسبوع|اسابيع|شهر|اشهر|طالب|طلاب|طالبة|مادة|مواد|محاضرة|محاضرات|سؤال|اسئلة|نقطة|نقاط|دولار|ريال|مقعد|مقاعد|فرصة|مرة|مرات');
  const STOP = toSet('من|في|الي|علي|عن|و|ان|لن|قد|تم|هو|هي|ثم|او|مع|هذا|هذه|ذلك|كل|بعد|قبل|الذي|التي');
  const ORD = toSet('اول|اولي|اولى|ثاني|ثانيه|ثانية|تاني|تانيه|تانية|ثالث|ثالثه|ثالثة|تالت|تالته|تالتة|رابع|رابعه|رابعة|خامس|خامسه|سادس|سادسه|سابع|ثامن|الاولي|الاولى|الثانيه|التانيه|الثالثه|التالته|الرابعه|الاربع|الاربعه|الاولانيه|first|second|third|fourth|fifth|1st|2nd|3rd|4th|5th|اول واخر');
  const LEVELW = toSet('فرقه|فرقة|سنه|سنة|مستوي|مستوى|level|year|class|ترم|كورس|سيمستر|semester|term|دفعه|فصل دراسي|فصل');
  const TITLE = /^(دكتور|دكتوره|استاذ|استاذه|مهندس|مهندسه|معيد|معيده|ا?د)$/;
  const CAT_STYLE = {
    urgent: ['fill', '#ff7b7b'], level: ['pill', '#ffb35c'], time: ['frame', '#f0c76b'], action: ['underline', '#53c5d1'], academic: ['marker', '#f0c76b'],
    place: ['pill', '#8ad7a3'], contact: ['double', '#b99cff'], person: ['frame', '#b99cff'], numeric: ['underline', '#f0c76b'], quote: ['marker', '#53c5d1']
  };
  const CAT_SCORE = { learned: 10, level: 7, urgent: 9, time: 8, contact: 7, action: 6, place: 6, academic: 5, numeric: 4, person: 4, quote: 4 };
  const CAT_LABEL = { learned: 'من تعلّمي', level: 'فرق ونظام', urgent: 'تنبيهات', time: 'مواعيد', contact: 'تواصل', action: 'مطلوب', place: 'أماكن', academic: 'دراسة وامتحانات', numeric: 'أرقام', person: 'أسماء', quote: 'اقتباسات' };

  // ----- التعلّم: بيحفظ اللي بتمييزه بإيدك ويطبّقه تلقائيًا بعدين -----
  const loadLearn = () => { try { const o = JSON.parse(localStorage.getItem(LEARN_KEY) || '{}'); return { phrases: o.phrases || {}, ignore: Array.isArray(o.ignore) ? o.ignore : [] }; } catch (e) { return { phrases: {}, ignore: [] }; } };
  const saveLearn = L => { try { localStorage.setItem(LEARN_KEY, JSON.stringify(L)); } catch (e) { /* ignore */ } updateLearnInfo(); };
  const phraseKey = text => text.trim().split(/\s+/).map(nw).join(' ');
  function learnFrom(h, quiet) {
    try {
      const text = noticeText.value.slice(h.start, h.end).trim();
      if (!text || text.length > 40 || /\d/.test(text) || text.split(/\s+/).length > 4) return;
      const key = phraseKey(text); if (!key) return;
      const L = loadLearn();
      L.phrases[key] = { style: h.style || 'frame', color: h.color || '#f0c76b', n: ((L.phrases[key] && L.phrases[key].n) || 0) + (quiet ? 0 : 1) };
      L.ignore = L.ignore.filter(k => k !== key);
      saveLearn(L);
    } catch (e) { /* ignore */ }
  }
  function ignoreIfAuto(h) {
    try {
      if (!h || !h.auto) return;
      const text = noticeText.value.slice(h.start, h.end).trim(); if (!text) return;
      const key = phraseKey(text), L = loadLearn();
      if (!L.ignore.includes(key)) L.ignore.push(key);
      delete L.phrases[key];
      saveLearn(L);
    } catch (e) { /* ignore */ }
  }
  function updateLearnInfo() {
    if (!smartLearnInfo) return;
    const n = Object.keys(loadLearn().phrases).length;
    smartLearnInfo.textContent = n ? `اتعلّمت ${n} كلمة من تمييزاتك` : 'لسه ما اتعلّمتش حاجة — ميّز كلمات بإيدك وهحفظها';
  }

  // ----- 1) التنظيف -----
  function cleanInline(line) {
    let s = line;
    s = s.replace(/<br\s*\/?>/gi, ' ').replace(/<[^>\n]+>/g, ' ');
    s = s.replace(/\[([^\]\n]+)\]\(([^)\n]*)\)/g, '$1');
    s = s.replace(/[\p{Extended_Pictographic}\uFE0E\uFE0F\u20E3\u2190-\u21FF\u25A0-\u25FF\u2600-\u27BF\u2B00-\u2BFF\u2500-\u259F\u{1F000}-\u{1FAFF}]/gu, ' ');
    s = s.replace(/(\*\*|__)(.+?)\1/g, '$2').replace(/(^|[\s(])\*(?!\s)([^*\n]+?)\*(?=$|[\s).,،؛:!؟])/g, '$1$2').replace(/~~(.+?)~~/g, '$1');
    s = s.replace(/[*#^~`\\]+/g, ' ').replace(/(^|\s)_+|_+(?=\s|$)/g, ' ');
    s = s.replace(/\s*[|¦]\s*/g, ' - ').replace(/\s+[•·▪●◦]\s+/g, ' - ');
    s = s.replace(/\s*[-–—]{2,}\s*/g, ' - ');
    s = s.replace(/([\u0600-\u06FF]),/g, '$1،').replace(/([\u0600-\u06FF])\?/g, '$1؟').replace(/([\u0600-\u06FF]);/g, '$1؛');
    s = s.replace(/[ \t]+/g, ' ').trim();
    s = s.replace(/^(?:- )+|(?: -)+$/g, '').trim();
    s = s.replace(/\s+([،؛؟!])/g, '$1').replace(/\s+([.:])(?=\s|$)/g, '$1');
    s = s.replace(/([!؟?])\1+/g, '$1').replace(/،{2,}/g, '،').replace(/\.{4,}/g, '...');
    s = s.replace(/([،؛؟!])(?=[\u0621-\u064Aa-zA-Z])/g, '$1 ').replace(/:(?=[\u0621-\u064A])/g, ': ');
    return s;
  }
  const RULER = /^[\s\-–—_=*#~•·.▪■□◆◇★☆✦✧│|\\/<>+:؛،,●○◉▬═─━┄┅╌╍۔!?]+$/u;
  function smartClean(src) {
    const t = String(src).replace(/\r\n?/g, '\n').replace(/[\u200b-\u200f\u202a-\u202e\u2060-\u2069\ufeff\u00ad]/g, '').replace(/[\u00a0\u2007\u202f\u3000]/g, ' ').replace(/```[a-z]*\n?/gi, '').replace(/\u0640+/g, '');
    const items = []; let gap = false;
    t.split('\n').forEach(raw => {
      let s = raw, kind = '';
      if (/^\s{0,3}#{1,6}\s*\S/.test(s)) kind = 'h';
      else if (/^\s*(\*\*|__)[^*_\n]{1,60}\1\s*:?\s*$/.test(s)) kind = 'h';
      s = s.replace(/^\s{0,3}#{1,6}\s*/, '').replace(/^\s*>+\s?/, '');
      const probe = cleanInline(s);
      if (!probe || RULER.test(probe)) { gap = true; return; }
      let text = probe;
      let m;
      if ((m = /^\s*[-*•·▪●◦+–—]\s+(.*)$/.exec(s.replace(/[\p{Extended_Pictographic}\uFE0E\uFE0F]/gu, '')))) { kind = kind || 'b'; text = cleanInline(m[1]); }
      else if ((m = /^\s*(\d{1,3})\s*[.)\-–]\s+(.*)$/.exec(s))) { kind = kind || 'n'; text = `${m[1]}- ${cleanInline(m[2])}`; }
      if (!text) { gap = true; return; }
      if (!kind && /:$/.test(text) && text.length <= 60) kind = 'l';
      items.push({ text, kind, gap });
      gap = false;
    });
    // join hard-wrapped lines
    const merged = [];
    items.forEach(it => {
      const p = merged[merged.length - 1];
      if (p && p.kind === '' && it.kind === '' && !it.gap && p.text.length >= 38 && !/[.!؟?؛:…)"»]$/.test(p.text)) p.text += ' ' + it.text;
      else merged.push({ ...it });
    });
    if (merged.length > 1 && merged[0].kind === '' && merged[0].text.length <= 55 && !/[.!؟?،,؛:]$/.test(merged[0].text) && merged[1].text.length > merged[0].text.length) merged[0].kind = 'T';
    const out = [];
    merged.forEach((it, i) => {
      const prev = merged[i - 1];
      const needBlank = i > 0 && ((it.kind === 'h') || (it.kind === 'l' && prev.kind !== 'l') || (prev.kind === 'T') || (prev.kind === 'h' && i === 1) || ((prev.kind === 'b' || prev.kind === 'n') && it.kind === '' ) || (prev.kind === 'l' && false));
      if (needBlank && out.length && out[out.length - 1] !== '') out.push('');
      out.push(it.kind === 'b' ? `• ${it.text}` : it.text);
    });
    return out.join('\n').trim();
  }

  // ----- 2) التمييز الذكي -----
  function smartHighlights(text, manual) {
    const D2 = text.replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d));
    const toks = []; let m; const re = /\S+/g;
    while ((m = re.exec(text)) !== null) {
      const core = /[\p{L}\p{N}%](?:[\p{L}\p{N}\/:.\-@_+%]*[\p{L}\p{N}%])?/u.exec(m[0]);
      if (!core) continue;
      const s = m.index + core.index;
      toks.push({ s, e: s + core[0].length, raw: core[0], k: nk(core[0]), w: nw(core[0]) });
    }
    const cands = [];
    const push = (s, e, cat, extra) => { if (e > s) cands.push({ s, e, cat, score: CAT_SCORE[cat] + (extra || 0), key: cat + ':' + phraseKey(text.slice(s, e)) }); };
    const gapOk = (a, b) => !/[\n.!؟?؛]/.test(text.slice(toks[a].e, toks[b].s));
    const L = loadLearn(), ignore = new Set(L.ignore);

    // contacts / quotes (regex)
    let r;
    const phone = /(?<!\d)(?:\+?20|0)?1[0125]\d{8}(?!\d)/g; while ((r = phone.exec(D2))) push(r.index, r.index + r[0].length, 'contact', 1);
    const url = /(?:https?:\/\/|www\.)[^\s]+/g; while ((r = url.exec(D2))) push(r.index, r.index + r[0].replace(/[.,،)]+$/, '').length, 'contact', 1);
    const mail = /[\w.+-]+@[\w-]+\.[\w.]+/g; while ((r = mail.exec(D2))) push(r.index, r.index + r[0].length, 'contact', 1);
    const quote = /«([^«»\n]{2,45})»|“([^“”\n]{2,45})”|"([^"\n]{2,45})"/g;
    while ((r = quote.exec(text))) { const inner = r[1] || r[2] || r[3]; const off = r.index + 1; push(off, off + inner.length, 'quote'); }

    // time runs
    const type = (i) => {
      const t = toks[i], prev = toks[i - 1];
      if (/^\d+(?:[:\/\-.]\d+)*$/.test(t.k)) {
        const strong = /^\d{1,2}:\d{2}$/.test(t.k) || /^\d{1,2}[\/\-]\d{1,2}(?:[\/\-]\d{2,4})?$/.test(t.k);
        return { t: 'num', strong };
      }
      if (WEEK.has(t.w) && (t.k.startsWith('ال') || (prev && /^(يوم|ليوم|يومي)$/.test(prev.k)))) return { t: 'week', strong: true };
      if (MONTH.has(t.w)) return { t: 'month', strong: true };
      if (DAYW.has(t.k) && t.k !== nk('الاسبوع') && t.k !== nk('الشهر')) return { t: 'dayw', strong: true };
      if (TOD.has(t.w) && (t.w.length > 1 || (prev && /^\d/.test(prev.k)))) return { t: 'tod' };
      if (CONN.has(t.w)) return { t: 'conn' };
      return null;
    };
    const types = toks.map((_, i) => type(i));
    for (let i = 0; i < toks.length; i++) {
      if (!types[i] || types[i].t === 'conn') continue;
      let j = i, last = i; const flags = { strong: false, num: false, tod: false, saa: false };
      const take = k => { const ty = types[k]; if (ty.strong) flags.strong = true; if (ty.t === 'num') flags.num = true; if (ty.t === 'tod') flags.tod = true; };
      take(i);
      while (j + 1 < toks.length) {
        const nx = types[j + 1];
        if (nx && nx.t !== 'conn' && gapOk(j, j + 1)) { j++; last = j; take(j); continue; }
        if (nx && nx.t === 'conn' && j + 2 < toks.length && types[j + 2] && types[j + 2].t !== 'conn' && gapOk(j, j + 1) && gapOk(j + 1, j + 2)) { j += 2; last = j; take(j); continue; }
        break;
      }
      let a = i;
      // include leading "يوم / الساعة / الموافق" connectors
      if (a > 0 && types[a - 1] && types[a - 1].t === 'conn' && CONN_KEEP.has(toks[a - 1].w) && gapOk(a - 1, a)) { a--; if (toks[a].w === nw('الساعة') || toks[a].w === 'ساعه') flags.saa = true; }
      if (flags.strong || (flags.num && flags.tod) || (flags.saa && flags.num)) push(toks[a].s, toks[last].e, 'time', 1);
      i = last;
    }
    // numbers with units
    toks.forEach((t, i) => {
      if (/^\d+(?:\.\d+)?%?$/.test(t.k) && toks[i + 1] && gapOk(i, i + 1) && UNITS.has(toks[i + 1].w) && !(types[i] && types[i].strong)) {
        if (!cands.some(c => c.cat === 'time' && c.s <= t.s && c.e >= t.e)) push(t.s, toks[i + 1].e, 'numeric');
      } else if (/^\d+(?:\.\d+)?%$/.test(t.k)) push(t.s, t.e, 'numeric');
    });
    // persons with titles
    toks.forEach((t, i) => {
      const base = t.w.replace(/[.\/].*$/, '').replace(/[.\/]/g, '');
      const glued = /^(ا\.?د|د)[\/.].{2,}/.test(t.k);
      if (glued) { let e = t.e; if (toks[i + 1] && gapOk(i, i + 1) && /^[\u0621-\u064A]+$/.test(toks[i + 1].k) && !STOP.has(toks[i + 1].w)) e = toks[i + 1].e; push(t.s, e, 'person'); return; }
      if (TITLE.test(t.w.replace(/[.\/]/g, '')) && toks[i + 1] && gapOk(i, i + 1)) {
        let e = t.e, n = 0;
        for (let k = i + 1; k < toks.length && n < 2; k++) { if (!gapOk(k - 1, k) || !/^[\u0621-\u064A]+$/.test(toks[k].k) || STOP.has(toks[k].w)) break; e = toks[k].e; n++; }
        if (n) push(t.s, e, 'person');
      }
    });
    // dictionary + learned
    for (let i = 0; i < toks.length; i++) {
      let hit = null;
      for (let len = Math.min(D.maxLen, 4, toks.length - i); len >= 1 && !hit; len--) {
        if (len > 1 && !gapOk(i, i + len - 1)) continue;
        const rest = toks.slice(i + 1, i + len).map(x => x.w);
        for (const f of forms(toks[i].raw)) {
          const key = [f].concat(rest).join(' ');
          if (ignore.has(key)) { hit = { skip: true, len }; break; }
          if (L.phrases[key]) { hit = { cat: 'learned', len, learned: L.phrases[key] }; break; }
          if (D.m.has(key)) { hit = { cat: D.m.get(key), len }; break; }
        }
      }
      if (!hit) continue;
      if (hit.skip) { i += hit.len - 1; continue; }
      let a = i, b = i + hit.len - 1, cat = hit.cat;
      if (cat === 'place' && toks[b + 1] && gapOk(b, b + 1)) {
        const nx = toks[b + 1];
        if (/^\d+$/.test(nx.k) || (nx.raw.length <= 2 && /[\u0621-\u064A]/.test(nx.raw) && !STOP.has(nx.w) && !CONN.has(nx.w))) b++;
        else if (nx.w === 'رقم' && toks[b + 2] && /^\d+$/.test(toks[b + 2].k)) b += 2;
      }
      if (cat === 'level' && [...forms(toks[a].raw)].some(f => LEVELW.has(f))) {
        const isOrd = x => x && ([...forms(x.raw)].some(f => ORD.has(f) || ORD.has(nw(f))) || /^[1-8]$/.test(x.k));
        if (a > 0 && gapOk(a - 1, a) && /^(?:\dst|\dnd|\drd|\dth|first|second|third|fourth|fifth)$/.test(toks[a - 1].k)) a--;
        let steps = 0;
        while (toks[b + 1] && gapOk(b, b + 1) && steps < 6) {
          const n1 = toks[b + 1];
          if (isOrd(n1) || n1.w === 'دراسي') { b++; steps++; continue; }
          if ((n1.w === 'و' || n1.k === 'او') && isOrd(toks[b + 2]) && gapOk(b + 1, b + 2)) { b += 2; steps += 2; continue; }
          break;
        }
      }
      if (cat === 'action' && toks[b + 1] && gapOk(b, b + 1) && !STOP.has(toks[b + 1].w) && !CONN.has(toks[b + 1].w) && !/^\d/.test(toks[b + 1].k)) b++;
      const c = { s: toks[a].s, e: toks[b].e, cat, score: CAT_SCORE[cat] + (b - a), key: cat + ':' + phraseKey(text.slice(toks[a].s, toks[b].e)) };
      if (hit.learned) { c.style = hit.learned.style; c.color = hit.learned.color; }
      cands.push(c);
      i = b;
    }
    // resolve overlaps (manual highlights are untouchable), cap density, limit repeats
    const taken = (manual || []).map(h => [h.start, h.end]);
    const free = c => !taken.some(([a, b]) => c.s < b && c.e > a);
    cands.sort((x, y) => y.score - x.score || (y.e - y.s) - (x.e - x.s) || x.s - y.s);
    const cap = Math.min(22, Math.max(4, Math.round(toks.length * 0.22)));
    const seen = {}, chosen = [];
    const accept = c => { if (!free(c)) return false; if ((seen[c.key] || 0) >= 2 && c.cat !== 'time' && c.cat !== 'contact') return false; seen[c.key] = (seen[c.key] || 0) + 1; taken.push([c.s, c.e]); chosen.push(c); return true; };
    cands.filter(c => c.cat === 'learned' || c.cat === 'level').forEach(accept);
    cands.filter(c => c.cat !== 'learned' && c.cat !== 'level').forEach(c => { if (chosen.length < cap) accept(c); });
    chosen.sort((a, b) => a.s - b.s);
    for (let i = chosen.length - 2; i >= 0; i--) {
      const a = chosen[i], b = chosen[i + 1];
      if (a.cat === b.cat && (a.cat === 'urgent' || a.cat === 'action') && /^[ \t]+$/.test(text.slice(a.e, b.s))) { a.e = b.e; chosen.splice(i + 1, 1); }
    }
    const counts = {};
    const list = chosen.map(c => {
      counts[c.cat] = (counts[c.cat] || 0) + 1;
      const st = CAT_STYLE[c.cat] || ['frame', '#f0c76b'];
      return { start: c.s, end: c.e, style: c.style || st[0], color: c.color || st[1], auto: true };
    });
    return { list, counts };
  }

  function commitText(next, hl) {
    backupHighlights(); noticeText.value = next; state.content = next; state.highlights = hl || []; activeSelection = null;
    hideSelBar(); persist(); renderHighlightChips(); renderPreview();
  }
  function smartSay(msg) { smartMsg.textContent = msg; }
  function summarize(counts) {
    const parts = Object.keys(counts).map(k => `${counts[k]} ${CAT_LABEL[k] || k}`);
    return parts.join(' • ');
  }
  function runSmart(mode) {
    const old = noticeText.value;
    if (!old.trim()) { smartSay('اكتب نص الإعلان الأول وبعدين جرّب.'); noticeText.focus(); return; }
    smartUndoData = { content: old, hl: JSON.parse(JSON.stringify(state.highlights || [])) };
    let text = old, hl = (state.highlights || []).slice(), msg = '';
    if (mode === 'clean' || mode === 'all') {
      const cleaned = smartClean(old);
      const keep = [];
      let cursor = 0;
      hl.filter(h => !h.auto).sort((a, b) => a.start - b.start).forEach(h => {
        const t = cleanInline(old.slice(h.start, h.end)); if (!t) return;
        let idx = cleaned.indexOf(t, cursor); if (idx < 0) idx = cleaned.indexOf(t);
        if (idx >= 0) { keep.push({ ...h, start: idx, end: idx + t.length }); cursor = idx + t.length; }
      });
      text = cleaned; hl = keep;
      const removed = old.length - cleaned.length;
      msg = `تم التنظيف: اتشالت الرموز الغريبة والمسافات الزيادة ورُتّبت الأسطر (${removed > 0 ? 'وفّرت ' + removed + ' حرف' : 'النص نضيف'}).`;
    }
    if (mode === 'mark' || mode === 'all') {
      const manual = hl.filter(h => !h.auto);
      const res = smartHighlights(text, manual);
      hl = manual.concat(res.list).sort((a, b) => a.start - b.start);
      const total = res.list.length;
      msg += (msg ? ' ' : '') + (total ? `ومُيّز ${total}: ${summarize(res.counts)}.` : 'ما لقيتش كلام مهم أمّيزه في النص ده.');
    }
    commitText(text, hl);
    smartUndoBtn.hidden = false;
    smartSay(msg + ' لو مش عاجبك حاجة اضغط عليها وعدّلها أو احذفها، وأنا هتعلّم.');
    updateLearnInfo();
  }
  $('#smartFmtBtn').addEventListener('click', () => { smartPanel.hidden = !smartPanel.hidden; $('#smartFmtBtn').setAttribute('aria-expanded', String(!smartPanel.hidden)); });
  smartPanel.addEventListener('click', event => {
    const b = event.target.closest('[data-smart]');
    if (!b) return;
    runSmart(b.dataset.smart);
  });
  smartUndoBtn.addEventListener('click', () => {
    if (!smartUndoData) return;
    commitText(smartUndoData.content, smartUndoData.hl);
    smartUndoData = null; smartUndoBtn.hidden = true; smartSay('تم التراجع للنص القديم.');
  });
  $('#smartForget').addEventListener('click', () => { saveLearn({ phrases: {}, ignore: [] }); smartSay('اتمسح كل اللي اتعلّمته.'); });
  updateLearnInfo();

  // Downloads and utility actions
  $('#downloadPng').addEventListener('click', () => exportCurrent('png'));
  $('#downloadAll').addEventListener('click', exportAllStyles);
  $('#copyPostBtn').addEventListener('click', copyPost);
  $('#sampleBtn').addEventListener('click', sample);
  $('#emptyBtn').addEventListener('click', resetAll);

  // Keep preview dimensions responsive without scaling the export source.
  if ('ResizeObserver' in window) new ResizeObserver(adjustPreviewScales).observe(stage);
  else window.addEventListener('resize', adjustPreviewScales);

  loadSaved();
  renderAllControls();
  if (document.fonts && document.fonts.load) {
    Promise.all(['800 41px Cairo', '900 28px Cairo', '700 18px Cairo', '700 43px Amiri'].map(f => document.fonts.load(f, 'أبجد هوز 123'))).then(() => renderPreviewNow()).catch(() => {});
  }
  if (state.content || state.topic || state.students.length) setStatus('تم استرجاع آخر إعلان محفوظ على هذا الجهاز.');
})();
