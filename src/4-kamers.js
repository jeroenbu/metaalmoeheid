/* ================= decor ================= */
const poster = (x, y, w, h, a, bg, inner) => rot(a, x + w / 2, y + h / 2, `<rect x="${x + 5}" y="${y + 6}" width="${w}" height="${h}" fill="${K}" opacity=".6"/>` + R(x, y, w, h, bg, 2.4) + inner + `<rect x="${x + w / 2 - 14}" y="${y - 6}" width="28" height="11" fill="#d8cfae" opacity=".8"/>`);
const regels = (x, y, w, n, c = K) => times(n, i => L(`M${x},${y + i * 7} h${(w * (.55 + rnd(x + i) * .45)).toFixed(0)}`, 2, c, .8));
function pand(x, w, h, base, c, o = {}) { /* gevel; dak: trap, punt, schoorsteen of geen */
  const t = base - h, lit = o.lit || '#ffcf6a'; let d;
  if (o.dak === 'trap') { d = `M${x},${base} L${x},${t + 44}`; const s = w / 10; for (let i = 0; i < 4; i++) d += ` L${x + s * i},${t + 33 - i * 11} L${x + s * (i + 1)},${t + 33 - i * 11}`; for (let i = 3; i >= 0; i--) d += ` L${x + w - s * (i + 1)},${t + 33 - i * 11} L${x + w - s * i},${t + 33 - i * 11}`; d += ` L${x + w},${base} Z`; }
  else if (o.dak === 'punt') d = `M${x},${base} L${x},${t + 46} L${x + w * .18},${t + 6} L${x + w * .82},${t + 6} L${x + w},${t + 46} L${x + w},${base} Z`;
  else d = `M${x},${base} L${x},${t} L${x + w},${t} L${x + w},${base} Z`;
  let s = P(d, c, 3); const cols = Math.max(2, Math.round(w / 44)), cw = w / cols;
  for (let r = 0; r < 6; r++) for (let k = 0; k < cols; k++) { const wx = x + cw * (k + .5) - 9, wy = t + 60 + r * 56; if (wy + 36 > base - (o.vrij || 14)) continue; const on = rnd(x + r * 7 + k * 3) > (o.uit ?? .62); s += R(wx, wy, 18, 32, on ? lit : '#0f0e14', 2.2) + L(`M${wx + 9},${wy} v32 M${wx},${wy + 14} h18`, 1.6) + (on ? glow(wx + 9, wy + 16, 30, lit, .5) : L(`M${wx + 3},${wy + 4} l4,0`, 1.6, '#8fa3c0', .6)); }
  return s + SH(d.startsWith('M') ? `M${x},${base} L${x},${t + (o.dak ? 46 : 0)} L${x + w * .16},${t + (o.dak ? 46 : 0)} L${x + w * .1},${base} Z` : '', .8);
}
function trap(x, c, licht) { /* trap omhoog naar rechts */
  let d = `M${x},408`; for (let i = 0; i < 9; i++) d += ` L${x + i * 18},${408 - (i + 1) * 36} L${x + (i + 1) * 18},${408 - (i + 1) * 36}`;
  return P(`M${x + 84},0 L960,0 L960,90 L${x + 70},60 Z`, licht, 3) + cone(`${x + 84},0 960,0 960,460 ${x - 120},460`, licht, .55) + P(d + ' L965,84 L965,408 Z', c, 3) + times(9, i => SH(`M${x + i * 18},${408 - (i + 1) * 36} l18,0 l0,7 l-18,0 Z`, .85)) + SH(`M${x + 70},408 L965,200 L965,408 Z`, .8) + HT(`M${x + 10},408 L965,120 L965,200 L${x + 70},408 Z`, 'hatch', .8)
    + L(`M${x - 6},330 L${x + 158},8 M${x - 6},330 L${x - 6},408 M${x + 74},172 L${x + 74},250`, 6) + L(`M${x - 6},330 L${x + 158},8`, 2, licht);
}
const vloer = (c, y = 400, o = .75) => P(`M-6,${y + 4} L966,${y - 4} L966,488 L-6,488 Z`, c) + TONE(0, y - 4, 960, 40, 'mDown', 'dots', .8) + `<rect y="${y}" width="960" height="${480 - y}" fill="url(#gVl)" opacity="${o}"/>`;
const deurOpen = (x, y, w, h, c, licht) => P(`M${x - 8},${y + h} L${x - 8},${y - 8} L${x + w + 8},${y - 8} L${x + w + 8},${y + h} Z`, c) + R(x, y, w, h, licht, 2.4);

/* ================= kamers ================= */
const KAMERS = {
  oefenhok: {
    jaar: 2026, naam: 'Amsterdam, 2026. Het oefenhok', vloer: [420, 466], hoofd: () => ({ bakbeest: [170, 178], duco: raw() ? [398, 150] : [575, 236] }),
    bg: () => {
      const r = raw(), w = r ? '#4a2228' : '#a9c9bb', d = r ? '#ff4a3a' : '#f7fff0';
      return `<rect width="960" height="480" fill="${w}"/><rect y="40" width="960" height="364" fill="url(#brick)" opacity="${r ? .75 : .4}"/>` + TONE(0, 30, 960, 230, 'mDown', 'dots', r ? .9 : .5) + TONE(0, 40, 330, 370, 'mLeft', 'hatch', r ? .9 : .6)
        + P('M-6,-6 L966,-6 L966,30 L-6,44 Z', r ? '#1a1418' : '#4d5f58') + R(-6, 34, 780, 10, r ? '#6a5a50' : '#dfe9e2', 2.4) + R(180, 28, 14, 22, '#8a8088', 2) + R(560, 28, 14, 22, '#8a8088', 2)
        + vloer(r ? '#3a3036' : '#b9ad98', 404)
        + L('M210,420 L262,410 L250,436 L300,448 M640,452 L700,436 L720,450', 2)
        /* muur met posters */
        + (r ? rot(-6, 280, 80, T(222, 92, 40, 'HERRIE!', '#ffd23a', 'Anton', 'start', `stroke="${K}" stroke-width="5" paint-order="stroke"`)) + heilige(470, 94, 'ozzy') + heilige(574, 100, 'dio') + heilige(672, 92, 'cliff')
          : poster(226, 66, 78, 104, -2, '#f2dfe4', T(265, 92, 14, 'ZACHTE HARP', '#9a6a80') + L('M246,150 Q240,106 266,104 Q290,112 284,130 L246,150 M254,140 V112 M262,136 V108 M270,136 V110', 2.4, '#9a6a80') + T(265, 164, 7, 'Glad Audio', '#9a6a80', 'Special Elite'))
          + poster(326, 62, 78, 104, 2, '#dff0ea', T(365, 90, 14, 'PANFLUIT 9', '#5a8a7c') + times(6, i => R(346 + i * 7, 100, 6, 44 - i * 5, '#8fbcae', 1.2)) + T(365, 160, 7, 'voor bij de lift', '#5a8a7c', 'Special Elite'))
          + `<rect x="430" y="62" width="70" height="106" fill="#c6dfd3" stroke="#7f9f92" stroke-width="1.6" stroke-dasharray="5 4"/>` + C(434, 66, 2, K, 0) + C(496, 66, 2, K, 0))
        /* peertje */
        + L('M560,40 L560,86', 3) + P('M552,86 L568,86 L566,98 L554,98 Z', '#26222a', 2) + C(560, 108, 11, d, 2.4) + glow(560, 108, 170, r ? '#ff3a2a' : '#fff2c0', .7) + cone('552,112 568,112 720,470 380,470', d, .42)
        /* plank met radio */
        + SH('M604,268 L770,268 L770,290 L620,284 Z', .6) + R(596, 256, 176, 12, '#6a4428') + P('M612,268 L612,292 L632,268 Z M744,268 L744,292 L764,268 Z', '#3a2618', 2)
        + R(618, 190, 122, 66, '#8a5228', 3, 9) + SH('M618,198 Q618,190 628,190 L644,190 L634,256 L618,256 Z', .85) + R(630, 200, 56, 46, 'url(#grille)', 2.2, 5) + P('M694,202 L732,202 L732,222 L694,222 Z', '#f0dc9a', 2) + L('M716,204 L716,221', 2, '#d3202b') + C(702, 238, 6, '#e6d8b0', 2) + C(724, 238, 6, '#e6d8b0', 2)
        + (f().radioOpen ? rot(16, 752, 226, R(744, 196, 9, 60, '#5a361c', 2.2)) + T(679, 187, 8, '', K) : '')
        + (r ? poster(806, 210, 0, 0, 0, '#fff', '') : '')
        + trap(800, r ? '#5a4e56' : '#a8b4ac', r ? '#ffb48a' : '#eaf6ff')
        /* drumstel en Duco */
        + (r ? at(398, 316, ducoDrum(), 1.02) + drumstel(398) + P('M618,430 L640,300 L700,296 L690,428 Z', '#4a3a2c') + C(660, 352, 40, '#c39a45', 3) + C(660, 352, 14, '#a57f34', 2) + L('M640,330 L676,378 M664,322 L652,340', 3)
          : shadow(396, 416, 120) + P('M286,416 L296,330 L282,262 Q330,268 340,284 Q390,262 440,284 Q470,262 512,256 L496,330 L508,416 Q470,404 440,418 Q396,406 356,418 Q320,406 286,416 Z', '#ddd5c4') + SH('M286,416 L296,330 L282,262 Q300,264 316,270 L322,340 L312,408 Z M352,290 Q346,350 356,418 L370,414 Q360,350 366,284 Z M440,284 Q452,350 440,418 L454,412 Q466,350 456,280 Z', .85) + HT('M322,340 L316,270 L340,284 L352,290 L356,416 L312,408 Z', 'hatch', .6)
            + rot(-3, 408, 336, R(376, 316, 66, 38, '#fff', 2.2) + T(409, 334, 12, 'NIET STOREN') + T(409, 347, 9, '(ommm)', '#7a7480', 'Special Elite'))
            + L('M650,428 L654,300 M728,428 L724,300 M650,300 L728,300', 7) + L('M650,428 L654,300 M728,428 L724,300 M650,300 L728,300', 3, '#8a5a34') + L('M676,302 L680,326 M702,302 L698,326', 2) + C(689, 362, 40, '#d6a13c', 3) + C(689, 362, 27, '#b98630', 2) + SH('M689,322 A40,40 0 0 0 660,390 A48,48 0 0 1 689,322 Z', .85) + at(575, 440, ducoZen()))
        + (f().stemsleutel ? '' : P('M492,446 L512,440 L514,446 L506,449 L510,460 L503,462 L499,451 L494,453 Z', '#e4e2ea', 2.2))
        + bakbeest(40, 420, f().ampOn) + L('M192,410 Q250,436 300,426 Q346,418 360,446 Q390,474 460,462', 5) + (f().kabelIn ? L('M190,400 Q420,480 640,456 Q760,440 800,408 L950,110', 9) + L('M190,400 Q420,480 640,456 Q760,440 800,408 L950,110', 4, '#d3202b') : '');
    },
    fg: () => (raw() ? glow(560, 108, 260, '#ff2a1a', .28) : '') + motes(16, '#fff') + comic(),
    plek: () => [
      { id: 'posters', n: raw() ? 'de heiligenmuur' : 'posters', r: raw() ? [410, 44, 320, 124] : [220, 56, 190, 118], op: [360, 440], k: 1 },
      !raw() && { id: 'plekmuur', n: 'lege plek op de muur', r: [426, 56, 78, 118], op: [440, 440], k: 1 },
      { id: 'radio', n: 'oude buizenradio', r: [596, 182, 178, 88], op: [640, 446], k: 1 },
      { id: 'trap', n: 'trap naar het plein', r: [800, 0, 160, 410], op: [806, 436], uit: 'plein', in: [150, 446] },
      { id: 'drumstel', n: raw() ? 'drumstel' : 'afgedekt drumstel', r: [282, 254, 230, 164], op: [520, 446], k: -1 },
      { id: 'duco', n: 'Duco', r: raw() ? [344, 110, 110, 190] : [516, 236, 118, 206], op: raw() ? [520, 446] : [460, 446], k: raw() ? -1 : 1 },
      { id: 'gong', n: raw() ? 'ingedeukte gong' : 'gong', r: raw() ? [616, 300, 88, 128] : [644, 296, 90, 132], op: [624, 450], k: 1 },
      !f().stemsleutel && { id: 'stemsleutel', n: 'stemsleutel', r: [484, 432, 38, 34], op: [456, 450], k: 1 },
      { id: 'bakbeest', n: 'Bakbeest', r: [38, 190, 158, 230], op: [238, 440], k: -1 }]
  },
  plein: {
    jaar: 2026, naam: 'Amsterdam, 2026. Het plein', vloer: [424, 468], hoofd: () => ({ kees: [478, 158], augustina: [640, 70] }),
    bg: () => `<rect width="960" height="480" fill="${lin(['#141c2e', '#3a5570', '#8fa9a8'])}"/>` + TONE(0, 0, 960, 330, 'mDown', 'dots', .8)
      + times(9, i => pand(i * 112 - 30, 104, 230 + rnd(i + 3) * 90, 410, ['#1c2432', '#232c3a', '#1a2130'][i % 3], { dak: i % 2 ? 'trap' : 'punt', lit: '#bfe9dc', uit: .7 }))
      + vloer('#39465a', 408) + times(16, i => L(`M${i * 64 + rnd(i) * 30},${426 + rnd(i + 4) * 40} h${20 + rnd(i + 2) * 46}`, 2.4, i % 3 ? '#8fd8d0' : '#f4fff8', .4))
      /* kelder */
      + P('M-6,410 L-6,150 L164,150 L164,410 Z', '#2c2630') + `<rect x="0" y="152" width="162" height="256" fill="url(#brick)" opacity=".6"/>` + SH('M-6,150 L30,150 L18,410 L-6,410 Z', .85)
      + P('M46,412 L46,222 L130,222 L130,412 Z', '#0d0b10') + glow(88, 400, 90, '#ff6a3a', .75) + times(5, i => L(`M${50 + i * 3},${330 + i * 18} L${128 - i * 3},${330 + i * 18}`, 3, '#7a4a3a')) + P('M40,222 L136,222 L130,204 L46,204 Z', '#d3202b', 2.6) + T(88, 219, 13, 'KRAAKPAND', '#fff') + L('M34,412 L34,340 L142,340 L142,412', 5)
      + (raw() ? poster(8, 250, 32, 46, -4, '#ffd23a', T(24, 272, 9, 'ROESTIGE') + T(24, 284, 9, 'SPIJKERS')) : '')
      /* Glad Store */
      + R(186, 170, 220, 242, '#eef4f2', 3.4) + R(186, 170, 220, 40, '#fbfffd', 3) + T(296, 199, 25, 'glad store', '#5a7a74', 'Oswald') + R(200, 222, 134, 154, lin(['#f4fffb', '#bfe0d6']), 3) + deurOpen(350, 226, 44, 186, '#eef4f2', '#d6ece6')
      + times(3, i => R(214 + i * 40, 322, 26, 54, '#fff', 2) + E(227 + i * 40, 312, 9, 7, '#cfdedb', 2) + C(222 + i * 40, 304, 4, '#fff', 1.6) + C(232 + i * 40, 304, 4, '#fff', 1.6)) + T(267, 252, 13, 'MUZIEK ZONDER', '#5a7a74', 'Oswald') + T(267, 268, 13, 'RANDJES', '#5a7a74', 'Oswald') + cone('200,376 334,376 380,480 160,480', '#dffff4', .5) + HT('M186,210 L200,210 L200,412 L186,412 Z', 'hatch', .8)
      /* billboard */
      + L('M740,216 L740,412 M900,216 L900,412', 9) + R(704, 44, 238, 174, '#f3f1ea', 4) + `<clipPath id="bb"><rect x="706" y="46" width="234" height="170"/></clipPath><g clip-path="url(#bb)">` + P('M706,220 Q712,168 744,162 L784,162 Q822,170 828,220 Z', '#fff', 3) + SH('M706,220 Q712,168 744,162 L756,162 Q736,184 740,220 Z', .85)
      + `<g transform="translate(766,122) scale(1.9)">${face(0, 0, '#ead9c8', { s: 1, nose: 8, brow: 'up', mouth: 'smile', hair: P('M-12,22 L-20,18 Q-26,-40 6,-42 Q30,-40 27,-12 Q22,-30 8,-28 Q-5,-24 -6,-4 Z', '#e8e6e0', 2) })}</g></g>` + T(884, 92, 30, 'GLAD', '#1b1a20', 'Oswald') + T(884, 112, 11, 'AUGUSTINA GLAD, CEO', '#7a7480', 'Oswald') + T(884, 146, 14, 'Rust.', '#1b1a20', 'Special Elite') + T(884, 164, 14, 'Reinheid.', '#1b1a20', 'Special Elite') + T(884, 182, 14, 'Panfluit.', '#1b1a20', 'Special Elite')
      + (raw() ? rot(-8, 770, 190, T(772, 204, 34, 'HERRIE!', '#d3202b', 'Anton', 'middle', `stroke="${K}" stroke-width="3" paint-order="stroke"`)) + at(560, 0, P('M296,232 L364,226 L366,340 L300,344 Z', '#17151a', 3) + ngng(331, 238, 94)) : '')
      /* zuil */
      + shadow(640, 418, 58) + P('M606,418 L612,62 Q640,44 668,62 L674,418 Z', lin(['#fdfffe', '#dfeae7', '#8fa5a2'], 1, 0), 3.4) + SH('M606,418 L612,62 L622,56 L622,418 Z', .8) + times(4, i => R(624, 96 + i * 44, 38, 32, 'url(#dots)', 2.2, 4)) + E(640, 62, 44, 10, '#6affe8', 3) + glow(640, 60, 110, '#4affe0', .9) + T(640, 296, 15, 'harmonia', '#5a7a74', 'Oswald')
      + (f().paneelOpen ? R(618, 322, 46, 60, '#0d0b10', 2.6) + L('M626,330 Q640,350 630,376 M640,328 Q632,352 648,374 M654,330 Q646,352 656,378', 3, '#ffd23a') + L('M634,328 Q650,350 638,378', 3, '#d3202b') + rot(12, 672, 326, R(664, 322, 40, 58, '#dfeae7', 2.6)) : R(618, 322, 46, 60, '#e8f1ee', 2.6) + [[624, 328], [652, 328], [624, 370], [652, 370]].map(([x, y]) => R(x, y, 6, 6, '#2a262c', 1)).join('') + SH('M644,338 l-10,18 h7 l-4,14 l12,-20 h-7 z'))
      + (f().kabelIn ? L('M96,404 Q180,470 380,456 Q560,452 640,356', 9) + L('M96,404 Q180,470 380,456 Q560,452 640,356', 4, '#d3202b') : '')
      + at(478, 436, kees(niveau())) + P('M506,452 L566,446 L572,460 L510,466 Z', '#2a1a14', 2.6) + times(3, i => C(526 + i * 12, 455, 3, '#e8c05a', 1.2)),
    fg: () => rain(46) + comic(),
    plek: () => [
      { id: 'kelder', n: 'trap naar het oefenhok', r: [34, 200, 108, 212], op: [110, 440], uit: 'oefenhok', in: [790, 440] },
      { id: 'etalage', n: 'Glad Store', r: [186, 168, 222, 244], op: [300, 446], k: 1 },
      { id: 'billboard', n: 'reclamebord', r: [702, 42, 242, 178], op: [800, 450], k: 1 },
      raw() && { id: 'banier', n: 'banier', r: [852, 224, 78, 124], op: [860, 446], k: 1 },
      { id: 'zuil', n: 'Harmonia-zuil', r: [598, 44, 84, 376], op: [578, 452], k: 1 },
      { id: 'paneel', n: f().paneelOpen ? 'open paneel' : 'paneel in de zuil', r: [612, 316, 58, 72], op: [580, 452], k: 1 },
      { id: 'kees', n: 'Kees de straatmuzikant', r: [440, 160, 82, 280], op: [410, 452], k: 1 }]
  },
  hofkapel: {
    jaar: 1789, naam: 'Wenen, 1789. De hofkapel', vloer: [426, 468], hoofd: () => ({ bakbeest: [120, 178, 208], glad: stemt() ? [600, 150] : [250, 128], ludovica: [846, 172] }),
    bg: () => `<rect width="960" height="480" fill="#5a1a26"/>` + times(13, i => L(`M${i * 78},30 V404`, 2, '#2c0a12')) + TONE(0, 20, 960, 300, 'mDown', 'dots', .95) + TONE(0, 20, 300, 390, 'mLeft', 'hatch', .9)
      + [354, 740].map(c => P(`M${c - 48},306 L${c - 48},112 Q${c},34 ${c + 48},112 L${c + 48},306 Z`, '#d6a13c', 3.4) + P(`M${c - 39},300 L${c - 39},116 Q${c},50 ${c + 39},116 L${c + 39},300 Z`, lin(['#22406a', '#7fa8d6']), 2.6) + (c === 354 ? C(c + 12, 122, 17, '#f4f7ff', 2) : '') + L(`M${c},66 V300 M${c - 39},150 H${c + 39} M${c - 39},224 H${c + 39}`, 4) + SH(`M${c - 74},22 Q${c - 40},120 ${c - 70},330 L${c - 96},330 L${c - 92},22 Z M${c + 74},22 Q${c + 40},120 ${c + 70},330 L${c + 96},330 L${c + 92},22 Z`, .9) + L(`M${c - 74},22 Q${c - 40},120 ${c - 70},330 M${c + 74},22 Q${c + 40},120 ${c + 70},330`, 3, '#a82a3c')).join('')
      + R(-6, -6, 972, 28, '#2c0a12') + R(-6, 20, 972, 8, '#d6a13c', 2.4) + R(-6, 384, 972, 24, '#2c0a12') + L('M0,388 H960', 2.4, '#d6a13c')
      + vloer('#d8c8a6', 410, .5) + `<rect y="412" width="960" height="70" fill="url(#checker)"/>` + cone('315,300 393,300 520,480 330,480', '#bcd6ff', .75)
      /* kroonluchter */
      + L('M548,0 V44', 4) + L('M492,66 Q548,104 604,66 M514,58 Q548,84 582,58 M548,40 V92', 9) + L('M492,66 Q548,104 604,66 M514,58 Q548,84 582,58 M548,40 V92', 4, '#d6a13c') + [492, 520, 548, 576, 604].map(x => R(x - 4, 40 + Math.abs(x - 548) * .22 - 4, 8, 24, '#f6eed8', 2) + P(`M${x},${20 + Math.abs(x - 548) * .22} q7,10 0,16 q-7,-6 0,-16 Z`, '#ffd23a', 1.6)).join('') + glow(548, 40, 190, '#ffb03a', .75)
      /* decreet */
      + rot(-2, 214, 86, R(166, 44, 92, 88, '#ece0bf', 2.8) + T(212, 66, 15, 'DECREET') + regels(178, 76, 70, 5) + C(240, 118, 9, '#c2272d', 2))
      + bakbeest(20, 424) + P('M-6,-6 L128,-6 Q112,70 124,150 Q84,176 58,246 Q34,300 22,430 L-6,430 Z', '#8a1626', 3.4) + SH('M-6,-6 L40,-6 Q24,150 10,430 L-6,430 Z M70,-6 Q74,90 56,190 L40,240 Q62,110 54,-6 Z M104,-6 Q98,80 104,156 L92,164 Q88,70 90,-6 Z', .88) + L('M124,150 Q84,176 58,246', 4, '#d6a13c')
      /* podium en Glad */
      + E(256, 432, 66, 13, '#2c0a12', 3) + P('M190,424 L190,432 Q256,452 322,432 L322,424 Z', '#6a4428') + E(256, 424, 66, 12, '#9a6a3c', 3)
      + (stemt() ? '' : at(250, 422, glad(f().storm ? 'woede' : 'dirigeer')))
      + L('M330,428 L330,322 M308,434 L330,414 L352,434', 7) + L('M330,428 L330,322', 3, '#d6a13c') + (f().sonate ? P('M304,318 L370,318 L374,340 L308,340 Z', '#4a2a16', 2.6) : '') + R(304, 298, 54, 28, '#7a4a26') + SH('M304,298 L318,298 L314,326 L304,326 Z', .85) + C(332, 312, 3, '#d6a13c', 1.4) + P('M296,298 L356,276 L366,282 L362,300 Z', '#9a6a3c') + P('M306,290 L350,272 L354,284 L312,300 Z', '#f6f0de', 1.8)
      + musicus(420, 430, false) + musicus(496, 434, true)
      /* klavecimbel */
      + shadow(640, 430, 110) + P('M574,336 L720,214 L758,328 Z', '#e8cf8a', 3.4) + SH('M574,336 L720,214 L726,232 L604,336 Z', .8) + L('M640,316 Q664,286 690,300 Q710,276 740,316', 2, '#5a7a4a') + L('M742,330 L722,240', 5) + P('M548,332 L748,326 Q776,328 768,356 L548,362 Z', '#19171c', 3.4) + L('M556,340 L760,334', 2.6, '#d6a13c') + R(548, 346, 74, 11, '#f6f0de', 2) + times(11, i => `<rect x="${553 + i * 6.4}" y="346" width="3" height="7" fill="${K}"/>`) + [566, 656, 746].map(x => L(`M${x},362 Q${x - 9},392 ${x + 2},428`, 9) + L(`M${x},362 Q${x - 9},392 ${x + 2},428`, 4, '#d6a13c')).join('')
      + (stemt() ? at(606, 434, glad('stem'), .98) : '')
      /* pruik */
      + (f().pruik ? E(796, 306, 11, 15, '#c9a98a') : E(796, 300, 11, 18, '#c9a98a') + `<g transform="translate(792,306) scale(.95)">${pruikHaar('#f4f0e6')}</g>`) + L('M796,322 V430 M778,432 L796,420 L814,432', 6) + L('M796,322 V430', 2.4, '#d6a13c')
      + deurOpen(898, 136, 52, 278, '#d6a13c', '#0d0b10') + P('M924,136 L950,136 L950,414 L924,404 Z', '#4a2a16') + R(930, 160, 14, 90, '#6a4022', 2) + glow(912, 400, 60, '#6a9aff', .5)
      + at(852, 428, ludovica(), 1, true) + shadow(850, 438, 50) + P('M808,342 L878,326 L884,340 L812,358 Z', '#9a6a3c') + P('M818,340 L858,331 L861,340 L822,350 Z', '#f6f0de', 1.8) + P('M814,356 L882,341 L882,436 L872,436 L872,380 L826,386 L826,438 L814,438 Z', '#5a361c') + R(870, 304, 9, 26, '#f6eed8', 2) + P('M874,284 q7,11 0,18 q-7,-7 0,-18 Z', '#ffd23a', 1.6) + glow(874, 294, 90, '#ffb03a', .8),
    fg: () => `<g class="flick">${glow(548, 40, 130, '#ffb03a', .4)}${glow(874, 294, 60, '#ffb03a', .5)}</g>` + motes(20, '#cfe0ff') + comic(),
    plek: () => [
      { id: 'raam', n: 'raam', r: [310, 60, 90, 210], op: [360, 446], k: 1 },
      { id: 'decreet', n: 'decreet', r: [164, 42, 96, 92], op: [330, 452], k: -1 },
      { id: 'musici', n: 'strijkers', r: [384, 280, 150, 156], op: [452, 462], k: 1 },
      { id: 'klavecimbel', n: 'klavecimbel', r: [546, 212, 226, 220], op: [548, 456], k: 1 },
      { id: 'glad', n: 'Kapelmeester Glad', r: stemt() ? [574, 158, 72, 276] : [214, 158, 76, 266], op: stemt() ? [530, 456] : [372, 454], k: stemt() ? 1 : -1 },
      { id: 'lessenaar', n: 'lessenaar met lade', r: [296, 270, 78, 160], op: [386, 454], k: -1 },
      { id: 'pruik', n: f().pruik ? 'lege pruikenbol' : 'reservepruik', r: [770, 256, 46, 174], op: [744, 456], k: 1 },
      { id: 'deur', n: 'deur naar de straat', r: [890, 128, 68, 286], op: [900, 444], uit: 'wenen', in: [150, 448] },
      { id: 'ludovica', n: 'Ludovica Storm', r: [814, 172, 74, 266], op: [772, 456], k: 1 },
      { id: 'bakbeest', n: 'Bakbeest', r: [30, 190, 148, 234], op: [206, 452], k: -1 }]
  },
  wenen: {
    jaar: 1789, naam: 'Wenen, 1789. De drukkerssteeg', vloer: [426, 468], hoofd: () => ({ noten: [694, 150], mozart: [300, 150] }),
    bg: () => `<rect width="960" height="480" fill="${lin(['#0b1020', '#1e3358', '#6a86ac'])}"/>` + TONE(0, 0, 960, 300, 'mDown', 'dots', .9) + C(470, 96, 52, '#f2f0dc', 3) + HT('M470,44 A52,52 0 0 0 470,148 A70,70 0 0 1 470,44 Z', 'dots', .7) + glow(470, 96, 170, '#cfe0ff', .6)
      + SH('M430,410 L430,190 L446,190 L452,120 L458,190 L474,190 L474,410 Z M380,410 L380,250 L540,250 L540,410 Z')
      + pand(130, 132, 330, 420, '#2c3a56', { dak: 'punt', lit: '#ffb03a', uit: .7 }) + pand(262, 118, 270, 420, '#38486a', { dak: 'trap', lit: '#ffb03a', uit: .6 })
      + pand(530, 262, 400, 420, '#4a3440', { lit: '#ffb03a', uit: .6, vrij: 210 }) + pand(792, 180, 350, 420, '#2c3a56', { dak: 'punt', lit: '#ffb03a', uit: .7, vrij: 180 })
      + P('M-6,420 L-6,60 L132,96 L132,420 Z', '#6a5a4c', 3.4) + L('M-6,130 L132,150 M-6,200 L132,214', 3) + SH('M-6,60 L36,71 L24,420 L-6,420 Z', .85) + HT('M36,71 L70,80 L58,420 L24,420 Z', 'hatch', .8) + P('M36,420 L36,234 Q82,180 126,234 L126,420 Z', '#d6a13c', 3.4) + P('M46,420 L46,238 Q82,196 116,238 L116,420 Z', '#2a1016', 3) + L('M81,214 V420', 3, '#d6a13c') + mbcM(68, 176, 26, '#2a1c0c')
      + vloer('#4a5068', 412) + `<rect y="414" width="960" height="70" fill="url(#cobble)" opacity=".8"/>`
      /* drukkerij */
      + R(536, 184, 234, 34, '#19171c', 3.4) + T(546, 209, 19, 'DRUKKERIJ', '#e8c05a', 'Anton', 'start') + R(544, 230, 104, 148, lin(['#ffcf6a', '#d6782a']), 3.4) + SH('M560,378 L560,300 L556,300 L556,284 L580,284 L580,252 L574,252 L574,244 L616,244 L616,252 L610,252 L610,284 L636,284 L636,300 L632,300 L632,378 L620,378 L620,322 L572,322 L572,378 Z') + SH('M590,252 h10 v40 h10 v8 h-30 v-8 h10 z') + L('M596,230 V378', 3) + deurOpen(664, 226, 62, 190, '#2a1c16', '#ffb84a') + cone('544,378 726,416 780,480 500,480', '#ffb03a', .7) + glow(630, 300, 170, '#ffa03a', .55)
      + at(694, 430, notenkraker(), 1, true)
      + (f().storm ? [[786, 214, -5], [842, 208, 3], [896, 218, -3], [812, 290, 4], [872, 296, -4]].map(([x, y, a]) => poster(x, y, 48, 66, a, '#efe4c6', T(x + 24, y + 18, 13, 'STORM') + SH(`M${x + 28},${y + 23} l-12,16 h8 l-6,16 l16,-20 h-8 l6,-12 z`) + T(x + 24, y + 63, 6, 'Sonate', K, 'Special Elite'))).join('') : R(806, 236, 116, 100, '#1c2438', 2.6) + T(864, 262, 13, 'VERBODEN', '#cfe0ff') + T(864, 280, 9, 'te plakken, te fluiten', '#cfe0ff', 'Special Elite') + T(864, 293, 9, 'en te swingen', '#cfe0ff', 'Special Elite') + T(864, 318, 9, 'w.g. A. Glad', '#cfe0ff', 'Special Elite'))
      /* lantaarn */
      + L('M424,430 V170', 9) + L('M424,430 V170', 3, '#4a4a58') + P('M406,170 L412,124 L436,124 L442,170 Z', '#ffd87a', 3) + P('M408,124 L424,106 L440,124 Z', K, 2) + glow(424, 146, 150, '#ffb84a', .95) + cone('410,170 438,170 540,480 310,480', '#ffb84a', .4)
      + shadow(222, 436, 46) + E(222, 432, 32, 9, '#4a2e1a') + P('M190,360 Q182,396 190,432 L254,432 Q262,396 254,360 Z', '#7a4a26') + SH('M190,360 Q182,396 190,432 L206,432 Q198,396 206,360 Z', .85) + L('M187,382 H257 M187,412 H257', 4) + E(222, 360, 32, 9, '#9a6a3c') + P('M208,356 L212,328 L226,328 L224,356 Z', '#2f5a3a', 2) + L('M219,328 V316', 5) + P('M234,356 L236,342 L250,342 L250,356 Z', '#d3485a', 2)
      + at(300, 438, mozart(), 1, false),
    fg: () => `<g class="flick">${glow(424, 146, 90, '#ffb84a', .5)}</g>` + fog(424, '#a9c0e8', .2) + comic(),
    plek: () => [
      { id: 'paleisdeur', n: 'deur naar de hofkapel', r: [34, 196, 94, 224], op: [120, 442], uit: 'hofkapel', in: [880, 448] },
      { id: 'embleem', n: 'gevelsteen', r: [58, 168, 46, 36], op: [130, 446], k: -1 },
      { id: 'fles', n: 'wijnvat', r: [184, 314, 76, 122], op: [170, 456], k: 1 },
      { id: 'mozart', n: 'Wolfgang Amadeus Mozart', r: [264, 170, 90, 268], op: [390, 456], k: -1 },
      { id: 'lantaarn', n: 'lantaarn', r: [402, 104, 44, 326], op: [450, 454], k: -1 },
      { id: 'drukkerij', n: 'drukpers', r: [538, 184, 112, 196], op: [570, 452], k: 1 },
      { id: 'noten', n: 'Meester Notenkraker', r: [650, 172, 88, 260], op: [616, 456], k: 1 },
      { id: 'affiches', n: f().storm ? 'affiches' : 'verbodsbord', r: [784, 206, 164, 158], op: [820, 448], k: 1 }]
  },
