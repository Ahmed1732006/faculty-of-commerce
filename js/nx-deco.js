/* Decoration layers for designs 22-30 (inline SVG so they export reliably). */
window.NEW_DESIGN_DECO = (function () {
  const S = (inner) => `<div class="nd-deco"><svg viewBox="0 0 1200 1200" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">${inner}</svg></div>`;
  const fan = (x, y, sx, sy, c) => { // art-deco corner fan
    let g = `<g transform="translate(${x} ${y}) scale(${sx} ${sy})" stroke="${c}" fill="none">`;
    for (let i = 1; i <= 7; i++) g += `<path d="M0 ${i * 26} A ${i * 26} ${i * 26} 0 0 0 ${i * 26} 0" stroke-width="${i % 2 ? 2 : 4}" opacity="${1 - i * .08}"/>`;
    for (let a = 0; a <= 90; a += 15) { const r = a * Math.PI / 180; g += `<path d="M0 0 L${Math.cos(r) * 190} ${Math.sin(r) * 190}" stroke-width="1.5" opacity=".45"/>`; }
    return g + '</g>';
  };
  const star8 = (cx, cy, r, c, w) => { let p = ''; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; p += `${i ? 'L' : 'M'}${cx + Math.cos(a) * r} ${cy + Math.sin(a) * r}`; const b = a + Math.PI / 8; p += `L${cx + Math.cos(b) * r * .62} ${cy + Math.sin(b) * r * .62}`; } return `<path d="${p}Z" fill="none" stroke="${c}" stroke-width="${w}"/>`; };
  const D = {};
  D[22] = () => S(`
    <defs><linearGradient id="g22" x1="0" x2="1"><stop offset="0" stop-color="#8f6a23"/><stop offset=".5" stop-color="#f7e6a6"/><stop offset="1" stop-color="#a9802c"/></linearGradient></defs>
    <rect x="26" y="26" width="1148" height="1148" fill="none" stroke="url(#g22)" stroke-width="6"/>
    <rect x="46" y="46" width="1108" height="1108" fill="none" stroke="#e2bd62" stroke-width="1.5" opacity=".7"/>
    <g stroke="#e2bd62">${fan(46, 46, 1, 1, '#e2bd62')}${fan(1154, 46, -1, 1, '#e2bd62')}${fan(46, 1154, 1, -1, '#e2bd62')}${fan(1154, 1154, -1, -1, '#e2bd62')}</g>
    <g fill="#e2bd62" opacity=".9"></g>`);
  D[23] = () => S(`
    <defs><linearGradient id="g23" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff2fa8" stop-opacity="0"/><stop offset="1" stop-color="#ff2fa8" stop-opacity=".9"/></linearGradient>
    <radialGradient id="s23" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffd23f"/><stop offset=".6" stop-color="#ff2fa8"/><stop offset="1" stop-color="#ff2fa8" stop-opacity="0"/></radialGradient></defs>
    <circle cx="990" cy="250" r="190" fill="url(#s23)" opacity=".35"/>
    <g stroke="#ff2fa8" stroke-width="2" opacity=".55">${Array.from({ length: 15 }, (_, i) => `<line x1="${600 + (i - 7) * 38}" y1="900" x2="${600 + (i - 7) * 190}" y2="1200"/>`).join('')}${[0, 1, 2, 3, 4].map(i => `<line x1="0" x2="1200" y1="${915 + i * i * 12 + i * 12}" y2="${915 + i * i * 12 + i * 12}"/>`).join('')}</g>
    <rect x="30" y="30" width="1140" height="1140" rx="28" fill="none" stroke="#ff2fa8" stroke-width="4" opacity=".9"/>
    <g stroke="#22e3ff" stroke-width="5" fill="none"><path d="M30 120 V58 a28 28 0 0 1 28 -28 H120"/><path d="M1170 120 V58 a28 28 0 0 0 -28 -28 H1080"/><path d="M30 1080 v62 a28 28 0 0 0 28 28 H120"/><path d="M1170 1080 v62 a28 28 0 0 1 -28 28 H1080"/></g>`);
  D[24] = () => S(`
    <rect width="1200" height="330" fill="#0f766e"/>
    <path d="M0 240 C200 330 400 190 600 270 C800 350 1000 200 1200 280 V0 H0Z" fill="#0f766e"/>
    <path d="M0 300 C220 390 420 260 640 330 C860 400 1020 290 1200 350 V0 H0Z" fill="#14958a" opacity=".55"/>
    <path d="M0 215 C200 295 420 160 620 235 C840 315 1010 175 1200 250 V0 H0Z" fill="#0a5a54"/>
    <path d="M0 1200 V1010 C180 960 360 1060 600 1000 C840 940 1000 1040 1200 980 V1200Z" fill="#f59e0b"/>
    <path d="M0 1200 V1070 C220 1020 400 1110 620 1055 C860 1000 1010 1090 1200 1040 V1200Z" fill="#0f766e"/>
    <path d="M0 1200 V1130 C240 1090 420 1160 640 1115 C860 1075 1020 1140 1200 1105 V1200Z" fill="#0a4f4a"/>
    <circle cx="1090" cy="1000" r="0" fill="#f59e0b"/>`);
  D[25] = () => S(`
    <g stroke="#e8f4ff" fill="none" opacity=".85">
      <path d="M40 40 h70 M40 40 v70 M1160 40 h-70 M1160 40 v70 M40 1160 h70 M40 1160 v-70 M1160 1160 h-70 M1160 1160 v-70" stroke-width="5"/>
      <circle cx="1030" cy="1010" r="120" stroke-width="2" stroke-dasharray="10 8" opacity=".5"/><circle cx="1030" cy="1010" r="70" stroke-width="2" opacity=".5"/>
      <path d="M1030 860 v300 M880 1010 h300" stroke-width="1.5" opacity=".5"/>
      <path d="M130 1146 h940" stroke-width="2"/><path d="M130 1138 v16 M1070 1138 v16" stroke-width="2"/>
    </g>
    `);
  D[26] = () => { let tiles = ''; for (let y = 0; y < 1200; y += 100) for (let x = 0; x < 1200; x += 100) tiles += star8(x + 50, y + 50, 40, '#d4b15a', 1.6) + `<circle cx="${x}" cy="${y}" r="5" fill="none" stroke="#d4b15a" stroke-width="1.4"/>`;
    return S(`<g opacity=".22">${tiles}</g>
    <rect x="30" y="30" width="1140" height="1140" fill="none" stroke="#d4b15a" stroke-width="6"/><rect x="48" y="48" width="1104" height="1104" fill="none" stroke="#d4b15a" stroke-width="1.5"/>
    <g fill="#06352f" stroke="#d4b15a" stroke-width="4">${[[30, 30], [1170, 30], [30, 1170], [1170, 1170]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="34"/>`).join('')}</g>
    ${[[30, 30], [1170, 30], [30, 1170], [1170, 1170]].map(([x, y]) => star8(x, y, 26, '#f3dc93', 2.5)).join('')}`); };
  D[27] = () => S(`
    <circle cx="1040" cy="120" r="150" fill="rgba(255,255,255,.1)"/><circle cx="130" cy="1090" r="190" fill="rgba(255,255,255,.08)"/>
    <circle cx="610" cy="620" r="470" fill="none" stroke="rgba(255,255,255,.12)" stroke-width="2"/><circle cx="610" cy="620" r="360" fill="none" stroke="rgba(255,255,255,.08)" stroke-width="2"/>`);
  D[28] = () => S(`
    <rect x="0" y="0" width="1200" height="30" fill="#e11d2e"/>
    <g fill="#e11d2e" opacity=".14">${Array.from({ length: 9 }, (_, i) => `<polygon points="${i * 150 + 40},1090 ${i * 150 + 90},1090 ${i * 150 + 30},1200 ${i * 150 - 20},1200"/>`).join('')}</g>
    <rect x="0" y="1128" width="1200" height="72" fill="#e11d2e"/>
    <rect x="0" y="1120" width="1200" height="8" fill="#fff"/>`) + `<div class="tag" style="top:70px;left:88px;background:#fff;color:#e11d2e;padding:2px 24px 6px;font-size:30px;line-height:1.5;border-bottom:6px solid #e11d2e">إعلان هام</div>`;
  D[29] = () => { const pin = (x, y, c) => `<g><ellipse cx="${x + 4}" cy="${y + 8}" rx="14" ry="8" fill="rgba(60,35,10,.35)"/><circle cx="${x}" cy="${y}" r="15" fill="${c}"/><circle cx="${x - 5}" cy="${y - 5}" r="5" fill="rgba(255,255,255,.55)"/></g>`;
    return S(`<rect x="22" y="22" width="1156" height="1156" fill="none" stroke="#7a5230" stroke-width="22"/><rect x="11" y="11" width="1178" height="1178" fill="none" stroke="#5a3a1f" stroke-width="6"/>
    ${pin(140, 214, '#c0392b')}${pin(1060, 214, '#2e86de')}
    <rect x="510" y="298" width="150" height="40" transform="rotate(-3 585 318)" fill="rgba(255,244,200,.72)" opacity="0"/>
    `); };
  D[30] = () => S(`
    <rect x="860" y="0" width="340" height="190" fill="#e63312"/>
    <rect x="0" y="1160" width="1200" height="40" fill="#101010"/>
    
    <g fill="#101010" opacity=".06" font-family="Amiri,serif" font-weight="700" font-size="520"><text x="1160" y="900" text-anchor="end">إعلان</text></g>
    <rect x="70" y="205" width="12" height="8" fill="#101010" opacity="0"/>`);
  return (id) => (D[id] ? D[id]() : '');
})();
