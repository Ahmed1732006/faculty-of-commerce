/* Random design button: picks a design not shown yet; starts over once all were shown. Works in both studios. */
(function () {
  'use strict';
  const cards = () => Array.from(document.querySelectorAll('.design-card[data-design],.design-card[data-style]'));
  const idOf = el => el.dataset.design || el.dataset.style;
  const first = cards()[0]; if (!first) return;
  const KEY = 'randomDesignUsed.' + (first.dataset.design ? 'exam' : 'ann');
  const used = () => { try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) { return []; } };
  const save = l => { try { localStorage.setItem(KEY, JSON.stringify(l)); } catch (e) { } };
  const btn = document.createElement('button');
  btn.type = 'button'; btn.id = 'randomDesignBtn';
  btn.innerHTML = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/></svg><span>تصميم عشوائي</span>';
  btn.style.cssText = 'display:flex;align-items:center;justify-content:center;gap:8px;width:100%;margin:10px 0 14px;padding:13px 16px;border:0;border-radius:14px;background:linear-gradient(180deg,#ffd777,#f2a93a);color:#1b1405;font:inherit;font-weight:800;font-size:16px;cursor:pointer;box-shadow:0 6px 18px rgba(0,0,0,.25)';
  const panel = first.closest('.design-picker,section,.panel') || first.parentElement;
  const h = panel.querySelector('h2,h3');
  const dz = document.getElementById('designs');
  if (dz) dz.insertAdjacentElement('beforebegin', btn); else if (h && h.parentElement === panel) h.insertAdjacentElement('afterend', btn); else panel.insertBefore(btn, panel.firstChild);
  btn.addEventListener('click', () => {
    const all = cards(); const ids = []; all.forEach(c => { const i = idOf(c); if (!ids.includes(i)) ids.push(i); });
    const cur = (all.find(c => c.classList.contains('is-on') || c.getAttribute('aria-checked') === 'true') || {}).dataset;
    let u = used().filter(i => ids.includes(i));
    if (cur) { const ci = cur.design || cur.style; if (ci && !u.includes(ci)) u.push(ci); }
    let left = ids.filter(i => !u.includes(i));
    if (!left.length) { const ci = cur && (cur.design || cur.style); u = ci ? [ci] : []; left = ids.filter(i => !u.includes(i)); }
    const pick = left[Math.floor(Math.random() * left.length)];
    u.push(pick); save(u);
    const card = all.find(c => idOf(c) === pick); if (card) card.click();
  });
})();
