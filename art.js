/* =========================================================
   Köşe Kahve — illustrations (all hand-coded SVG)
   Gradients, soft shadows and highlights give depth.
   ========================================================= */

const ART = {};

// Lighten (+) or darken (−) a hex colour by a percentage
ART.shade = function (hex, p) {
  const n = parseInt(hex.slice(1), 16);
  const f = c => Math.max(0, Math.min(255, Math.round(c + (p > 0 ? (255 - c) : c) * p / 100)));
  return '#' + [n >> 16, (n >> 8) & 255, n & 255].map(f).map(v => v.toString(16).padStart(2, '0')).join('');
};
const sh = ART.shade;

/* ---------- Customer portrait ---------- */
ART.customer = function (g, mood = 60, id = 'c') {
  const ten = g.ten, sac = g.sac, kiy = g.kiyafet, iris = g.goz || '#5a3a22';
  const yuz = mood > 66 ? 'mutlu' : mood > 33 ? 'normal' : 'uzgun';
  const P = id; // unique prefix for gradient ids
  const tenK = sh(ten, -22), sacK = sh(sac, -30), sacA = sh(sac, 35);

  let sacArka = '';
  if (g.sacTip === 'uzun') sacArka = `<path d="M46 92 Q40 176 72 188 L128 188 Q160 176 154 92 Z" fill="url(#${P}sac)"/>`;
  if (g.sacTip === 'kahkul') sacArka = `<path d="M48 90 Q44 152 62 164 L138 164 Q156 152 152 90 Z" fill="url(#${P}sac)"/>`;
  if (g.sacTip === 'atkuyrugu') sacArka = `<path d="M138 78 Q190 92 174 168 Q166 136 146 114 Z" fill="url(#${P}sac)"/><path d="M150 96 Q176 112 170 150" stroke="${sacA}" stroke-width="3" fill="none" opacity=".6"/>`;
  if (g.sacTip === 'topuz') sacArka = `<circle cx="100" cy="42" r="21" fill="url(#${P}sac)"/><path d="M88 34 Q100 26 112 34" stroke="${sacA}" stroke-width="3" fill="none" opacity=".7"/>`;

  const parlak = `<path d="M70 62 Q92 52 118 58" stroke="${sacA}" stroke-width="4" fill="none" stroke-linecap="round" opacity=".55"/>`;
  const sacUst = {
    kel: `<path d="M52 98 Q50 78 60 72 L63 106 Z M148 98 Q150 78 140 72 L137 106 Z" fill="url(#${P}sac)"/><ellipse cx="88" cy="62" rx="14" ry="6" fill="#fff" opacity=".25"/>`,
    kisa: `<path d="M50 94 Q46 46 100 44 Q154 46 150 94 Q140 70 100 66 Q64 68 50 94 Z" fill="url(#${P}sac)" stroke="${sacK}" stroke-width="2"/>${parlak}`,
    uzun: `<path d="M48 104 Q42 44 100 42 Q158 44 152 104 Q144 66 100 62 Q60 64 48 104 Z" fill="url(#${P}sac)" stroke="${sacK}" stroke-width="2"/>${parlak}`,
    topuz: `<path d="M50 96 Q46 50 100 48 Q154 50 150 96 Q138 70 100 66 Q62 68 50 96 Z" fill="url(#${P}sac)" stroke="${sacK}" stroke-width="2"/>${parlak}`,
    kivircik: [[58,72],[74,56],[94,48],[114,50],[132,58],[146,74],[52,90],[150,92],[84,58],[124,64]]
      .map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${14 + (i % 3) * 2}" fill="url(#${P}sac)" stroke="${sacK}" stroke-width="1.5"/>`).join('')
      + `<circle cx="96" cy="46" r="5" fill="${sacA}" opacity=".5"/><circle cx="72" cy="56" r="4" fill="${sacA}" opacity=".5"/>`,
    dalgali: `<path d="M48 98 Q42 50 98 44 Q156 44 152 98 Q146 78 130 80 Q122 64 108 74 Q96 60 82 74 Q66 64 58 82 Q52 80 48 98 Z" fill="url(#${P}sac)" stroke="${sacK}" stroke-width="2"/>${parlak}`,
    kahkul: `<path d="M48 100 Q46 44 100 42 Q154 44 152 100 L152 86 Q130 86 120 76 Q100 90 80 78 Q66 88 48 88 Z" fill="url(#${P}sac)" stroke="${sacK}" stroke-width="2"/>${parlak}`,
    atkuyrugu: `<path d="M50 96 Q46 48 100 46 Q154 48 150 96 Q138 70 100 66 Q62 68 50 96 Z" fill="url(#${P}sac)" stroke="${sacK}" stroke-width="2"/>${parlak}<circle cx="144" cy="78" r="6" fill="#e2513b"/>`
  }[g.sacTip] || '';

  const kasR = sh(sac === '#d9d9d9' || sac === '#8a8a8a' ? '#6a5a4a' : sac, -20);
  const kas = {
    mutlu: `<path d="M72 84 Q81 77 91 83 M109 83 Q119 77 128 84" stroke="${kasR}" stroke-width="4.5" fill="none" stroke-linecap="round"/>`,
    normal:`<path d="M72 83 Q81 80 91 82 M109 82 Q119 80 128 83" stroke="${kasR}" stroke-width="4.5" fill="none" stroke-linecap="round"/>`,
    uzgun: `<path d="M72 80 Q82 88 91 87 M109 87 Q118 88 128 80" stroke="${kasR}" stroke-width="4.5" fill="none" stroke-linecap="round"/>`
  }[yuz];
  const gozAc = (x) => `<ellipse cx="${x}" cy="99" rx="8.5" ry="7.5" fill="#fff"/><circle cx="${x}" cy="100" r="5.6" fill="${iris}"/><circle cx="${x}" cy="100" r="3" fill="#1a0f0a"/><circle cx="${x + 2}" cy="97.5" r="1.9" fill="#fff"/><circle cx="${x - 2}" cy="102" r=".9" fill="#fff" opacity=".8"/><path d="M${x - 9} 96 Q${x} 89 ${x + 9} 96" stroke="#2a1810" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
  const goz = yuz === 'mutlu'
    ? `<path d="M74 100 Q82 92 90 100 M110 100 Q118 92 126 100" stroke="#2a1810" stroke-width="3.6" fill="none" stroke-linecap="round"/><path d="M74 100 L71 98 M126 100 L129 98" stroke="#2a1810" stroke-width="2.4" stroke-linecap="round"/>`
    : gozAc(82) + gozAc(118);
  const agiz = {
    mutlu: `<path d="M82 119 Q100 140 118 119 Q100 125 82 119 Z" fill="#7a2a22"/><path d="M86 121 Q100 125 114 121 L112 124 Q100 127 88 124 Z" fill="#fff"/><path d="M92 131 Q100 127 108 131 Q100 136 92 131 Z" fill="#e8766c"/>`,
    normal:`<path d="M87 123 Q100 129 113 123" stroke="#9c3c32" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M92 128 Q100 131 108 128" stroke="${tenK}" stroke-width="2" fill="none" opacity=".6"/>`,
    uzgun: `<path d="M86 129 Q100 117 114 129" stroke="#9c3c32" stroke-width="4" fill="none" stroke-linecap="round"/>`
  }[yuz];

  const aks = {
    gozluk: `<g stroke="#3a2a20" stroke-width="3.2" fill="rgba(200,230,255,.18)"><rect x="68" y="88" width="28" height="22" rx="9"/><rect x="104" y="88" width="28" height="22" rx="9"/><path d="M96 97 Q100 94 104 97 M68 96 L56 94 M132 96 L144 94" fill="none"/></g><path d="M72 92 L80 90" stroke="#fff" stroke-width="2" opacity=".7"/>`,
    kasket: `<path d="M48 82 Q50 42 100 40 Q150 42 152 82 Z" fill="url(#${P}aks)"/><path d="M52 80 Q100 72 164 82 Q154 92 100 86 Q66 86 52 80 Z" fill="${sh('#5b4a3a', -25)}"/><path d="M60 60 Q100 46 140 60" stroke="#fff" stroke-width="2" opacity=".2" fill="none"/>`,
    bere: `<path d="M46 86 Q42 34 104 36 Q160 40 152 86 Q100 74 46 86 Z" fill="url(#${P}aks)"/><circle cx="106" cy="34" r="8" fill="#c94a40"/><path d="M60 70 Q100 56 140 66" stroke="#fff" stroke-width="2" opacity=".25" fill="none"/>`,
    sapka: `<ellipse cx="100" cy="66" rx="74" ry="13" fill="#d8bf84"/><ellipse cx="100" cy="64" rx="70" ry="10" fill="#ecd49a"/><path d="M62 64 Q64 26 100 26 Q136 26 138 64 Z" fill="url(#${P}aks)"/><path d="M63 56 L137 56 L138 64 L62 64 Z" fill="#3d6b52"/><path d="M76 34 Q90 28 104 30" stroke="#fff" stroke-width="3" opacity=".4" fill="none"/>`,
    kulaklik: `<path d="M48 102 Q46 36 100 36 Q154 36 152 102" stroke="#2c2c2c" stroke-width="8" fill="none"/><path d="M60 54 Q100 34 140 54" stroke="#666" stroke-width="2" fill="none"/><rect x="38" y="88" width="18" height="32" rx="8" fill="url(#${P}aks)"/><rect x="144" y="88" width="18" height="32" rx="8" fill="url(#${P}aks)"/>`,
    kupe: `<circle cx="52" cy="118" r="5.5" fill="#f2c14e" stroke="#c99a24" stroke-width="1.5"/><circle cx="148" cy="118" r="5.5" fill="#f2c14e" stroke="#c99a24" stroke-width="1.5"/><circle cx="50" cy="116" r="1.6" fill="#fff"/><circle cx="146" cy="116" r="1.6" fill="#fff"/>`,
    kravat: `<path d="M84 164 L100 178 L116 164" fill="#fff" stroke="#ddd"/><path d="M94 170 L106 170 L110 178 L104 214 L100 222 L96 214 L90 178 Z" fill="#c23b32"/><path d="M98 182 L102 186 M97 196 L103 200" stroke="#8e2a22" stroke-width="2"/>`,
    atki: `<path d="M62 156 Q100 178 138 156 L142 174 Q100 196 58 174 Z" fill="url(#${P}aks)"/><rect x="116" y="170" width="16" height="44" rx="5" fill="#e3ad38"/><path d="M118 206 L130 206 M118 210 L130 210" stroke="#c99a24" stroke-width="2"/>`,
    bandana: `<path d="M50 82 Q100 64 150 82 L150 92 Q100 76 50 92 Z" fill="#f4f1ea"/><path d="M146 84 L162 76 L158 92 Z" fill="#e8e3d8"/>`
  }[g.aksesuar] || '';
  const aksRenk = { kasket: '#6a5848', bere: '#c94a40', sapka: '#ecd49a', kulaklik: '#e2513b', atki: '#f2c14e' }[g.aksesuar] || '#888';
  const biyik = g.biyik ? `<path d="M80 115 Q91 105 100 111 Q109 105 120 115 Q109 120 100 115 Q91 120 80 115 Z" fill="#d6d6d6" stroke="#aaa" stroke-width="1"/>` : '';

  return `<svg viewBox="0 0 200 240" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <radialGradient id="${P}ten" cx=".42" cy=".38" r=".7"><stop offset="0" stop-color="${sh(ten, 12)}"/><stop offset=".7" stop-color="${ten}"/><stop offset="1" stop-color="${tenK}"/></radialGradient>
      <linearGradient id="${P}sac" x1="0" y1="0" x2=".3" y2="1"><stop offset="0" stop-color="${sh(sac, 18)}"/><stop offset="1" stop-color="${sacK}"/></linearGradient>
      <linearGradient id="${P}kiy" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${sh(kiy, 20)}"/><stop offset=".6" stop-color="${kiy}"/><stop offset="1" stop-color="${sh(kiy, -30)}"/></linearGradient>
      <linearGradient id="${P}aks" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sh(aksRenk, 20)}"/><stop offset="1" stop-color="${sh(aksRenk, -20)}"/></linearGradient>
      <radialGradient id="${P}yan" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ff7a6a" stop-opacity=".55"/><stop offset="1" stop-color="#ff7a6a" stop-opacity="0"/></radialGradient>
    </defs>
    <ellipse cx="100" cy="236" rx="84" ry="9" fill="rgba(40,20,10,.22)"/>
    ${sacArka}
    <path d="M22 240 Q24 170 100 162 Q176 170 178 240 Z" fill="url(#${P}kiy)" stroke="${sh(kiy, -35)}" stroke-width="2"/>
    <path d="M60 196 Q62 214 58 240 M140 196 Q138 214 142 240" stroke="${sh(kiy, -25)}" stroke-width="3" fill="none" opacity=".6"/>
    <path d="M40 186 Q70 172 90 172" stroke="#fff" stroke-width="4" opacity=".18" fill="none" stroke-linecap="round"/>
    <rect x="86" y="136" width="28" height="34" rx="10" fill="${ten}"/>
    <path d="M86 150 Q100 162 114 150 L114 160 Q100 170 86 160 Z" fill="${tenK}" opacity=".7"/>
    <path d="M80 164 Q100 182 120 164" fill="none" stroke="${sh(kiy, -35)}" stroke-width="4"/>
    <ellipse cx="53" cy="105" rx="9" ry="12" fill="url(#${P}ten)" stroke="${tenK}" stroke-width="1.5"/>
    <ellipse cx="147" cy="105" rx="9" ry="12" fill="url(#${P}ten)" stroke="${tenK}" stroke-width="1.5"/>
    <path d="M51 100 Q55 105 52 111 M149 100 Q145 105 148 111" stroke="${tenK}" stroke-width="2" fill="none"/>
    <ellipse cx="100" cy="100" rx="49" ry="53" fill="url(#${P}ten)" stroke="${tenK}" stroke-width="2"/>
    <ellipse cx="70" cy="116" rx="11" ry="7" fill="url(#${P}yan)"/>
    <ellipse cx="130" cy="116" rx="11" ry="7" fill="url(#${P}yan)"/>
    ${sacUst}${kas}${goz}
    <path d="M100 100 Q95 113 99 116 Q103 117 106 114" stroke="${tenK}" stroke-width="2.8" fill="none" stroke-linecap="round"/>
    <ellipse cx="102" cy="108" rx="2" ry="4" fill="#fff" opacity=".25"/>
    ${biyik}${agiz}${aks}
  </svg>`;
};

/* ---------- Café cat ---------- */
ART.cat = function () {
  return `<svg viewBox="0 0 170 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs><linearGradient id="kedi-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f5a650"/><stop offset="1" stop-color="#d47a26"/></linearGradient></defs>
    <ellipse cx="84" cy="112" rx="60" ry="6" fill="rgba(0,0,0,.2)"/>
    <path d="M142 92 Q170 78 158 46 Q154 40 150 46 Q160 74 136 86" fill="url(#kedi-g)" stroke="#a85c18" stroke-width="2"/>
    <path d="M30 108 Q22 64 66 60 L114 60 Q146 62 142 108 Z" fill="url(#kedi-g)" stroke="#a85c18" stroke-width="2"/>
    <path d="M64 68 L80 74 M76 84 L96 82 M104 66 L120 74 M116 88 L134 86" stroke="#b9621e" stroke-width="5" stroke-linecap="round"/>
    <ellipse cx="88" cy="96" rx="26" ry="10" fill="#fbe1c4" opacity=".8"/>
    <ellipse cx="44" cy="106" rx="11" ry="6" fill="#fbe1c4" stroke="#a85c18" stroke-width="1.5"/>
    <ellipse cx="72" cy="108" rx="11" ry="6" fill="#fbe1c4" stroke="#a85c18" stroke-width="1.5"/>
    <circle cx="46" cy="52" r="28" fill="url(#kedi-g)" stroke="#a85c18" stroke-width="2"/>
    <path d="M24 40 L20 12 L42 30 Z M68 40 L72 12 L50 30 Z" fill="url(#kedi-g)" stroke="#a85c18" stroke-width="2"/>
    <path d="M28 34 L25 20 L36 30 Z M64 34 L67 20 L56 30 Z" fill="#f6b5a0"/>
    <path d="M36 32 L40 40 M46 30 L46 40 M56 32 L52 40" stroke="#b9621e" stroke-width="3" stroke-linecap="round"/>
    <ellipse cx="46" cy="64" rx="16" ry="11" fill="#fbe1c4"/>
    <ellipse cx="35" cy="52" rx="5" ry="6" fill="#3a5a2a"/><ellipse cx="57" cy="52" rx="5" ry="6" fill="#3a5a2a"/>
    <ellipse cx="35" cy="53" rx="1.8" ry="5" fill="#111"/><ellipse cx="57" cy="53" rx="1.8" ry="5" fill="#111"/>
    <circle cx="36.5" cy="50" r="1.4" fill="#fff"/><circle cx="58.5" cy="50" r="1.4" fill="#fff"/>
    <path d="M43 60 L49 60 L46 64 Z" fill="#d2616a"/><path d="M46 64 Q42 69 39 66 M46 64 Q50 69 53 66" stroke="#7a3a2a" stroke-width="1.6" fill="none"/>
    <path d="M30 62 L10 58 M30 66 L12 70 M62 62 L82 58 M62 66 L80 70" stroke="#fff" stroke-width="1.4" opacity=".9"/>
  </svg>`;
};

/* ---------- Café background ---------- */
ART.scene = function () {
  const kavanoz = (x, c, etiket) => `<g transform="translate(${x} 0)">
      <rect x="0" y="122" width="36" height="44" rx="7" fill="url(#cam)" stroke="#9c7a56" stroke-width="2"/>
      <rect x="4" y="138" width="28" height="25" rx="4" fill="${c}"/>
      ${[0, 1, 2, 3, 4].map(i => `<ellipse cx="${8 + i * 5}" cy="${141 + (i % 2) * 4}" rx="2.4" ry="1.6" fill="${sh(c, 25)}"/>`).join('')}
      <rect x="6" y="146" width="24" height="10" rx="2" fill="#fff4e3" opacity=".9"/><text x="18" y="154" text-anchor="middle" font-size="6.5" font-family="Nunito" font-weight="800" fill="#3b2418">${etiket}</text>
      <rect x="-2" y="115" width="40" height="9" rx="3" fill="#7a4a2a"/><rect x="6" y="125" width="4" height="34" rx="2" fill="#fff" opacity=".35"/></g>`;
  const lamba = x => `<g transform="translate(${x} 0)">
      <path d="M-70 76 L-140 330 L140 330 L70 76 Z" fill="url(#isik)" opacity=".5"/>
      <line x1="0" y1="0" x2="0" y2="44" stroke="#2a1a12" stroke-width="2.5"/>
      <rect x="-5" y="40" width="10" height="8" rx="2" fill="#2a1a12"/>
      <path d="M-26 74 Q-24 46 0 46 Q24 46 26 74 Z" fill="url(#lambaG)"/>
      <path d="M-18 66 Q-14 52 -4 50" stroke="#fff" stroke-width="3" opacity=".35" fill="none"/>
      <ellipse cx="0" cy="75" rx="12" ry="6" fill="#fff3c4"/><ellipse cx="0" cy="78" rx="30" ry="12" fill="url(#parilti)"/></g>`;
  const ampuller = [...Array(15)].map((_, i) => {
    const x = 20 + i * 68, y = 18 + Math.sin((i / 14) * Math.PI * 3) * 8 + 14;
    return `<g class="ampul" style="animation-delay:${(i % 5) * .4}s"><circle cx="${x}" cy="${y + 10}" r="14" fill="url(#parilti)"/><line x1="${x}" y1="${y}" x2="${x}" y2="${y + 4}" stroke="#2a1a12" stroke-width="2"/><ellipse cx="${x}" cy="${y + 10}" rx="4.5" ry="6" fill="#ffe08a"/></g>`;
  }).join('');
  const yaprak = (x, y, r) => `<path d="M${x} ${y} q-10 -6 -14 4 q8 6 14 -4 Z" fill="#4f9a4a" transform="rotate(${r} ${x} ${y})"/><path d="M${x} ${y} q-6 0 -12 2" stroke="#2f6a2e" stroke-width="1" transform="rotate(${r} ${x} ${y})"/>`;
  return `<svg viewBox="0 0 1000 420" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="duvar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9d3b0"/><stop offset="1" stop-color="#f6e7cd"/></linearGradient>
      <radialGradient id="duvarIsik" cx=".5" cy=".3" r=".6"><stop offset="0" stop-color="#fff6e0" stop-opacity=".7"/><stop offset="1" stop-color="#fff6e0" stop-opacity="0"/></radialGradient>
      <linearGradient id="isik" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#ffe7a8" stop-opacity=".85"/><stop offset="1" stop-color="#ffe7a8" stop-opacity="0"/></linearGradient>
      <radialGradient id="parilti"><stop offset="0" stop-color="#fff1b8" stop-opacity=".9"/><stop offset="1" stop-color="#ffd36b" stop-opacity="0"/></radialGradient>
      <linearGradient id="lambaG" x1="0" x2="1"><stop offset="0" stop-color="#f06a50"/><stop offset=".5" stop-color="#e2513b"/><stop offset="1" stop-color="#a8321f"/></linearGradient>
      <linearGradient id="cam" x1="0" x2="1"><stop offset="0" stop-color="#ffffff" stop-opacity=".7"/><stop offset="1" stop-color="#e8f4f6" stop-opacity=".35"/></linearGradient>
      <linearGradient id="ahsap" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#9c6a40"/><stop offset="1" stop-color="#6e4428"/></linearGradient>
      <linearGradient id="deniz" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#4aa3c4"/><stop offset="1" stop-color="#1f6d8e"/></linearGradient>
      <linearGradient id="gokPus" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#ffffff" stop-opacity="0"/><stop offset="1" stop-color="#ffffff" stop-opacity=".45"/></linearGradient>
      <linearGradient id="perde" x1="0" x2="1"><stop offset="0" stop-color="#c94a40"/><stop offset=".25" stop-color="#e2604e"/><stop offset=".5" stop-color="#b9402f"/><stop offset=".75" stop-color="#e2604e"/><stop offset="1" stop-color="#a8321f"/></linearGradient>
      <linearGradient id="karoG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3a958f"/><stop offset="1" stop-color="#25685f"/></linearGradient>
      <pattern id="karo" width="44" height="44" patternUnits="userSpaceOnUse"><rect width="44" height="44" fill="#1d5550"/><rect x="2" y="2" width="40" height="40" rx="3" fill="url(#karoG)"/><path d="M22 8 L36 22 L22 36 L8 22 Z" fill="none" stroke="#f3e3c8" stroke-width="2" opacity=".55"/><circle cx="22" cy="22" r="4" fill="#f2c14e" opacity=".8"/><path d="M4 4 L14 4" stroke="#fff" stroke-width="2" opacity=".3"/></pattern>
      <pattern id="siva" width="60" height="60" patternUnits="userSpaceOnUse"><circle cx="10" cy="14" r="1.2" fill="#c9a77e" opacity=".35"/><circle cx="40" cy="30" r="1" fill="#c9a77e" opacity=".3"/><circle cx="26" cy="50" r="1.4" fill="#fff" opacity=".4"/></pattern>
      <pattern id="tebesir" width="8" height="8" patternUnits="userSpaceOnUse"><rect width="8" height="8" fill="#2c3530"/><circle cx="2" cy="3" r=".6" fill="#fff" opacity=".07"/></pattern>
      <clipPath id="pencereIc"><rect width="300" height="200" rx="10"/></clipPath>
    </defs>
    <rect width="1000" height="420" fill="url(#duvar)"/>
    <rect width="1000" height="420" fill="url(#siva)"/>
    <rect width="1000" height="420" fill="url(#duvarIsik)"/>
    <rect y="0" width="1000" height="22" fill="url(#ahsap)"/><rect y="22" width="1000" height="6" fill="rgba(0,0,0,.12)"/>
    <path d="M0 28 Q250 46 500 30 T1000 30" stroke="#2a1a12" stroke-width="1.5" fill="none"/>
    ${ampuller}
    <rect y="256" width="1000" height="170" fill="url(#karo)"/>
    <rect y="248" width="1000" height="12" fill="url(#ahsap)"/><rect y="260" width="1000" height="5" fill="rgba(0,0,0,.18)"/>

    <!-- window: the Şile shore and lighthouse -->
    <g transform="translate(46 52)">
      <rect x="-14" y="-14" width="328" height="230" rx="16" fill="url(#ahsap)"/>
      <rect x="-6" y="-6" width="312" height="214" rx="12" fill="#5a3820"/>
      <g clip-path="url(#pencereIc)">
        <rect id="gok" width="300" height="200" fill="#9fd3e6"/>
        <rect width="300" height="200" fill="url(#gokPus)"/>
        <circle id="gunes" cx="232" cy="52" r="20" fill="#ffd86b"/>
        <circle cx="232" cy="52" r="34" fill="#ffe9a0" opacity=".35" class="gunes-hale"/>
        <g class="bulut" fill="#fff" opacity=".9"><ellipse cx="60" cy="40" rx="26" ry="10"/><ellipse cx="78" cy="34" rx="18" ry="12"/><ellipse cx="44" cy="36" rx="14" ry="9"/></g>
        <g class="bulut2" fill="#fff" opacity=".7"><ellipse cx="170" cy="70" rx="20" ry="7"/><ellipse cx="182" cy="65" rx="12" ry="8"/></g>
        <rect y="122" width="300" height="80" fill="url(#deniz)"/>
        <path d="M0 132 Q15 128 30 132 T60 132 T90 132 T120 132 T150 132 T180 132 T210 132 T240 132 T270 132 T300 132" stroke="#d6f2fa" stroke-width="2.5" fill="none" opacity=".75" class="dalga"/>
        <path d="M0 150 Q20 146 40 150 T80 150 T120 150 T160 150 T200 150 T240 150 T280 150 T320 150" stroke="#bfe8f4" stroke-width="2" fill="none" opacity=".5" class="dalga2"/>
        <g class="tekne" transform="translate(70 118)"><path d="M0 10 L36 10 L30 18 L6 18 Z" fill="#7a3a22"/><path d="M18 10 L18 -18 L34 8 Z" fill="#fff8ec"/><path d="M17 10 L17 -14 L4 8 Z" fill="#e2513b"/></g>
        <path d="M150 202 L160 124 Q172 100 214 104 Q262 108 300 116 L300 202 Z" fill="#6f8a48"/>
        <path d="M160 124 Q172 100 214 104 Q262 108 300 116 L300 126 Q250 118 210 116 Q176 116 164 134 Z" fill="#8fae5a"/>
        <path d="M150 202 L158 150 L176 202 Z" fill="#8a7a5e"/>
        <g transform="translate(220 56)">
          <path d="M-10 52 L10 52 L7 2 L-7 2 Z" fill="#fdfdfd"/>
          <path d="M-9 22 L9 22 L8.4 12 L-8.4 12 Z M-9.6 42 L9.6 42 L9 32 L-9 32 Z" fill="#e2513b"/>
          <path d="M2 2 L7 2 L10 52 L4 52 Z" fill="#000" opacity=".1"/>
          <rect x="-10" y="-8" width="20" height="10" rx="2" fill="#2a1a12"/><rect x="-6" y="-6" width="12" height="6" fill="#fff3a0" class="fener-isik"/>
          <path d="M-9 -8 L0 -18 L9 -8 Z" fill="#e2513b"/>
        </g>
        <path class="marti" d="M100 70 Q108 62 116 70 Q124 62 132 70" stroke="#2a2a2a" stroke-width="2.5" fill="none"/>
        <path class="marti2" d="M30 90 Q36 84 42 90 Q48 84 54 90" stroke="#2a2a2a" stroke-width="2" fill="none"/>
      </g>
      <rect x="146" y="0" width="8" height="200" fill="#6e4428"/><rect y="96" width="300" height="8" fill="#6e4428"/>
      <rect x="0" y="0" width="300" height="200" rx="10" fill="none" stroke="#3b2418" stroke-width="3"/>
      <path d="M8 8 L60 8" stroke="#fff" stroke-width="3" opacity=".4"/><path d="M160 8 L200 8" stroke="#fff" stroke-width="3" opacity=".3"/>
      <path d="M-30 -20 Q-4 60 -28 220 L-50 220 L-50 -20 Z" fill="url(#perde)"/>
      <path d="M330 -20 Q304 60 328 220 L350 220 L350 -20 Z" fill="url(#perde)"/>
      <rect x="-56" y="-28" width="412" height="10" rx="5" fill="#3b2418"/>
      <rect x="-20" y="208" width="340" height="12" rx="3" fill="url(#ahsap)"/>
      <g transform="translate(30 186)"><path d="M0 22 L28 22 L24 4 L4 4 Z" fill="#c9653f"/><rect x="-2" y="0" width="32" height="6" rx="2" fill="#a8502f"/><path d="M14 0 Q4 -16 8 -22 Q14 -12 14 0 Q14 -18 22 -24 Q22 -10 14 0" fill="#5aa85a"/></g>
      <g transform="translate(250 190)"><path d="M0 18 L22 18 L19 4 L3 4 Z" fill="#2f7f7a"/><circle cx="11" cy="-2" r="9" fill="#6db66a"/><circle cx="7" cy="-6" r="3" fill="#f2c14e"/><circle cx="15" cy="-3" r="3" fill="#f06a50"/></g>
    </g>

    <!-- clock -->
    <g transform="translate(448 92)">
      <circle r="34" fill="#3b2418"/><circle r="29" fill="#fff8ec"/>
      ${[...Array(12)].map((_, i) => `<line x1="0" y1="-24" x2="0" y2="${i % 3 ? -21 : -18}" stroke="#3b2418" stroke-width="${i % 3 ? 1.5 : 3}" transform="rotate(${i * 30})"/>`).join('')}
      <line id="akrep" x1="0" y1="2" x2="0" y2="-13" stroke="#3b2418" stroke-width="4" stroke-linecap="round" transform="rotate(240)"/>
      <line id="yelkovan" x1="0" y1="3" x2="0" y2="-21" stroke="#e2513b" stroke-width="2.5" stroke-linecap="round"/>
      <circle r="3" fill="#3b2418"/><path d="M-20 -16 Q-10 -26 4 -27" stroke="#fff" stroke-width="3" opacity=".5" fill="none"/>
    </g>

    <!-- shelf and jars -->
    <g transform="translate(520 0)">
      <rect x="0" y="166" width="250" height="10" rx="3" fill="url(#ahsap)"/><rect x="0" y="176" width="250" height="5" fill="rgba(0,0,0,.15)"/>
      <path d="M20 176 L28 196 M222 176 L214 196" stroke="#5a3820" stroke-width="6" stroke-linecap="round"/>
      ${kavanoz(8, '#4a2614', 'BRAZIL')}${kavanoz(56, '#7a4a2a', 'ETHIOPIA')}${kavanoz(104, '#c9a36a', 'SUGAR')}${kavanoz(152, '#3a1d10', 'TURKISH')}${kavanoz(200, '#b3723f', 'CHAI')}
      <rect x="0" y="84" width="250" height="10" rx="3" fill="url(#ahsap)"/><rect x="0" y="94" width="250" height="5" fill="rgba(0,0,0,.15)"/>
      <g transform="translate(14 0)"><path d="M0 84 Q-4 54 22 52 Q48 54 44 84 Z" fill="#fffaf1" stroke="#c9a36a" stroke-width="2"/><path d="M44 62 Q58 64 52 78" stroke="#fffaf1" stroke-width="5" fill="none"/><path d="M8 66 Q22 60 36 66" stroke="#2f7f7a" stroke-width="3" fill="none"/><path d="M8 58 Q12 54 16 56" stroke="#fff" stroke-width="2"/></g>
      <g transform="translate(78 0)"><path d="M0 84 L8 48 L34 48 L42 84 Z" fill="#2f7f7a"/><path d="M4 70 L38 70" stroke="#f2c14e" stroke-width="3"/>
        ${yaprak(21, 46, 0)}${yaprak(21, 46, 60)}${yaprak(21, 46, 130)}${yaprak(21, 46, 200)}
        <path d="M30 84 Q40 130 34 170 M34 140 l10 4 M36 116 l-10 2 M38 156 l9 6" stroke="#3f7f3a" stroke-width="2" fill="none"/>
        ${yaprak(44, 145, 30)}${yaprak(26, 118, 170)}${yaprak(46, 162, -20)}${yaprak(34, 172, 80)}</g>
      <g transform="translate(140 0)"><path d="M6 84 Q2 62 22 58 L34 58 Q54 62 50 84 Z" fill="url(#lambaG)"/><path d="M50 66 Q66 68 58 80" stroke="#c94a40" stroke-width="5" fill="none"/><path d="M22 58 L22 50 L34 50 L34 58" fill="#3b2418"/><path d="M12 70 Q16 64 22 64" stroke="#fff" stroke-width="2.5" opacity=".4" fill="none"/></g>
      <g transform="translate(206 44)"><rect width="34" height="40" rx="3" fill="#f3e3c8" stroke="#8a5a36" stroke-width="3"/><ellipse cx="17" cy="20" rx="8" ry="11" fill="#4a2614" transform="rotate(20 17 20)"/><path d="M14 11 Q20 20 14 29" stroke="#c9a36a" stroke-width="2" fill="none" transform="rotate(20 17 20)"/></g>
    </g>

    <!-- chalkboard -->
    <g transform="translate(790 40)">
      <rect x="4" y="6" width="200" height="214" rx="10" fill="rgba(0,0,0,.25)"/>
      <rect width="200" height="214" rx="10" fill="url(#ahsap)"/>
      <rect x="9" y="9" width="182" height="196" rx="6" fill="url(#tebesir)"/>
      <text x="100" y="44" text-anchor="middle" fill="#fff4e3" font-family="Pacifico, cursive" font-size="22">Köşe Kahve</text>
      <path d="M40 54 Q100 64 160 54" stroke="#f06a50" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <text x="100" y="72" text-anchor="middle" fill="#f2c14e" font-family="Nunito" font-size="10" font-weight="800" letter-spacing="1">TODAY'S SPECIALS</text>
      <g fill="#e9dcc4" font-family="Nunito, sans-serif" font-size="12.5" font-weight="600">
        <text x="22" y="96">Espresso</text><text x="178" y="96" text-anchor="end">₺255</text>
        <text x="22" y="116">Turkish Coffee</text><text x="178" y="116" text-anchor="end">₺245</text>
        <text x="22" y="136">V60 · Chemex</text><text x="178" y="136" text-anchor="end">₺320</text>
        <text x="22" y="156">Cold Brew</text><text x="178" y="156" text-anchor="end">₺335</text>
      </g>
      <g stroke="#fff4e3" stroke-width="2" fill="none" opacity=".8" stroke-linecap="round">
        <path d="M28 172 L54 172 L51 192 L31 192 Z"/><path d="M54 176 Q62 178 54 186"/><path d="M36 168 Q33 162 37 158 M44 168 Q41 162 45 158"/>
        <ellipse cx="160" cy="182" rx="8" ry="11" transform="rotate(25 160 182)"/><path d="M156 174 Q162 182 156 190" transform="rotate(25 160 182)"/>
        <ellipse cx="140" cy="186" rx="6" ry="8" transform="rotate(-20 140 186)"/>
      </g>
    </g>

    ${lamba(330)}${lamba(690)}
  </svg>`;
};

/* ---------- Counter decorations: pastry case, tip jar, bell ---------- */
ART.counterProps = function () {
  return `<svg viewBox="0 -6 1000 126" preserveAspectRatio="xMidYMax meet" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="vitrinCam" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#eaf7fa" stop-opacity=".55"/><stop offset="1" stop-color="#cfe8ee" stop-opacity=".3"/></linearGradient>
      <radialGradient id="tatli"><stop offset="0" stop-color="#fffaf0"/><stop offset="1" stop-color="#f0d9b5"/></radialGradient>
    </defs>
    <!-- pastry case (desserts from the café menu) -->
    <g transform="translate(560 -4) scale(1.02)">${ART.pastryCase()}</g>
    <!-- tip jar -->
    <g transform="translate(470 54)">
      <path d="M4 6 L40 6 L42 60 Q22 66 2 60 Z" fill="url(#vitrinCam)" stroke="#a8c9d2" stroke-width="2.5"/>
      <rect x="0" y="0" width="44" height="8" rx="3" fill="#8a5a36"/>
      <circle cx="14" cy="52" r="6" fill="#f2c14e" stroke="#c99a24"/><circle cx="26" cy="54" r="6" fill="#f2c14e" stroke="#c99a24"/><circle cx="20" cy="46" r="6" fill="#e8b93a" stroke="#c99a24"/>
      <rect x="6" y="20" width="32" height="13" rx="2" fill="#fff4e3"/><text x="22" y="30" text-anchor="middle" font-size="8" font-family="Nunito" font-weight="800" fill="#e2513b">TIPS ♥</text>
    </g>
    <!-- service bell -->
    <g transform="translate(410 92)"><ellipse cx="20" cy="22" rx="22" ry="4" fill="#3b3b3b"/><path d="M2 20 Q2 0 20 0 Q38 0 38 20 Z" fill="#d9b44a"/><rect x="18" y="-6" width="4" height="6" fill="#a8892e"/><path d="M8 14 Q10 6 18 4" stroke="#fff" stroke-width="2.5" opacity=".6" fill="none"/></g>
  </svg>`;
};

/* ---------- Cups ---------- */
ART.CUP_GEO = {
  espresso: { x: 50, y: 100, w: 60, h: 46, kulp: true, cam: false },
  kucuk:    { x: 52, y: 74,  w: 56, h: 76, kulp: false, cam: true },
  fincan:   { x: 38, y: 78,  w: 84, h: 70, kulp: true, cam: false },
  kupa:     { x: 40, y: 44,  w: 80, h: 106, kulp: true, cam: false },
  soguk:    { x: 42, y: 30,  w: 76, h: 122, kulp: false, cam: true },
  turk:     { x: 56, y: 102, w: 48, h: 44, kulp: true, cam: false },
  karaf:    { x: 40, y: 70,  w: 80, h: 80, kulp: false, cam: true },
  kase:     { x: 30, y: 98,  w: 100, h: 50, kulp: false, cam: true }
};

ART.cup = function (tip, pre = '') {
  const g = ART.CUP_GEO[tip], id = pre + tip;
  const x2 = g.x + g.w, yb = g.y + g.h;
  const yol = `M${g.x} ${g.y} L${x2} ${g.y} L${x2 - 4} ${yb - 10} Q${x2 - 6} ${yb} ${x2 - 16} ${yb} L${g.x + 16} ${yb} Q${g.x + 6} ${yb} ${g.x + 4} ${yb - 10} Z`;
  const kenar = g.cam ? '#8fb9c4' : '#f4ead9';
  let ek = '';
  if (g.kulp) ek += `<path d="M${x2 - 2} ${g.y + g.h * 0.22} Q${x2 + 32} ${g.y + g.h * 0.28} ${x2 - 2} ${g.y + g.h * 0.78}" stroke="url(#${id}-seramik)" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M${x2 + 4} ${g.y + g.h * 0.3} Q${x2 + 20} ${g.y + g.h * 0.36} ${x2 + 6} ${g.y + g.h * 0.62}" stroke="#fff" stroke-width="2" fill="none" opacity=".6"/>`;
  if (tip === 'espresso' || tip === 'fincan' || tip === 'turk')
    ek = `<ellipse cx="80" cy="${yb + 12}" rx="${g.w * 0.9}" ry="10" fill="rgba(42,26,18,.18)"/><ellipse cx="80" cy="${yb + 8}" rx="${g.w * 0.88}" ry="10" fill="url(#${id}-seramik)" stroke="#d8c7ad" stroke-width="2"/><ellipse cx="80" cy="${yb + 6}" rx="${g.w * 0.55}" ry="5" fill="#e9dcc6"/>` + ek;
  else ek = `<ellipse cx="80" cy="${yb + 4}" rx="${g.w * 0.6}" ry="6" fill="rgba(42,26,18,.2)"/>` + ek;
  if (tip === 'turk') ek += `<path d="M${g.x + 6} ${g.y + 16} L${x2 - 8} ${g.y + 16}" stroke="#c9a24a" stroke-width="3"/><path d="M${g.x + 8} ${g.y + 26} q6 -6 12 0 t12 0 t12 0" stroke="#2f7f7a" stroke-width="2" fill="none"/>`;
  if (tip === 'karaf') ek += `<path d="M58 70 L64 38 L96 38 L102 70" fill="url(#${id}-cam)" stroke="#8fb9c4" stroke-width="4"/><rect x="60" y="50" width="40" height="12" rx="3" fill="#b88a5a"/><path d="M62 54 L98 54" stroke="#8a5a36" stroke-width="2"/>`;
  if (tip === 'soguk') ek += `<rect x="96" y="2" width="8" height="74" rx="4" fill="#e2513b" transform="rotate(12 100 40)"/><rect x="98" y="2" width="3" height="74" fill="#fff" opacity=".35" transform="rotate(12 100 40)"/>`;
  const govde = g.cam ? `url(#${id}-cam)` : `url(#${id}-govde)`;
  return `<svg viewBox="0 0 160 170" xmlns="http://www.w3.org/2000/svg" class="fincan-svg" aria-label="${CUPS[tip].ad}">
    <defs>
      <clipPath id="${id}-ic"><path d="${yol}"/></clipPath>
      <linearGradient id="${id}-seramik" x1="0" x2="1"><stop offset="0" stop-color="#fffdf7"/><stop offset=".6" stop-color="#f4ead9"/><stop offset="1" stop-color="#d8c7ad"/></linearGradient>
      <linearGradient id="${id}-govde" x1="0" x2="1"><stop offset="0" stop-color="#fffdf7" stop-opacity=".45"/><stop offset="1" stop-color="#d8c7ad" stop-opacity=".45"/></linearGradient>
      <linearGradient id="${id}-cam" x1="0" x2="1"><stop offset="0" stop-color="#ffffff" stop-opacity=".55"/><stop offset=".5" stop-color="#dff2f6" stop-opacity=".25"/><stop offset="1" stop-color="#bfe0e8" stop-opacity=".5"/></linearGradient>
      <linearGradient id="${id}-hacim" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".22"/><stop offset=".25" stop-color="#fff" stop-opacity=".12"/><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".3"/></linearGradient>
    </defs>
    ${ek}
    <path d="${yol}" fill="${govde}"/>
    <g class="katmanlar" clip-path="url(#${id}-ic)"></g>
    <g class="ustluk" clip-path="url(#${id}-ic)"></g>
    <path d="${yol}" fill="url(#${id}-hacim)" pointer-events="none"/>
    <path d="${yol}" fill="none" stroke="${g.cam ? kenar : `url(#${id}-seramik)`}" stroke-width="${g.cam ? 4 : 7}" stroke-linejoin="round"/>
    ${g.cam ? `<path d="${yol}" fill="none" stroke="#6f9aa6" stroke-width="1" opacity=".6"/>` : `<path d="${yol}" fill="none" stroke="#cdbb9e" stroke-width="1.2"/>`}
    <path d="M${g.x + 9} ${g.y + 10} L${g.x + 13} ${yb - 14}" stroke="#fff" stroke-width="${g.cam ? 5 : 4}" stroke-linecap="round" opacity=".55"/>
    <path d="M${g.x + 18} ${g.y + 10} L${g.x + 19} ${g.y + g.h * 0.4}" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".4"/>
    <ellipse cx="80" cy="${g.y}" rx="${g.w / 2}" ry="3.5" fill="none" stroke="${g.cam ? '#b9dbe3' : '#fffdf7'}" stroke-width="2"/>
    <g class="buhar"></g>
  </svg>`;
};

/* ---------- Tool icons ---------- */
ART.icon = function (key) {
  const c = TOOLS[key].renk || '#f1e2c9', cA = sh(c, 30), cK = sh(c, -30);
  const s = body => `<svg viewBox="0 0 48 48" aria-hidden="true">${body}</svg>`;
  const metal = '<defs><linearGradient id="mt" x1="0" x2="1"><stop offset="0" stop-color="#9aa3ab"/><stop offset=".4" stop-color="#eef2f5"/><stop offset="1" stop-color="#6d767e"/></linearGradient></defs>';
  switch (key) {
    case 'shot': case 'ristretto':
      return s(`${metal}<rect x="4" y="8" width="30" height="12" rx="5" fill="url(#mt)" stroke="#5a5f66" stroke-width="1.5"/><rect x="32" y="11" width="14" height="6" rx="3" fill="#2b2b2b"/><path d="M15 20 L15 31 M23 20 L23 31" stroke="${c}" stroke-width="3" stroke-linecap="round"/><path d="M8 32 L31 32 L28 45 L11 45 Z" fill="#fffaf1" stroke="#c9b79c" stroke-width="1.5"/><rect x="11" width="17" height="${key === 'shot' ? 8 : 5}" y="${key === 'shot' ? 35 : 38}" fill="${c}"/><rect x="11" y="${key === 'shot' ? 35 : 38}" width="17" height="2" fill="#c58b55"/>`);
    case 'water': case 'coldwater':
      return s(`${metal}<path d="M10 16 Q10 9 18 9 L32 9 Q38 9 38 16 L36 42 L12 42 Z" fill="${key === 'water' ? 'url(#mt)' : '#9fd3e6'}" stroke="#555" stroke-width="1.5"/><path d="M38 16 L46 9" stroke="#555" stroke-width="3" stroke-linecap="round"/><rect x="17" y="5" width="14" height="5" rx="2" fill="#333"/><path d="M15 20 L15 36" stroke="#fff" stroke-width="2.5" opacity=".7" stroke-linecap="round"/>${key === 'water' ? '<path d="M24 3 Q21 -1 24 -4 M30 3 Q27 -1 30 -4" stroke="#aaa" fill="none"/>' : '<rect x="20" y="24" width="8" height="8" rx="2" fill="#fff" opacity=".7"/>'}`);
    case 'filter': case 'v60': case 'chemex':
      return s(`<path d="M6 9 L42 9 L29 28 L19 28 Z" fill="${key === 'chemex' ? '#f4efe6' : key === 'v60' ? '#e2513b' : '#d7dde2'}" stroke="#5a3420" stroke-width="1.8"/><path d="M12 11 L20 24" stroke="#fff" stroke-width="2" opacity=".6"/><path d="M11 30 L37 30 L39 45 L9 45 Z" fill="rgba(220,240,246,.7)" stroke="#8fb9c4" stroke-width="1.8"/><rect x="11" y="36" width="26" height="8" fill="${c}"/><path d="M24 28 L24 34" stroke="${c}" stroke-width="2"/>${key === 'chemex' ? '<rect x="16" y="26" width="16" height="5" rx="1" fill="#b88a5a"/>' : ''}`);
    case 'cezve':
      return s(`<defs><linearGradient id="bakir" x1="0" x2="1"><stop offset="0" stop-color="#e2a35a"/><stop offset=".5" stop-color="#c98a3a"/><stop offset="1" stop-color="#8a5a22"/></linearGradient></defs><path d="M10 16 L32 16 L35 41 Q22 46 8 41 Z" fill="url(#bakir)" stroke="#7a4a1a" stroke-width="1.8"/><rect x="31" y="21" width="15" height="5" rx="2.5" fill="#3b2418"/><path d="M12 16 Q21 8 30 16" fill="#d8b48a"/><path d="M14 22 L13 36" stroke="#fff" stroke-width="2" opacity=".5"/><path d="M10 28 Q21 32 33 28" stroke="#7a4a1a" stroke-width="1.5" fill="none"/>`);
    case 'coldbrew':
      return s(`<path d="M12 7 L34 7 L36 43 Q24 47 10 43 Z" fill="rgba(220,240,246,.6)" stroke="#8fb9c4" stroke-width="1.8"/><rect x="12" y="15" width="22" height="28" fill="${c}"/><rect x="14" y="17" width="5" height="22" fill="#fff" opacity=".25"/><path d="M34 13 Q45 17 37 28" stroke="#8fb9c4" stroke-width="3" fill="none"/><rect x="14" y="22" width="18" height="8" rx="2" fill="#fff4e3"/><text x="23" y="28.5" text-anchor="middle" font-size="5.5" font-weight="800" font-family="Nunito" fill="#3b2418">COLD</text>`);
    case 'steam': case 'milk': case 'foam': case 'coldmilk':
      return s(`${metal}<path d="M12 14 L32 14 L36 43 Q24 47 10 43 Z" fill="url(#mt)" stroke="#6d767e" stroke-width="1.5"/><path d="M12 14 L3 9" stroke="#6d767e" stroke-width="3" stroke-linecap="round"/><path d="M32 19 Q45 23 37 35" stroke="#6d767e" stroke-width="3.5" fill="none"/><path d="M15 18 L14 38" stroke="#fff" stroke-width="2" opacity=".8"/>${key === 'steam' ? '<path d="M18 9 Q14 3 20 -1 M26 9 Q22 3 28 -1" stroke="#9aa" stroke-width="2" fill="none"/><rect x="22" y="2" width="3" height="26" fill="#555"/>' : ''}${key === 'foam' ? '<circle cx="17" cy="12" r="4.5" fill="#fff" stroke="#ddd"/><circle cx="25" cy="10" r="5.5" fill="#fff" stroke="#ddd"/><circle cx="31" cy="13" r="3.5" fill="#fff" stroke="#ddd"/>' : ''}${key === 'milk' ? `<ellipse cx="22" cy="15" rx="9" ry="2.5" fill="${c}"/>` : ''}${key === 'coldmilk' ? '<rect x="17" y="24" width="12" height="12" rx="2" fill="#fff" opacity=".85"/><path d="M19 30 L27 30 M23 26 L23 34" stroke="#5aaccc" stroke-width="2"/>' : ''}`);
    case 'ice':
      return s(`<rect x="5" y="20" width="17" height="17" rx="4" fill="#dff4f8" stroke="#7fbccc" stroke-width="1.8" transform="rotate(-10 13 28)"/><rect x="24" y="13" width="17" height="17" rx="4" fill="#dff4f8" stroke="#7fbccc" stroke-width="1.8" transform="rotate(12 32 21)"/><rect x="17" y="29" width="15" height="15" rx="4" fill="#effafc" stroke="#7fbccc" stroke-width="1.8"/><path d="M9 23 L13 22 M28 16 L32 17 M20 32 L24 32" stroke="#fff" stroke-width="2" stroke-linecap="round"/>`);
    case 'icecream':
      return s(`<circle cx="24" cy="21" r="13" fill="#fff3d6" stroke="#d9c39a" stroke-width="1.8"/><circle cx="19" cy="16" r="1.8" fill="#3b2418"/><circle cx="27" cy="22" r="1.5" fill="#3b2418"/><path d="M15 14 Q19 10 24 10" stroke="#fff" stroke-width="2.5" fill="none"/><path d="M6 30 L42 30 L35 45 L13 45 Z" fill="#c9653f" stroke="#a8502f" stroke-width="1.8"/><path d="M10 34 L38 34" stroke="#f3e3c8" stroke-width="2"/>`);
    default:
      return s(`<defs><linearGradient id="sise${key}" x1="0" x2="1"><stop offset="0" stop-color="${cA}"/><stop offset=".5" stop-color="${c}"/><stop offset="1" stop-color="${cK}"/></linearGradient></defs><rect x="18" y="3" width="12" height="9" rx="2" fill="#2a1a12"/><path d="M22 3 L22 -1 L26 -1 L26 3" fill="#2a1a12"/><path d="M15 12 L33 12 L35 21 L35 43 Q24 47 13 43 L13 21 Z" fill="url(#sise${key})" stroke="rgba(0,0,0,.4)" stroke-width="1.5"/><rect x="15" y="24" width="18" height="11" rx="2" fill="#fff4e3"/><path d="M18 29 L30 29" stroke="${cK}" stroke-width="2"/><path d="M17 15 L16 40" stroke="#fff" stroke-width="2" opacity=".5"/>`);
  }
};

/* ---------- Coffee grounds (fortune telling) ---------- */
ART.fal = function (sekiller) {
  const shape = {
    kus: `<path d="M-16 0 Q-8 -10 0 0 Q8 -10 16 0" stroke="#3a1d10" stroke-width="5" fill="none" stroke-linecap="round"/>`,
    yol: `<path d="M-20 14 Q-6 -4 6 6 T22 -14" stroke="#3a1d10" stroke-width="6" fill="none" stroke-linecap="round"/>`,
    kalp: `<path d="M0 12 L-14 -2 Q-16 -14 -6 -14 Q0 -14 0 -6 Q0 -14 6 -14 Q16 -14 14 -2 Z" fill="#3a1d10"/>`,
    balik: `<path d="M-16 0 Q0 -12 12 0 Q0 12 -16 0 Z M12 0 L22 -8 L22 8 Z" fill="#3a1d10"/>`,
    anahtar: `<circle cx="-10" cy="0" r="7" stroke="#3a1d10" stroke-width="5" fill="none"/><path d="M-3 0 L18 0 M12 0 L12 7 M17 0 L17 6" stroke="#3a1d10" stroke-width="5"/>`,
    yildiz: `<path d="M0 -14 L4 -4 L14 -4 L6 3 L9 13 L0 7 L-9 13 L-6 3 L-14 -4 L-4 -4 Z" fill="#3a1d10"/>`
  };
  const yer = [[60, 70], [112, 62], [86, 118]];
  return `<svg viewBox="0 0 170 170" aria-hidden="true">
    <defs><radialGradient id="telveG" cx=".45" cy=".4"><stop offset="0" stop-color="#e7d1ae"/><stop offset="1" stop-color="#b8956a"/></radialGradient></defs>
    <circle cx="85" cy="88" r="80" fill="rgba(0,0,0,.15)"/>
    <circle cx="85" cy="85" r="80" fill="#fffdf7" stroke="#d8c7ad" stroke-width="4"/>
    <circle cx="85" cy="85" r="72" fill="none" stroke="#2f7f7a" stroke-width="3" stroke-dasharray="8 6"/>
    <circle cx="85" cy="85" r="64" fill="url(#telveG)"/>
    ${[...Array(46)].map((_, i) => `<circle cx="${32 + ((i * 37) % 108)}" cy="${32 + ((i * 53) % 108)}" r="${1.5 + (i % 4)}" fill="#6b4226" opacity="${.35 + (i % 3) * .15}"/>`).join('')}
    ${sekiller.map((s, i) => `<g transform="translate(${yer[i][0]} ${yer[i][1]}) scale(1.2)" opacity=".9">${shape[s]}</g>`).join('')}
    <path d="M40 50 Q60 28 90 26" stroke="#fff" stroke-width="4" fill="none" opacity=".5" stroke-linecap="round"/>
  </svg>`;
};

/* =========================================================
   Mini-game illustrations (detailed equipment)
   ========================================================= */
const METAL = (id) => `<linearGradient id="${id}" x1="0" x2="1"><stop offset="0" stop-color="#7d868f"/><stop offset=".3" stop-color="#f3f6f8"/><stop offset=".55" stop-color="#b9c1c8"/><stop offset="1" stop-color="#5f676e"/></linearGradient>`;
const METAL_V = (id) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eef2f5"/><stop offset=".5" stop-color="#a9b1b8"/><stop offset="1" stop-color="#6d767e"/></linearGradient>`;
const TEZGAH = (w, y) => `<rect x="0" y="${y}" width="${w}" height="12" fill="#e9e2d8"/><rect x="0" y="${y}" width="${w}" height="3" fill="#fff"/><rect x="0" y="${y + 12}" width="${w}" height="40" fill="#8a5a36"/>`;
const cekirdek = (x, y, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r})"><ellipse rx="5" ry="3.6" fill="#5a2f16"/><path d="M-4 0 Q0 -1.5 4 0" stroke="#2a1408" stroke-width="1.2" fill="none"/><ellipse cx="-1.5" cy="-1.5" rx="1.6" ry=".8" fill="#9a5a30" opacity=".7"/></g>`;

// Grinder + portafilter + tamper (ids: degirmenSap, telveYigin, tamper)
ART.grinderScene = function () {
  const fasulye = [[66, 30, 10], [78, 26, -20], [90, 31, 30], [72, 38, 60], [86, 40, -10], [60, 40, 20], [96, 40, 45], [80, 46, 0], [68, 48, -30], [92, 48, 15]]
    .map(([x, y, r]) => cekirdek(x, y, r)).join('');
  return `<svg viewBox="0 0 320 170" xmlns="http://www.w3.org/2000/svg">
    <defs>${METAL('gm1')}${METAL_V('gm2')}
      <linearGradient id="gHop" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".5" stop-color="#e3f1f4" stop-opacity=".2"/><stop offset="1" stop-color="#bcd8df" stop-opacity=".5"/></linearGradient>
      <linearGradient id="gGovde" x1="0" x2="1"><stop offset="0" stop-color="#3a3f45"/><stop offset=".35" stop-color="#5c636b"/><stop offset="1" stop-color="#23272b"/></linearGradient>
      <linearGradient id="gAhsap" x1="0" x2="1"><stop offset="0" stop-color="#c48a52"/><stop offset=".5" stop-color="#9c6638"/><stop offset="1" stop-color="#6e4428"/></linearGradient>
      <radialGradient id="gTelve" cx=".5" cy=".3"><stop offset="0" stop-color="#6b3a1c"/><stop offset="1" stop-color="#3a1d0c"/></radialGradient>
    </defs>
    ${BACKDROP()}${TEZGAH(320, 140)}
    <!-- grinder -->
    <ellipse cx="80" cy="140" rx="46" ry="5" fill="rgba(0,0,0,.25)"/>
    <path d="M50 12 L110 12 L98 58 L62 58 Z" fill="url(#gHop)" stroke="#9cc2cc" stroke-width="2"/>
    <clipPath id="hopIc"><path d="M52 14 L108 14 L97 57 L63 57 Z"/></clipPath>
    <g clip-path="url(#hopIc)">${fasulye}</g>
    <rect x="46" y="6" width="68" height="8" rx="4" fill="#2b2f33"/><rect x="74" y="1" width="12" height="6" rx="3" fill="#2b2f33"/>
    <path d="M56 16 L62 54" stroke="#fff" stroke-width="3" opacity=".6"/>
    <rect x="58" y="58" width="44" height="12" rx="3" fill="url(#gm1)"/>
    <path d="M52 70 L108 70 L114 132 L46 132 Z" fill="url(#gGovde)"/>
    <path d="M56 74 L60 128" stroke="#fff" stroke-width="2" opacity=".2"/>
    <g id="degirmenSap"><circle cx="80" cy="88" r="12" fill="url(#gm1)" stroke="#3a3f45" stroke-width="2"/><path d="M80 78 L80 86" stroke="#e2513b" stroke-width="3" stroke-linecap="round"/>${[0, 45, 90, 135, 180, 225, 270, 315].map(a => `<line x1="80" y1="74" x2="80" y2="76" stroke="#ddd" stroke-width="1.5" transform="rotate(${a} 80 88)"/>`).join('')}</g>
    <rect x="68" y="106" width="24" height="10" rx="2" fill="#1d2023"/><path d="M72 116 L88 116 L84 124 L76 124 Z" fill="url(#gm1)"/>
    <rect x="44" y="130" width="72" height="10" rx="3" fill="url(#gm2)"/>
    <circle cx="104" cy="82" r="3" fill="#5aa85a"/><circle cx="104" cy="82" r="6" fill="#5aa85a" opacity=".25"/>
    <!-- portafilter -->
    <g transform="translate(150 70)">
      <ellipse cx="38" cy="70" rx="44" ry="5" fill="rgba(0,0,0,.25)"/>
      <path d="M2 30 L74 30 L68 52 Q38 60 8 52 Z" fill="url(#gm1)" stroke="#5f676e" stroke-width="1.5"/>
      <rect x="-2" y="26" width="80" height="7" rx="3" fill="url(#gm2)"/>
      <path d="M8 36 L68 36" stroke="#fff" stroke-width="1.5" opacity=".5"/>
      <g id="telveYigin"><path d="M6 30 Q38 4 70 30 Z" fill="url(#gTelve)"/>${[...Array(12)].map((_, i) => `<circle cx="${14 + i * 4.5}" cy="${26 - Math.sin(i / 11 * Math.PI) * 14}" r="1.2" fill="#8a5530"/>`).join('')}</g>
      <path d="M28 56 L26 66 L34 66 L32 56 Z M44 56 L42 66 L50 66 L48 56 Z" fill="url(#gm1)" stroke="#5f676e" stroke-width="1"/>
      <path d="M74 38 L92 40 L92 48 L72 46 Z" fill="url(#gm1)"/>
      <rect x="90" y="36" width="78" height="15" rx="7.5" fill="#1d1d1d"/><rect x="94" y="38" width="66" height="4" rx="2" fill="#555"/>
      <circle cx="160" cy="43.5" r="3" fill="#e2513b"/>
    </g>
    <!-- tamper -->
    <g id="tamper" transform="translate(0 0)">
      <g transform="translate(163 4)">
        <path d="M10 0 Q24 -4 38 0 L34 34 Q24 40 14 34 Z" fill="url(#gAhsap)"/>
        <path d="M16 4 L18 30" stroke="#fff" stroke-width="2.5" opacity=".35"/>
        <rect x="18" y="34" width="12" height="8" fill="url(#gm1)"/>
        <rect x="2" y="42" width="44" height="12" rx="3" fill="url(#gm1)" stroke="#5f676e"/>
        <path d="M6 45 L42 45" stroke="#fff" stroke-width="1.5" opacity=".7"/>
      </g>
    </g>
    <text x="80" y="164" text-anchor="middle" font-family="Nunito" font-size="10" font-weight="900" fill="#fff4e3">GRINDER</text>
    <text x="214" y="164" text-anchor="middle" font-family="Nunito" font-size="10" font-weight="900" fill="#fff4e3">PORTAFILTER + TAMPER</text>
  ${kraftCanta(266, 92, 'BRAZIL')}${[[262,142,10],[256,145,-40]].map(([x,y,r])=>cekirdek(x,y,r)).join('')}
    <g transform="translate(118 112)"><rect width="26" height="28" rx="4" fill="#2b2f33"/><rect x="2" y="2" width="22" height="6" rx="2" fill="#5f676e"/><rect x="3" y="10" width="20" height="16" fill="#3a1d0c"/><text x="13" y="21" text-anchor="middle" font-size="4.5" font-weight="900" font-family="Nunito" fill="#c9a36a">KNOCK</text></g>
  </svg>`;
};

// Espresso machine with flowing shot
ART.machineScene = function () {
  return `<svg viewBox="0 0 320 170" xmlns="http://www.w3.org/2000/svg">
    <defs>${METAL('mm1')}${METAL_V('mm2')}
      <linearGradient id="mRed" x1="0" x2="1"><stop offset="0" stop-color="#a8321f"/><stop offset=".3" stop-color="#ef6a52"/><stop offset=".6" stop-color="#d9472f"/><stop offset="1" stop-color="#8a2818"/></linearGradient>
      <radialGradient id="mCrema" cx=".5" cy=".4"><stop offset="0" stop-color="#d9a066"/><stop offset="1" stop-color="#8a5530"/></radialGradient>
    </defs>
    ${BACKDROP()}${TEZGAH(320, 146)}
    <ellipse cx="160" cy="146" rx="110" ry="6" fill="rgba(0,0,0,.25)"/>
    <rect x="58" y="6" width="204" height="12" rx="4" fill="url(#mm2)"/>
    ${[0, 1, 2].map(i => `<g transform="translate(${80 + i * 22} -2)"><rect x="0" y="0" width="16" height="9" rx="2" fill="#fffaf1" stroke="#cdbb9e"/></g>`).join('')}
    <rect x="52" y="18" width="216" height="66" rx="10" fill="url(#mRed)"/>
    <path d="M60 24 L60 78" stroke="#fff" stroke-width="3" opacity=".25"/>
    <rect x="52" y="44" width="216" height="5" fill="url(#mm1)"/>
    <g transform="translate(88 32)"><circle r="16" fill="url(#mm1)"/><circle r="12" fill="#fffaf1"/>${[...Array(9)].map((_, i) => `<line x1="0" y1="-10" x2="0" y2="-8" stroke="#3b2418" transform="rotate(${-120 + i * 30})"/>`).join('')}<path d="M0 0 L5 -7" stroke="#e2513b" stroke-width="2"/><circle r="2" fill="#3b2418"/></g>
    <text x="160" y="38" text-anchor="middle" font-family="Pacifico, cursive" font-size="14" fill="#fff4e3">Köşe</text>
    <g transform="translate(232 32)"><circle r="9" fill="url(#mm1)"/><rect x="-2" y="-14" width="4" height="10" fill="#2b2b2b"/></g>
    <!-- group head + portafilter -->
    <rect x="132" y="84" width="56" height="14" rx="3" fill="url(#mm1)"/>
    <path d="M136 98 L184 98 L178 112 Q160 118 142 112 Z" fill="url(#mm1)" stroke="#5f676e"/>
    <rect x="184" y="100" width="70" height="12" rx="6" fill="#1d1d1d"/>
    <path d="M150 112 L149 118 L155 118 L154 112 Z M166 112 L165 118 L171 118 L170 112 Z" fill="url(#mm1)"/>
    <path class="akis" d="M152 118 L152 136 M168 118 L168 136" stroke="#5a2f16" stroke-width="3" stroke-linecap="round" stroke-dasharray="4 3"/>
    <!-- steam wand -->
    <path d="M250 84 L252 122 Q252 130 246 132" stroke="url(#mm1)" stroke-width="5" fill="none" stroke-linecap="round"/>
    <!-- cup on drip tray -->
    <rect x="96" y="136" width="128" height="10" rx="2" fill="#2b2f33"/>${[...Array(12)].map((_, i) => `<rect x="${100 + i * 10}" y="138" width="6" height="6" fill="#1a1d20"/>`).join('')}
    <path d="M142 118 L178 118 L174 136 L146 136 Z" fill="#fffdf7" stroke="#d8c7ad" stroke-width="1.5"/>
    <ellipse cx="160" cy="120" rx="16" ry="3" fill="url(#mCrema)"/>
    <path d="M178 122 Q188 124 176 132" stroke="#fffdf7" stroke-width="3" fill="none"/>
    <path d="M147 122 L149 132" stroke="#fff" stroke-width="2" opacity=".7"/>
  <g transform="translate(272 104)"><path d="M4 8 L26 8 L28 40 Q15 44 2 40 Z" fill="url(#mm1)" stroke="#5f676e"/><path d="M4 8 L-4 4" stroke="#5f676e" stroke-width="2.5"/><path d="M26 14 Q36 18 30 30" stroke="#5f676e" stroke-width="3" fill="none"/><path d="M7 12 L6 36" stroke="#fff" stroke-width="2" opacity=".7"/></g>
    <g transform="translate(14 112)"><rect width="34" height="30" rx="4" fill="#3b2418"/><rect x="3" y="3" width="28" height="24" rx="2" fill="#2a1a12"/>${[0,1,2].map(i=>`<ellipse cx="${10+i*7}" cy="${12+(i%2)*6}" rx="3.5" ry="2.5" fill="#5a2f16"/>`).join('')}<text x="17" y="26" text-anchor="middle" font-size="4.5" font-weight="900" font-family="Nunito" fill="#c9a36a">PUCKS</text></g>
  </svg>`;
};

// Milk pitcher + steam wand + thermometer
ART.steamScene = function () {
  return `<svg viewBox="0 0 320 170" xmlns="http://www.w3.org/2000/svg">
    <defs>${METAL('sm1')}${METAL_V('sm2')}<linearGradient id="sSut" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffdf7"/><stop offset="1" stop-color="#eee0c8"/></linearGradient></defs>
    ${BACKDROP()}${TEZGAH(320, 146)}
    <rect x="96" y="0" width="128" height="26" rx="4" fill="#c94a40"/><rect x="96" y="22" width="128" height="5" fill="url(#sm1)"/>
    <path d="M176 26 L178 70 Q178 86 166 92" stroke="url(#sm1)" stroke-width="7" fill="none" stroke-linecap="round"/>
    <circle cx="176" cy="34" r="7" fill="url(#sm1)" stroke="#5f676e"/>
    <ellipse cx="160" cy="146" rx="56" ry="5" fill="rgba(0,0,0,.25)"/>
    <path d="M118 62 L196 62 L204 140 Q160 150 112 140 Z" fill="url(#sm1)" stroke="#5f676e" stroke-width="1.5"/>
    <path d="M118 62 L100 52 L120 58 Z" fill="url(#sm1)" stroke="#5f676e"/>
    <path d="M198 74 Q232 80 220 120 Q214 130 202 128" stroke="url(#sm1)" stroke-width="9" fill="none"/>
    <ellipse cx="157" cy="64" rx="38" ry="6" fill="url(#sSut)"/>
    ${[...Array(7)].map((_, i) => `<circle cx="${132 + i * 8}" cy="${63 + (i % 2) * 2}" r="${2 + (i % 3)}" fill="#fff" stroke="#e6dccb" stroke-width=".8"/>`).join('')}
    <path d="M124 70 L126 134" stroke="#fff" stroke-width="4" opacity=".6"/>
    <g class="buhar-anim" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".85"><path d="M150 52 q-8 -10 0 -20 t0 -20"/><path d="M170 50 q-8 -10 0 -20 t0 -18"/></g>
    <!-- thermometer clipped to the pitcher -->
    <g transform="translate(118 30)"><rect x="-4" y="0" width="8" height="70" rx="4" fill="#f4f4f4" stroke="#999"/><circle cx="0" cy="-8" r="11" fill="#fff" stroke="#5f676e" stroke-width="2"/><path d="M-6 -12 A7 7 0 0 1 6 -12" stroke="#5aa85a" stroke-width="3" fill="none"/><path d="M0 -8 L4 -14" stroke="#e2513b" stroke-width="2"/></g>
    <text x="40" y="164" font-family="Nunito" font-size="10" font-weight="900" fill="#fff4e3">STEAM WAND</text>
  <g transform="translate(24 66)"><path d="M6 14 L30 14 L34 22 L34 78 Q18 82 2 78 L2 22 Z" fill="#fffdf7" stroke="#d8c7ad" stroke-width="1.5"/><path d="M10 0 L26 0 L30 14 L6 14 Z" fill="#fffdf7" stroke="#d8c7ad"/><rect x="11" y="-6" width="14" height="7" rx="2" fill="#2f7f7a"/><rect x="4" y="34" width="28" height="22" fill="#2f7f7a"/><text x="18" y="48" text-anchor="middle" font-size="7" font-weight="900" font-family="Nunito" fill="#fff4e3">MILK</text><path d="M7 24 L7 74" stroke="#fff" stroke-width="2.5" opacity=".8"/></g>
    <g transform="translate(258 110)"><path d="M0 4 L40 4 L36 34 L4 34 Z" fill="#fffdf7" stroke="#d8c7ad"/><path d="M40 10 Q50 14 38 24" stroke="#fffdf7" stroke-width="4" fill="none"/><ellipse cx="20" cy="5" rx="18" ry="3" fill="#c89466"/><path d="M14 4 Q20 -2 26 4 Q20 9 14 4 Z" fill="#fffaf1"/><ellipse cx="20" cy="36" rx="24" ry="4" fill="#fffdf7" stroke="#d8c7ad"/></g>
  </svg>`;
};

// Cezve on a gas flame (ids: cezveIc, kopuk)
ART.cezveScene = function () {
  return `<svg viewBox="0 0 320 170" xmlns="http://www.w3.org/2000/svg">
    <defs>${METAL('cm1')}
      <linearGradient id="cBakir" x1="0" x2="1"><stop offset="0" stop-color="#8a4a1a"/><stop offset=".3" stop-color="#f0a55a"/><stop offset=".55" stop-color="#c97a32"/><stop offset="1" stop-color="#6e3a12"/></linearGradient>
      <radialGradient id="cAlev" cx=".5" cy=".8" r=".8"><stop offset="0" stop-color="#bfe3ff"/><stop offset=".4" stop-color="#4a8cff"/><stop offset="1" stop-color="#ff9a3a" stop-opacity="0"/></radialGradient>
      <radialGradient id="cKopuk" cx=".5" cy=".2"><stop offset="0" stop-color="#e8c79a"/><stop offset="1" stop-color="#a06a3a"/></radialGradient>
      <clipPath id="cezveIc"><path d="M110 22 L186 22 L194 132 Q148 144 102 132 Z"/></clipPath>
    </defs>
    ${BACKDROP()}${TEZGAH(320, 152)}
    <!-- stove -->
    <rect x="70" y="140" width="160" height="14" rx="4" fill="#2b2f33"/>
    <g class="alev">${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${104 + i * 16} 142 Q${98 + i * 16} 128 ${104 + i * 16} 118 Q${110 + i * 16} 128 ${104 + i * 16} 142 Z" fill="url(#cAlev)"/>`).join('')}</g>
    <rect x="92" y="136" width="116" height="6" rx="2" fill="#4a4f55"/>
    <!-- cezve -->
    <path d="M110 22 L186 22 L194 132 Q148 144 102 132 Z" fill="url(#cBakir)" stroke="#5a2e0c" stroke-width="2.5"/>
    <g clip-path="url(#cezveIc)"><rect x="90" y="132" width="120" height="0" fill="#2e170c"/><rect id="kopuk" x="90" y="120" width="120" height="40" fill="url(#cKopuk)"/>
      ${[...Array(8)].map((_, i) => `<circle cx="${112 + i * 10}" cy="${126 + (i % 2) * 3}" r="2.5" fill="#f3dcb8" opacity=".7"/>`).join('')}</g>
    <path d="M108 22 Q100 18 104 12 L112 18" fill="url(#cBakir)" stroke="#5a2e0c" stroke-width="2"/>
    <path d="M116 30 L112 124" stroke="#fff" stroke-width="4" opacity=".35"/>
    <path d="M104 80 Q148 90 192 80" stroke="#5a2e0c" stroke-width="2" fill="none" opacity=".6"/>
    ${[0, 1, 2, 3, 4].map(i => `<circle cx="${122 + i * 13}" cy="86" r="2.5" fill="#f6c27a"/>`).join('')}
    <rect x="186" y="44" width="16" height="12" rx="3" fill="url(#cBakir)"/>
    <path d="M200 46 L296 30 L298 42 L200 56 Z" fill="#3b2418"/><path d="M206 48 L290 35" stroke="#7a4a2a" stroke-width="2"/>
    <circle cx="292" cy="36" r="4" fill="#c99a24"/>
    <line x1="96" y1="40" x2="200" y2="40" stroke="#5aa85a" stroke-width="3" stroke-dasharray="7 4"/>
    <text x="210" y="34" font-family="Nunito" font-size="10" font-weight="900" fill="#3c7a3c" transform="rotate(-9 210 34)"> </text>
  <g transform="translate(18 104)"><path d="M0 10 Q0 34 22 34 Q44 34 44 10 Z" fill="#2f7f7a" stroke="#1d5550" stroke-width="1.5"/><ellipse cx="22" cy="10" rx="22" ry="5" fill="#3a958f"/><ellipse cx="22" cy="10" rx="18" ry="3.5" fill="#fffdf7"/>${[[14,9],[20,8],[27,10],[22,11]].map(([x,y])=>`<rect x="${x}" y="${y-2}" width="4" height="3" fill="#fff" stroke="#ddd" stroke-width=".5"/>`).join('')}<path d="M30 6 L48 -8" stroke="url(#cm1)" stroke-width="3" stroke-linecap="round"/><text x="22" y="26" text-anchor="middle" font-size="5" font-weight="900" font-family="Nunito" fill="#fff4e3">SUGAR</text></g>
    <g transform="translate(222 100)">
      <ellipse cx="44" cy="44" rx="48" ry="8" fill="#a86a2a" stroke="#6e3a12" stroke-width="1.5"/><ellipse cx="44" cy="42" rx="44" ry="6" fill="url(#cBakir)"/>
      <ellipse cx="30" cy="40" rx="18" ry="4" fill="#fffdf7" stroke="#d8c7ad"/>
      <path d="M20 22 L40 22 L38 38 Q30 41 22 38 Z" fill="#fffdf7" stroke="#d8c7ad"/><path d="M22 28 L38 28" stroke="#c9a24a" stroke-width="2"/><path d="M23 32 q3 -3 6 0 t6 0" stroke="#2f7f7a" stroke-width="1.2" fill="none"/><path d="M40 26 Q46 28 40 34" stroke="#fffdf7" stroke-width="2.5" fill="none"/>
      <rect x="56" y="30" width="9" height="8" rx="1.5" fill="#f6a5b8" stroke="#fff"/><rect x="66" y="32" width="9" height="8" rx="1.5" fill="#fbe3c4" stroke="#fff"/><rect x="61" y="24" width="9" height="8" rx="1.5" fill="#f6a5b8" stroke="#fff"/>
      <path d="M52 40 L78 40" stroke="#fff" stroke-width="1" opacity=".6"/>
      <path d="M8 40 Q2 36 6 30 L12 34" fill="url(#cBakir)"/>
      <g transform="translate(82 26)"><rect width="8" height="14" rx="2" fill="rgba(220,240,246,.7)" stroke="#8fb9c4"/><rect x="1" y="5" width="6" height="8" fill="#cfeef5"/></g>
    </g>
  </svg>`;
};

// Shared backdrop for the mini-game scenes: tiled wall, shelf, plant, warm light
const BACKDROP = () => `
  <defs>
    <linearGradient id="bdDuvar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6e7cd"/><stop offset="1" stop-color="#e9d3b0"/></linearGradient>
    <radialGradient id="bdIsik" cx=".2" cy="0" r=".9"><stop offset="0" stop-color="#fff6dc" stop-opacity=".9"/><stop offset="1" stop-color="#fff6dc" stop-opacity="0"/></radialGradient>
    <pattern id="bdKaro" width="20" height="20" patternUnits="userSpaceOnUse"><rect width="20" height="20" fill="#2f7f7a"/><rect x="1" y="1" width="18" height="18" rx="2" fill="#3a958f"/><path d="M10 4 L16 10 L10 16 L4 10 Z" fill="none" stroke="#f3e3c8" stroke-width="1" opacity=".5"/></pattern>
  </defs>
  <rect width="320" height="170" fill="url(#bdDuvar)"/>
  <rect y="96" width="320" height="50" fill="url(#bdKaro)" opacity=".9"/>
  <rect y="92" width="320" height="5" fill="#8a5a36"/>
  <rect width="320" height="170" fill="url(#bdIsik)"/>
  <rect x="6" y="34" width="70" height="5" rx="2" fill="#8a5a36"/>
  <g transform="translate(12 14)"><path d="M0 20 L16 20 L14 8 L2 8 Z" fill="#c9653f"/><path d="M8 8 Q2 -4 6 -8 Q9 0 8 8 Q8 -6 14 -10 Q14 0 8 8" fill="#5aa85a"/></g>
  <g transform="translate(34 16)"><rect width="14" height="18" rx="3" fill="rgba(255,255,255,.6)" stroke="#9c7a56"/><rect x="2" y="6" width="10" height="10" rx="2" fill="#4a2614"/></g>
  <g transform="translate(52 16)"><rect width="14" height="18" rx="3" fill="rgba(255,255,255,.6)" stroke="#9c7a56"/><rect x="2" y="8" width="10" height="8" rx="2" fill="#c9a36a"/></g>
  <rect x="244" y="34" width="70" height="5" rx="2" fill="#8a5a36"/>
  <g transform="translate(252 18)"><path d="M0 16 Q-2 4 9 2 Q20 4 18 16 Z" fill="#fffaf1" stroke="#c9a36a"/><path d="M18 6 Q24 8 20 13" stroke="#fffaf1" stroke-width="2.5" fill="none"/></g>
  <g transform="translate(282 12)"><rect width="22" height="22" rx="3" fill="#f3e3c8" stroke="#8a5a36" stroke-width="2"/><ellipse cx="11" cy="11" rx="5" ry="7" fill="#4a2614" transform="rotate(20 11 11)"/></g>`;

const kraftCanta = (x, y, ad) => `<g transform="translate(${x} ${y})">
  <path d="M2 50 L4 10 L8 4 L42 4 L46 10 L48 50 Q25 54 2 50 Z" fill="#c9a06a" stroke="#8a6a3a" stroke-width="1.5"/>
  <path d="M8 4 L12 0 L38 0 L42 4" fill="#b88a52" stroke="#8a6a3a"/><path d="M6 12 L44 12" stroke="#8a6a3a" stroke-dasharray="3 2"/>
  <rect x="10" y="20" width="30" height="20" rx="2" fill="#fffaf1"/><circle cx="25" cy="27" r="4" fill="#4a2614"/>
  <text x="25" y="38" text-anchor="middle" font-size="5" font-weight="900" font-family="Nunito" fill="#3b2418">${ad}</text>
  <path d="M8 14 L7 46" stroke="#fff" stroke-width="2" opacity=".35"/></g>`;

// Pour-over: V60 on a glass server, or a real hourglass Chemex. Digital scale,
// bag of beans, gooseneck kettle with steam and water stream.
// ids used by the game: kagit, telve, ibrik, suAkis, demlenen
ART.pourScene = function (key) {
  const v60 = key === 'v60';
  const defs = `<defs>${METAL('pm1')}${METAL_V('pm2')}
      <linearGradient id="pCam" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".7"/><stop offset=".45" stop-color="#e6f4f7" stop-opacity=".2"/><stop offset="1" stop-color="#b6d6de" stop-opacity=".6"/></linearGradient>
      <linearGradient id="pKahve" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a8643a"/><stop offset=".3" stop-color="#6b3a1c"/><stop offset="1" stop-color="#3a1d0c"/></linearGradient>
      <linearGradient id="pSeramik" x1="0" x2="1"><stop offset="0" stop-color="#a8321f"/><stop offset=".35" stop-color="#f27a62"/><stop offset=".6" stop-color="#d9472f"/><stop offset="1" stop-color="#8a2818"/></linearGradient>
      <linearGradient id="pAhsap" x1="0" x2="1"><stop offset="0" stop-color="#6e4428"/><stop offset=".4" stop-color="#c48a52"/><stop offset="1" stop-color="#5a3820"/></linearGradient>
      <radialGradient id="pTelve" cx=".5" cy=".2"><stop offset="0" stop-color="#8a5530"/><stop offset="1" stop-color="#3a1d0c"/></radialGradient>
    </defs>`;
  // Scale under the brewer
  const terazi = `<ellipse cx="130" cy="146" rx="66" ry="4" fill="rgba(0,0,0,.25)"/>
    <rect x="70" y="134" width="120" height="12" rx="4" fill="#2b2f33"/><rect x="70" y="134" width="120" height="3" rx="1.5" fill="#555b61"/>
    <rect x="114" y="138" width="32" height="7" rx="1.5" fill="#0e1a12"/><text x="130" y="144" text-anchor="middle" font-size="5.5" font-family="monospace" fill="#6dff8a">320.0g</text>
    <circle cx="160" cy="141.5" r="2" fill="#e2513b"/><circle cx="168" cy="141.5" r="2" fill="#5aa85a"/>`;
  let brewer;
  if (v60) {
    brewer = `
      <!-- glass server -->
      <path d="M92 92 L168 92 L174 132 Q130 138 86 132 Z" fill="url(#pCam)" stroke="#8fb9c4" stroke-width="2.5"/>
      <clipPath id="serverIc"><path d="M94 94 L166 94 L172 131 Q130 137 88 131 Z"/></clipPath>
      <g clip-path="url(#serverIc)"><rect id="demlenen" x="80" y="134" width="100" height="0" fill="url(#pKahve)"/></g>
      <path d="M168 100 Q186 104 180 122 Q176 128 170 126" stroke="#8fb9c4" stroke-width="4" fill="none"/>
      ${[0, 1, 2].map(i => `<path d="M92 ${104 + i * 9} L96 ${104 + i * 9}" stroke="#6f9aa6" stroke-width="1.2"/>`).join('')}
      <path d="M98 98 L94 128" stroke="#fff" stroke-width="3" opacity=".7"/>
      <!-- V60 ceramic cone on its base plate -->
      <ellipse cx="130" cy="90" rx="30" ry="5" fill="#a8321f"/><ellipse cx="130" cy="88" rx="30" ry="5" fill="url(#pSeramik)"/>
      <path d="M78 14 L182 14 L144 84 L116 84 Z" fill="url(#pSeramik)" stroke="#6e1e10" stroke-width="2"/>
      <path d="M180 30 Q200 32 196 50 Q192 58 172 50" stroke="url(#pSeramik)" stroke-width="7" fill="none"/>
      ${[0, 1, 2, 3, 4].map(i => `<path d="M${92 + i * 19} 18 Q${112 + i * 6} 50 ${120 + i * 5} 80" stroke="#fff" stroke-width="1.4" opacity=".3" fill="none"/>`).join('')}
      <ellipse cx="130" cy="14" rx="52" ry="5" fill="#c94a40" stroke="#6e1e10" stroke-width="1.5"/>
      <ellipse cx="130" cy="14" rx="46" ry="3.5" fill="#8a2818"/>
      <path id="kagit" d="M86 12 L174 12 L142 78 L118 78 Z" fill="#fffdf7" opacity=".5"/>
      <path d="M86 12 L174 12" stroke="#fffdf7" stroke-width="3" opacity=".9"/>
      <path id="telve" d="M100 40 Q130 30 160 40 L142 76 L118 76 Z" fill="url(#pTelve)" opacity="0"/>
      <path d="M84 18 L108 66" stroke="#fff" stroke-width="3" opacity=".45"/>`;
  } else {
    brewer = `
      <!-- Chemex: one hourglass glass vessel with a wooden collar -->
      <clipPath id="serverIc"><path d="M118 92 Q84 100 84 120 Q86 134 130 134 Q174 134 176 120 Q176 100 142 92 Z"/></clipPath>
      <path d="M76 12 L184 12 L144 80 L144 92 Q180 100 180 120 Q178 138 130 138 Q82 138 80 120 Q80 100 116 92 L116 80 Z" fill="url(#pCam)" stroke="#8fb9c4" stroke-width="2.5" stroke-linejoin="round"/>
      <g clip-path="url(#serverIc)"><rect id="demlenen" x="80" y="136" width="100" height="0" fill="url(#pKahve)"/></g>
      <path d="M184 12 L194 16 L184 22" fill="url(#pCam)" stroke="#8fb9c4" stroke-width="2"/>
      <!-- folded paper filter, taller on the spout side -->
      <path id="kagit" d="M80 6 L182 4 L144 76 L116 76 Z" fill="#fffdf7" opacity=".55" stroke="#e9dfcc"/>
      <path d="M80 6 L130 76 M182 4 L130 76 M106 6 L128 74" stroke="#e9dfcc" stroke-width="1.2" opacity=".9"/>
      <path id="telve" d="M100 40 Q130 30 160 40 L142 74 L118 74 Z" fill="url(#pTelve)" opacity="0"/>
      <!-- wooden collar and leather tie -->
      <path d="M108 72 Q130 66 152 72 L156 96 Q130 102 104 96 Z" fill="url(#pAhsap)" stroke="#3b2418" stroke-width="1.5"/>
      <path d="M106 84 Q130 90 154 84" stroke="#6b4423" stroke-width="3" fill="none"/>
      <path d="M150 86 L160 104 M152 86 L166 100" stroke="#6b4423" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="161" cy="105" r="3.5" fill="#3b2418"/><circle cx="167" cy="101" r="3.5" fill="#3b2418"/>
      <path d="M86 16 L110 60 M90 104 Q88 118 96 128" stroke="#fff" stroke-width="3" opacity=".6" fill="none"/>`;
  }
  return `<svg viewBox="0 0 320 170" xmlns="http://www.w3.org/2000/svg">${defs}${BACKDROP()}${TEZGAH(320, 146)}
    ${kraftCanta(10, 92, 'ETHIOPIA')}
    ${[[64, 140, 20], [70, 143, -30], [58, 144, 60]].map(([x, y, r]) => cekirdek(x, y, r)).join('')}
    ${terazi}${brewer}
    <!-- gooseneck kettle -->
    <g id="ibrik">
      <ellipse cx="262" cy="140" rx="36" ry="4" fill="rgba(0,0,0,.2)"/>
      <rect x="226" y="128" width="72" height="12" rx="3" fill="#2b2f33"/><circle cx="290" cy="134" r="2.5" fill="#e2513b"/>
      <path d="M232 40 L292 40 L298 122 Q262 132 226 122 Z" fill="url(#pm1)" stroke="#5f676e" stroke-width="1.5"/>
      <path d="M234 40 Q262 24 290 40" fill="url(#pm2)" stroke="#5f676e"/><rect x="258" y="24" width="8" height="8" rx="3" fill="#1d1d1d"/>
      <path d="M230 108 Q206 104 200 62 Q197 32 176 22" stroke="url(#pm1)" stroke-width="7" fill="none" stroke-linecap="round"/>
      <path d="M230 108 Q206 104 200 62 Q197 32 176 22" stroke="#fff" stroke-width="1.5" fill="none" opacity=".6"/>
      <path d="M296 54 Q318 66 304 100" stroke="#1d1d1d" stroke-width="8" fill="none" stroke-linecap="round"/>
      <path d="M240 46 L236 116" stroke="#fff" stroke-width="4" opacity=".7"/>
      <rect x="244" y="70" width="34" height="14" rx="3" fill="#fffaf1" opacity=".85"/><text x="261" y="80" text-anchor="middle" font-size="6.5" font-weight="900" font-family="Nunito" fill="#3b2418">93°C</text>
      <g class="buhar-anim" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"><path d="M176 16 q-5 -6 0 -12"/><path d="M182 14 q-5 -6 0 -12"/></g>
    </g>
    <path id="suAkis" d="M175 22 Q150 22 132 40" stroke="#bfe6f0" stroke-width="3.5" fill="none" stroke-linecap="round" opacity="0"/>
  </svg>`;
};

// Bloom close-up: puffing coffee bed with bubbles
ART.bloomScene = function (key) {
  return `<svg viewBox="0 0 320 120" xmlns="http://www.w3.org/2000/svg">
    <defs><radialGradient id="bTelve" cx=".5" cy=".3"><stop offset="0" stop-color="#b8743c"/><stop offset=".6" stop-color="#6b3a1c"/><stop offset="1" stop-color="#3a1d0c"/></radialGradient></defs>
    <path d="M60 10 L260 10 L190 110 L130 110 Z" fill="${key === 'v60' ? '#d9472f' : '#e9e0cf'}" stroke="#5a3420" stroke-width="2.5"/>
    <path d="M72 14 L248 14 L184 104 L136 104 Z" fill="#fffdf7"/>
    <path class="bloom-sis" d="M96 52 Q160 18 224 52 L184 100 L136 100 Z" fill="url(#bTelve)"/>
    ${[...Array(14)].map((_, i) => `<circle class="kabarcik" style="animation-delay:${(i % 5) * .3}s" cx="${112 + (i * 23) % 96}" cy="${46 + (i * 17) % 34}" r="${2 + (i % 3)}" fill="#e8c69a" opacity=".85"/>`).join('')}
  </svg>`;
};

/* ---------- Detailed pastry case ---------- */
ART.pastryCase = function () {
  return `
    <defs>
      <linearGradient id="vCam" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#f4fbfd" stop-opacity=".55"/><stop offset="1" stop-color="#d4ecf2" stop-opacity=".25"/></linearGradient>
      <linearGradient id="vAhsap" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#7a4a2a"/><stop offset="1" stop-color="#3b2418"/></linearGradient>
      <linearGradient id="vRaf" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#fffdf7"/><stop offset="1" stop-color="#d8cdb8"/></linearGradient>
      <radialGradient id="vIsik" cx=".5" cy="0" r="1"><stop offset="0" stop-color="#fff3c4" stop-opacity=".6"/><stop offset="1" stop-color="#fff3c4" stop-opacity="0"/></radialGradient>
      <linearGradient id="brioche" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9a65a"/><stop offset=".6" stop-color="#c97a32"/><stop offset="1" stop-color="#8a4a1a"/></linearGradient>
      <linearGradient id="krema" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffefa"/><stop offset="1" stop-color="#efe4d0"/></linearGradient>
      <linearGradient id="fistik" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dcebb0"/><stop offset="1" stop-color="#a9c47a"/></linearGradient>
      <linearGradient id="brw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a2e16"/><stop offset="1" stop-color="#2a1408"/></linearGradient>
      <linearGradient id="kadife" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d8443a"/><stop offset="1" stop-color="#8e1e18"/></linearGradient>
      <radialGradient id="cilek" cx=".4" cy=".3"><stop offset="0" stop-color="#ff7a6a"/><stop offset="1" stop-color="#b8231a"/></radialGradient>
    </defs>
    <!-- base cabinet -->
    <rect x="-6" y="102" width="252" height="20" rx="4" fill="url(#vAhsap)"/>
    <rect x="-6" y="102" width="252" height="3" fill="#a8703f"/>
    <!-- glass -->
    <path d="M2 102 L2 26 Q2 8 20 8 L220 8 Q238 8 238 26 L238 102 Z" fill="url(#vCam)" stroke="#9cc2cc" stroke-width="3"/>
    <rect x="4" y="10" width="232" height="40" fill="url(#vIsik)"/>
    <rect x="14" y="10" width="212" height="5" rx="2" fill="#fff3c4" opacity=".9"/>
    <!-- top shelf -->
    <rect x="8" y="56" width="224" height="6" fill="url(#vRaf)"/><rect x="8" y="62" width="224" height="2" fill="rgba(0,0,0,.15)"/>
    <!-- maritozzo with strawberry -->
    <g transform="translate(14 24)">
      <ellipse cx="22" cy="32" rx="22" ry="4" fill="#e9e2d8"/><ellipse cx="22" cy="30" rx="20" ry="3" fill="#fffdf7" stroke="#ddd"/>
      <path d="M4 28 Q4 10 22 9 Q40 10 40 28 Z" fill="url(#brioche)"/>
      <path d="M5 22 Q22 12 39 22 Q22 30 5 22 Z" fill="url(#krema)" stroke="#e8dcc6"/>
      <path d="M10 20 Q16 16 22 16" stroke="#fff" stroke-width="2" fill="none"/>
      <path d="M18 14 Q22 4 26 14 Q22 20 18 14 Z" fill="url(#cilek)"/><path d="M20 6 L22 3 L24 6" stroke="#4f9a4a" stroke-width="2" fill="none"/>
      <path d="M10 26 Q12 24 14 26" stroke="#e9a65a" fill="none"/><ellipse cx="14" cy="12" rx="4" ry="1.5" fill="#fff" opacity=".4"/>
    </g>
    <!-- pistachio maritozzo -->
    <g transform="translate(68 24)">
      <ellipse cx="22" cy="32" rx="22" ry="4" fill="#e9e2d8"/><ellipse cx="22" cy="30" rx="20" ry="3" fill="#fffdf7" stroke="#ddd"/>
      <path d="M4 28 Q4 10 22 9 Q40 10 40 28 Z" fill="url(#brioche)"/>
      <path d="M5 22 Q22 12 39 22 Q22 30 5 22 Z" fill="url(#fistik)" stroke="#9ab468"/>
      ${[[14, 18], [20, 16], [27, 17], [32, 20], [18, 21], [25, 21]].map(([x, y]) => `<path d="M${x} ${y} l2 -1.5 l1.5 2 Z" fill="#5f8f3a"/>`).join('')}
      <ellipse cx="14" cy="12" rx="4" ry="1.5" fill="#fff" opacity=".4"/>
    </g>
    <!-- brownie stack -->
    <g transform="translate(124 22)">
      <ellipse cx="22" cy="34" rx="22" ry="4" fill="#e9e2d8"/>
      <rect x="4" y="18" width="36" height="14" rx="2" fill="url(#brw)"/><rect x="4" y="18" width="36" height="3" fill="#6e3a1c"/>
      <rect x="8" y="6" width="30" height="13" rx="2" fill="url(#brw)" transform="rotate(-4 23 12)"/><path d="M9 7 L37 5" stroke="#7a4220" stroke-width="2" transform="rotate(-4 23 12)"/>
      <circle cx="14" cy="26" r="1.6" fill="#1a0a04"/><circle cx="28" cy="24" r="1.6" fill="#1a0a04"/><circle cx="22" cy="12" r="1.4" fill="#1a0a04"/>
      <path d="M10 10 Q14 2 18 10" stroke="#f3e6cf" stroke-width="1.5" fill="none"/>
    </g>
    <!-- christmas tree cookie -->
    <g transform="translate(182 18)">
      <ellipse cx="22" cy="38" rx="20" ry="3.5" fill="#e9e2d8"/>
      <path d="M22 4 L36 34 L8 34 Z" fill="#4f9a4a" stroke="#2f6a2e" stroke-width="1.5"/>
      <path d="M13 26 Q22 22 31 26 M16 18 Q22 15 28 18" stroke="#fffdf7" stroke-width="2" fill="none"/>
      <circle cx="17" cy="29" r="2" fill="#e2513b"/><circle cx="27" cy="22" r="2" fill="#f2c14e"/><circle cx="22" cy="14" r="1.8" fill="#e2513b"/>
      <path d="M22 0 l1.5 3 l3 .3 l-2.3 2 l.8 3 l-3 -1.6 l-3 1.6 l.8 -3 l-2.3 -2 l3 -.3 Z" fill="#f2c14e"/>
      <rect x="19" y="34" width="6" height="4" fill="#8a5a36"/>
    </g>
    <!-- bottom shelf: biscotti, red velvet slice, chocolate biscotto -->
    <g transform="translate(14 72)">
      <ellipse cx="26" cy="22" rx="28" ry="3.5" fill="#e9e2d8"/>
      ${[0, 1, 2].map(i => `<g transform="translate(${i * 14} ${i % 2 ? 2 : 0}) rotate(-8)"><path d="M2 16 Q2 6 12 6 L18 6 Q26 6 26 16 Z" fill="#e0b07a" stroke="#b0804a"/><path d="M5 14 Q14 9 23 14" stroke="#f3dcb8" stroke-width="1" fill="none"/><circle cx="10" cy="11" r="1.4" fill="#7ea84a"/><circle cx="17" cy="12" r="1.4" fill="#7ea84a"/></g>`).join('')}
    </g>
    <g transform="translate(84 66)">
      <ellipse cx="22" cy="28" rx="22" ry="3.5" fill="#e9e2d8"/>
      <path d="M2 26 L40 26 L40 8 L2 18 Z" fill="url(#kadife)"/>
      <path d="M2 18 L40 8 L40 11 L2 21 Z M2 23 L40 17 L40 19 L2 25 Z" fill="url(#krema)"/>
      <path d="M2 18 L40 8" stroke="#fffefa" stroke-width="3"/>
      <circle cx="34" cy="7" r="3.5" fill="url(#cilek)"/>
      ${[[10, 15], [18, 13], [26, 11]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1" fill="#b8231a"/>`).join('')}
    </g>
    <g transform="translate(144 70)">
      <ellipse cx="26" cy="24" rx="28" ry="3.5" fill="#e9e2d8"/>
      ${[0, 1].map(i => `<g transform="translate(${i * 20} 0) rotate(${i ? 6 : -6})"><path d="M2 18 Q2 6 12 6 L18 6 Q28 6 28 18 Z" fill="#6b3a1c" stroke="#3a1d0c"/>${[[8, 11], [15, 13], [21, 10]].map(([x, y]) => `<rect x="${x}" y="${y}" width="3" height="3" fill="#2a1408"/>`).join('')}</g>`).join('')}
    </g>
    <!-- price tags -->
    ${[[18, 'MARITOZZO', '₺450'], [70, 'PISTACHIO', '₺450'], [128, 'BROWNIE', '₺420'], [184, 'TREE', '₺420']].map(([x, n, f]) => `<g transform="translate(${x} 47)"><rect width="40" height="9" rx="2" fill="#2a1a12"/><text x="20" y="6.8" text-anchor="middle" font-size="5.2" font-family="Nunito" font-weight="900" fill="#fff4e3">${n} ${f}</text></g>`).join('')}
    ${[[22, 'BISCOTTO', '₺465'], [88, 'RED VELVET', '₺465'], [150, 'CHOCOLATE', '₺465']].map(([x, n, f]) => `<g transform="translate(${x} 93)"><rect width="44" height="8" rx="2" fill="#2a1a12"/><text x="22" y="6" text-anchor="middle" font-size="5" font-family="Nunito" font-weight="900" fill="#fff4e3">${n} ${f}</text></g>`).join('')}
    <!-- glass glare -->
    <path d="M18 18 L70 18" stroke="#fff" stroke-width="3" opacity=".7" stroke-linecap="round"/>
    <path d="M200 30 L226 90" stroke="#fff" stroke-width="5" opacity=".25" stroke-linecap="round"/>
    <path d="M212 30 L232 76" stroke="#fff" stroke-width="2" opacity=".3" stroke-linecap="round"/>`;
};
