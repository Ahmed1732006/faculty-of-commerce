/* Exam studio: auto-fit long text, status stamp, one-tap word highlight. */
(function () {
  'use strict';
  var STAMPS = { postponed: ['مؤجل', '#d97706'], cancelled: ['ملغي', '#dc2626'], updated: ['تم التعديل', '#1d63d8'], urgent: ['عاجل', '#b91c1c'] };

  /* ---- 1) auto-fit: shrink text that is wider than its box or runs past 3 lines ---- */
  function fit(el, maxLines) {
    var cs = getComputedStyle(el), fs = parseFloat(cs.fontSize), n = 0;
    function bad() {
      if (el.scrollWidth > el.clientWidth + 1) return true;
      var lh = parseFloat(getComputedStyle(el).lineHeight) || fs * 1.25;
      return maxLines && el.clientHeight > lh * maxLines + 6;
    }
    while (bad() && n < 40 && fs > 18) { fs *= 0.94; el.style.setProperty('font-size', fs + 'px', 'important'); n++; }
  }
  function autofit(root) {
    root.querySelectorAll('h2.display').forEach(function (e) { fit(e, 3); });
    root.querySelectorAll('.nv-t,[class$="-title"] p,[class*="headline"] p').forEach(function (e) { fit(e, 2); });
  }

  /* ---- 2) highlight words ---- */
  function hlWords() { return Array.isArray(draft.hl) ? draft.hl.filter(Boolean) : []; }
  function highlight(root) {
    var ws = hlWords(); if (!ws.length) return;
    root.querySelectorAll('h2.display,.headline-text,.nv-t,.d-prof-name,.pname').forEach(function (el) {
      var w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), nodes = [], n;
      while ((n = w.nextNode())) nodes.push(n);
      nodes.forEach(function (tn) {
        var parts = tn.nodeValue.split(/(\s+)/), hit = false;
        var out = document.createDocumentFragment();
        parts.forEach(function (pt) {
          var core = pt.replace(/[،,.:;()]/g, '');
          if (core && ws.indexOf(core) > -1) { var m = document.createElement('mark'); m.className = 'kw'; m.textContent = pt; out.appendChild(m); hit = true; }
          else out.appendChild(document.createTextNode(pt));
        });
        if (hit) tn.parentNode.replaceChild(out, tn);
      });
    });
  }

  /* ---- 3) stamp ---- */
  function stamp(root) {
    var old = root.querySelector('.ex-stamp'); if (old) old.remove();
    var s = STAMPS[draft.stamp]; if (!s) return;
    var d = document.createElement('div'); d.className = 'ex-stamp'; d.textContent = s[0];
    d.style.setProperty('--sc', s[1]); d.style.fontSize = (s[0].length > 5 ? 120 : 160) + 'px';
    root.appendChild(d);
  }

  var prev = window.__itvAfterRender;
  window.__itvAfterRender = function (el) {
    if (prev) prev(el);
    var r = el || document.getElementById('poster'); if (!r || !r.querySelectorAll) return;
    highlight(r); autofit(r); stamp(r);
    var sel = document.getElementById('stampSel'); if (sel && sel.value !== (draft.stamp || '')) sel.value = draft.stamp || '';
    refreshChips();
  };

  /* ---- UI: stamp select + word chips (the two controls he asked for) ---- */
  var subjField = document.querySelector('[data-field="subject"]');
  var typeField = document.querySelector('[data-field="examType"]');
  if (typeField) {
    var lab = document.createElement('label'); lab.className = 'field';
    lab.innerHTML = '<span>ختم على الإعلان</span><select id="stampSel"><option value="">بدون ختم</option><option value="postponed">مؤجل</option><option value="cancelled">ملغي</option><option value="updated">تم التعديل</option><option value="urgent">عاجل</option></select>';
    var host = typeField.closest('.field') || typeField;
    host.parentNode.insertBefore(lab, host.nextSibling);
    lab.querySelector('select').addEventListener('change', function (e) { update({ stamp: e.target.value }); });
  }
  var box;
  if (subjField) {
    box = document.createElement('div'); box.id = 'hlBox'; box.className = 'hl-box';
    var f = subjField.closest('.field') || subjField; f.parentNode.insertBefore(box, f.nextSibling);
    box.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-w]'); if (!b) return;
      var w = b.dataset.w, l = hlWords(), i = l.indexOf(w); if (i > -1) l.splice(i, 1); else l.push(w);
      update({ hl: l });
    });
    ['subject', 'title'].forEach(function (k) { var x = document.querySelector('[data-field="' + k + '"]'); if (x) x.addEventListener('input', refreshChips); });
  }
  function refreshChips() {
    if (!box) return;
    var txt = [draft.subject, draft.title].join(' ').split(/\s+/).map(function (w) { return w.replace(/[،,.:;()]/g, ''); }).filter(function (w) { return w.length > 1; });
    var seen = [], words = txt.filter(function (w) { if (seen.indexOf(w) > -1) return false; seen.push(w); return true; }).slice(0, 14);
    if (!words.length) { box.innerHTML = ''; return; }
    var on = hlWords();
    box.innerHTML = '<span class="hl-lab">اضغط على كلمة لتمييزها في الإعلان</span>' + words.map(function (w) { return '<button type="button" class="hl-chip' + (on.indexOf(w) > -1 ? ' is-on' : '') + '" data-w="' + w.replace(/"/g, '') + '">' + w + '</button>'; }).join('');
  }
  refreshChips();
})();
