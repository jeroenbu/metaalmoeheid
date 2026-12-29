/* ================= tekenhulpjes: inkt, vlakken zwart, raster ================= */
const $ = id => document.getElementById(id);
const K = '#0b0a0c';
const DEFS = new Map(); let defsDirty = false;
function def(key, make) {
  if (!DEFS.has(key)) { const id = 'd' + DEFS.size; DEFS.set(key, { id, svg: make(id) }); defsDirty = true; }
  return `url(#${DEFS.get(key).id})`;
}
function flushDefs() { if (defsDirty) { $('defs').innerHTML = [...DEFS.values()].map(d => d.svg).join(''); defsDirty = false; } }
const lin = (stops, x2 = 0, y2 = 1) => def('l' + stops.join() + x2 + y2, id =>
  `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${stops.map((c, i) => `<stop offset="${i / (stops.length - 1)}" stop-color="${c}"/>`).join('')}</linearGradient>`);
const fade = (c, o) => def('f' + c + o, id =>
  `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c}" stop-opacity="${o}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></linearGradient>`);
const halo = (c, o) => def('h' + c + o, id =>
  `<radialGradient id="${id}"><stop offset="0" stop-color="${c}" stop-opacity="${o}"/><stop offset=".5" stop-color="${c}" stop-opacity="${o * .35}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`);

const P = (d, fill, sw = 3) => `<path d="${d}" fill="${fill}" stroke="${K}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round"/>`;
const R = (x, y, w, h, fill, sw = 3, rx = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${K}" stroke-width="${sw}"/>`;
const C = (x, y, r, fill, sw = 3) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${K}" stroke-width="${sw}"/>`;
const E = (x, y, rx, ry, fill, sw = 3) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${K}" stroke-width="${sw}"/>`;
const L = (d, sw = 1.8, c = K, o = 1) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" opacity="${o}"/>`;
const SH = (d, o = 1) => `<path d="${d}" fill="${K}" opacity="${o}"/>`;
const HT = (d, pat = 'hatch', o = .85) => `<path d="${d}" fill="url(#${pat})" opacity="${o}"/>`;
const TONE = (x, y, w, h, m = 'mDown', pat = 'dots', o = .6) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#${pat})" mask="url(#${m})" opacity="${o}"/>`;
/* een langere vertaling krimpt, zodat ze op hetzelfde bordje past */
const krimp = (s, t, v) => v === t ? s : +(s * Math.max(.55, Math.min(1, (t.length + .6) / v.length))).toFixed(1);
const T = (x, y, s, nl, fill = K, font = 'Anton', anchor = 'middle', ex = '', t = tr(nl)) => `<text x="${x}" y="${y}" font-family="${font}" font-size="${krimp(s, nl, t)}" fill="${fill}" text-anchor="${anchor}" ${ex}>${t}</text>`;
const at = (x, y, inner, s = 1, flip = false) => `<g transform="translate(${x},${y}) scale(${flip ? -s : s},${s})">${inner}</g>`;
const rot = (a, x, y, inner) => `<g transform="rotate(${a} ${x} ${y})">${inner}</g>`;
const shadow = (x, y, rx, o = .75) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${rx * .17}" fill="${K}" opacity="${o}"/>`;
const glow = (x, y, r, c, o = .8) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${halo(c, o)}" style="mix-blend-mode:screen"/>`;
const cone = (pts, c, o = .5) => `<polygon points="${pts}" fill="${fade(c, o)}" style="mix-blend-mode:screen"/>`;
const rnd = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const times = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');
const comic = () => `<rect width="960" height="480" fill="url(#vig)"/><rect width="960" height="480" fill="url(#dots)" mask="url(#mEdge)" opacity=".55"/>`;
const motes = (n, c, y0 = 60, y1 = 420) => times(n, i => `<circle class="mote" cx="${(rnd(i) * 960).toFixed(0)}" cy="${(y0 + rnd(i + 50) * (y1 - y0)).toFixed(0)}" r="${(1 + rnd(i + 9) * 1.5).toFixed(1)}" fill="${c}" style="animation-delay:-${(rnd(i + 3) * 11).toFixed(1)}s"/>`);
const rain = n => times(n, i => { const x = rnd(i + 7) * 1040 - 20; return `<path class="rain" d="M${x.toFixed(0)},-30 l-5,30" stroke="#cfe0ee" stroke-width="1.6" opacity="${(.25 + rnd(i) * .4).toFixed(2)}" style="animation-delay:-${(rnd(i + 1) * .7).toFixed(2)}s;animation-duration:${(.5 + rnd(i + 5) * .35).toFixed(2)}s"/>`; });
const fog = (y, c, o) => times(4, i => `<ellipse class="fog" cx="${i * 300}" cy="${y + (i % 2) * 22}" rx="230" ry="30" fill="${c}" opacity="${o}" filter="url(#b20)" style="animation-delay:-${i * 7}s"/>`);

/* ================= logo's ================= */
const NG_W = '@@NGNG_WIT@@', NG_K = '@@NGNG_KLEUR@@';
const ngng = (x, y, h, kleur = false) => { const w = kleur ? h * 250 / 380 : h * 165 / 250; return `<g class="schoon"><image href="${kleur ? NG_K : NG_W}" x="${x - w / 2}" y="${y}" width="${w}" height="${h}"/></g>`; };
const mbcM = (x, y, w, c) => `<g class="schoon" transform="translate(${x},${y}) scale(${w / 195}) translate(-121,-133)"><path fill-rule="evenodd" fill="${c}" d="M121,133 Q180,148 218,193 Q256,148 316,133 L316,315 L279,315 L279,187 Q250,205 234,228 Q262,268 268,315 L168,315 Q174,268 202,228 Q186,205 157,187 L157,315 L121,315 Z M213,251 L234,251 L226,268 L234,268 L208,305 L215,278 L203,278 Z"/></g>`;
const mbc = (x, y, w, c) => '<g class="schoon">' + mbcM(x, y, w * .2, c) + `<text x="${x + w * .275}" y="${y + w * .143}" font-family="Archivo" font-weight="900" font-size="${w * .098}" fill="${c}" textLength="${w * .725}" lengthAdjust="spacingAndGlyphs" style="font-stretch:125%">METAL BC</text></g>`;

/* ================= figuren ================= */
/* gezicht in driekwart naar rechts, licht van voren, achterkant in het zwart */
function face(x, y, sk, o = {}) {
  const nose = o.nose || 0;
  let s = P(`M-12,9 L-14,-12 Q-14,-31 4,-32 Q20,-32 21,-17 L22,-10 L${28 + nose},2 L23,4.5 L23.5,8 L21,10 L22,14 Q20,21 12,21 L3,17 Z`, sk, 2.6);
  s += SH('M-12,9 L-14,-12 Q-14,-31 4,-32 Q-3,-20 -3,-7 L3,3 L1,12 L5,18 L3,17 Z', .92);
  s += HT('M4,-32 Q-3,-20 -3,-7 L3,3 L8,-2 L4,-14 L10,-32 Z', 'hatch', .5);
  if (o.eyes !== 'none') {
    s += SH('M7,-13 L21,-15 L20.5,-8.5 L9,-6.5 Z', .95);
    s += o.eyes === 'closed' ? L('M10,-9 L19,-10', 1.4, sk) : `<path d="M10.5,-9.5 L19,-11 L17.5,-7.8 Z" fill="#fff"/><circle cx="16" cy="-9.4" r="1.3" fill="${o.iris || K}"/>`;
  }
  s += { angry: L('M6,-18 L21,-14', 3.4), up: L('M7,-17 L14,-21 L21,-18', 2.6), flat: L('M7,-16 L21,-17', 3), none: '' }[o.brow || 'flat'];
  s += SH('M6,3 L15,5 L9,12 Z', .8) + L(`M22,4 L${25 + nose * .5},4`, 1.6);
  s += { flat: L('M14,11.5 L22,10.5', 2.2), smile: L('M12,9 Q17,14 23,9.5', 2.2), sour: L('M13,13 Q17,9.5 22,11.5', 2.4), open: SH('M13,9.5 L23,8.5 L20.5,16 L14,15 Z'), grin: `<path d="M11,8 L23,8 Q19,15 13,13 Z" fill="#fff" stroke="${K}" stroke-width="1.8"/>`, none: '' }[o.mouth || 'flat'];
  return `<g transform="translate(${x},${y}) scale(${o.s || .92})">${o.back || ''}${s}${o.x || ''}${o.hair || ''}</g>`;
}
/* arm met elleboog */
const arm = (x1, y1, x2, y2, x3, y3, w, c, sk, sleeve = true) => {
  const d = `M${x1},${y1} L${x2},${y2} L${x3},${y3}`;
  return `<path d="${d}" fill="none" stroke="${K}" stroke-width="${w + 5.5}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`
    + `<path d="M${x1 - w * .28},${y1 + 2} L${x2 - w * .28},${y2 + w * .2}" stroke="${K}" stroke-width="${w * .5}" stroke-linecap="round" opacity=".85"/>` + (sk ? C(x3, y3, w * .56, sk, 2.2) : '');
};
/* staande figuur; oorsprong bij de voeten, kijkt naar rechts */
function man(o) {
  const w = o.w || 25, be = o.belly || 0, t = o.top || '#444', lg = o.leg || '#222', sk = o.sk, sh = -204, hip = -116;
  const boot = x => P(`M${x - 11},0 L${x - 10},-${o.boot || 14} L${x + 8},-${o.boot || 14} L${x + 10},-9 Q${x + 23},-7 ${x + 23},0 Z`, o.shoe || '#19171b', 2.6) + L(`M${x - 4},-5 L${x + 14},-4`, 1.4, '#77727c', .8);
  const legs = o.skirt ? P(`M-17,${hip} L17,${hip} Q30,-60 ${o.skirtW || 36},-6 Q0,4 -${o.skirtW || 36},-6 Q-28,-60 -17,${hip} Z`, o.skirt) + SH(`M-17,${hip} L-4,${hip} Q-14,-60 -14,-2 L-${o.skirtW || 36},-6 Q-28,-60 -17,${hip} Z`, .85) + L(`M4,-100 Q8,-50 6,-6 M12,-90 Q20,-50 20,-8`, 1.8)
    : P(`M-19,${hip} L1,${hip} L-3,-60 L-6,-10 L-21,-10 L-20,-62 Z`, lg) + SH(`M-19,${hip} L-6,${hip} L-13,-60 L-14,-10 L-21,-10 L-20,-62 Z`, .9)
      + P(`M-3,${hip} L19,${hip} L20,-60 L22,-10 L7,-10 L5,-60 Z`, lg) + SH(`M-3,${hip} L6,${hip} L10,-62 L11,-10 L7,-10 L5,-60 Z`, .85) + L('M12,-66 L19,-62 M12,-20 L20,-24', 1.6) + boot(-14) + boot(13);
  const torso = P(`M-${w},${sh} Q0,${sh - 9} ${w},${sh} L${w - 2 + be},-150 L${w - 5 + be * .8},${hip + 4} L-${w - 5 + be * .6},${hip + 4} L-${w - 1 + be * .4},-150 Z`, t)
    + (o.mid || '') + SH(`M-${w},${sh} L-${w * .42},${sh - 4} L-${w * .3},-176 L-${w * .5},-150 L-${w * .28},${hip + 4} L-${w - 5 + be * .6},${hip + 4} L-${w - 1 + be * .4},-150 Z`, .88)
    + HT(`M-${w * .42},${sh - 4} L-${w * .3},-176 L-${w * .5},-150 L-${w * .28},${hip + 4} L2,${hip + 4} L-4,-160 L-2,${sh - 4} Z`, 'hatch', .45);
  const a = o.back || [-w - 9, -164, -w - 5, -124], b = o.front || [w + 8, -164, w + 6, -124], aw = o.aw || 12, sl = o.sleeve || t;
  return shadow(4, 0, 46) + (o.under || '') + arm(-w + 5, sh + 9, a[0], a[1], a[2], a[3], aw, sl, sk) + legs
    + P('M-8,-216 L9,-216 L11,-198 Q0,-192 -10,-198 Z', sk, 2.4) + SH('M-8,-216 L4,-214 L10,-206 L11,-198 Q0,-192 -10,-198 Z', .8)
    + torso + (o.belt || '') + (o.mid2 || '') + (o.rim ? L(`M${w - 1},${sh + 4} L${w - 4 + be},-150 L${w - 7 + be * .8},${hip + 2}`, 2.6, o.rim, .95) : '')
    + face(o.hx || 1, -230, sk, o.f || {}) + (o.over || '') + arm(w - 5, sh + 9, b[0], b[1], b[2], b[3], aw, sl, o.noHand ? null : sk) + (o.last || '');
}
const lijn = (d, w, c) => `<path d="${d}" fill="none" stroke="${K}" stroke-width="${w + 4}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const guitar = (kind, c) => ({ /* oorsprong midden van de kast, hals naar rechtsboven */
  v: P('M-46,-26 L6,-9 L10,9 L-46,30 L-20,2 Z', c, 2.6),
  slab: P('M-34,-20 Q-14,-26 0,-17 L14,-22 L10,-6 L12,18 Q-10,24 -34,20 Q-44,0 -34,-20 Z', c, 2.6) + R(-22, -8, 7, 16, K, 0) + R(-8, -8, 6, 16, K, 0),
  hol: P('M-48,0 Q-50,-26 -26,-25 Q-10,-24 -2,-16 Q8,-24 18,-16 L22,0 L18,16 Q8,24 -2,16 Q-10,26 -26,26 Q-50,26 -48,0 Z', c, 2.6) + L('M-18,-17 q-6,4 -2,9 M-18,17 q-6,-4 -2,-9', 2.4) + R(-28, -6, 5, 12, K, 0),
  ac: P('M-46,0 Q-46,-26 -24,-25 Q-10,-23 -4,-17 Q8,-23 18,-14 L20,0 L18,14 Q8,23 -4,17 Q-10,24 -24,26 Q-46,26 -46,0 Z', c, 2.6) + C(0, 0, 8, K, 0) + R(-28, -6, 5, 12, K, 0)
}[kind] + R(8, -4, 84, 8, '#3a2618', 2.2) + times(6, i => L(`M${20 + i * 11},-4 L${20 + i * 11},4`, 1, '#cfc4a0')) + P('M91,-6 L112,-9 L108,6 L91,6 Z', c === K ? '#2a262c' : c, 2.2) + L('M-22,0 L104,0', 1, '#eee'));
const giet = (x, y, a, kind, c, s = 1) => `<g transform="translate(${x},${y}) rotate(${a}) scale(${s})">${guitar(kind, c)}</g>`;

function vera(ph, talk) {
  const sw = Math.sin(ph) * 17, lift = Math.max(0, Math.cos(ph)) * 7, lift2 = Math.max(0, -Math.cos(ph)) * 7, a = Math.sin(ph) * 11, sk = '#ecd0ba', le = '#1b1a20';
  const mv = ph ? 1 : 0;
  const leg = (h, f, up, bk) => { const k = (h + f) / 2 + 4; return P(`M${h - 11},-118 L${h + 10},-118 L${k + 9},-62 L${f + 8},-${16 + up} L${f - 8},-${16 + up} L${k - 8},-62 Z`, bk ? '#141318' : '#2a2932', 2.8)
    + (bk ? '' : SH(`M${h - 11},-118 L${h},-118 L${k - 1},-62 L${f - 1},-${16 + up} L${f - 8},-${16 + up} L${k - 8},-62 Z`, .85) + P(`M${k},-72 l8,-2 l1,7 l-7,3 z`, sk, 1.6) + L(`M${k + 1},-52 l7,-2`, 1.8, '#8d8899'))
    + P(`M${f - 12},-${up} L${f - 11},-${27 + up} L${f + 9},-${27 + up} L${f + 11},-${13 + up} Q${f + 25},-${11 + up} ${f + 25},-${up} Z`, '#131216', 2.8) + L(`M${f - 11},-${3 + up} L${f + 24},-${3 + up}`, 2.4, '#d8d2c4') + L(`M${f + 1},-${22 + up} l8,0 M${f + 2},-${17 + up} l8,0`, 1.6, '#a59fae'); };
  return `<g transform="translate(0,${mv ? (-Math.abs(Math.sin(ph)) * 2).toFixed(1) : 0})">`
    + giet(-20, -140, -68, 'v', '#ece6da', .98)
    + arm(-19, -194, -29 - a * .5, -160, -24 - a, -124, 11, le, sk)
    + leg(6, 8 - sw * mv + (mv ? 0 : 5), lift2 * mv, true) + leg(-4, -7 + sw * mv - (mv ? 0 : 4), lift * mv, false)
    + P('M-8,-216 L9,-216 L11,-196 L-10,-196 Z', sk, 2.4) + SH('M-8,-216 L5,-214 L10,-205 L11,-196 L-10,-196 Z', .8)
    + P('M-9,-204 L15,-204 L16,-122 L-12,-122 Z', '#a51722', 2.4) + mbcM(-3, -183, 17, '#ece6da')
    + P('M-24,-203 L-8,-208 L-7,-160 L-13,-126 L-24,-128 Q-29,-165 -24,-203 Z', le) + P('M24,-203 L11,-208 L15,-164 L13,-126 L23,-128 Q29,-165 24,-203 Z', le)
    + P('M-8,-208 L-16,-190 L-9,-182 L-7,-172 Z', '#2c2a33', 2) + P('M11,-208 L20,-192 L14,-184 L14,-174 Z', '#2c2a33', 2)
    + L('M25,-198 Q28,-165 23,-132', 2.4, '#8fd8ff', .95) + times(4, i => `<circle cx="${19 + (i % 2) * 4}" cy="${-200 + i * 4}" r="1.6" fill="#e9e6ee"/>`)
    + P('M-20,-126 L21,-126 L21,-116 L-21,-116 Z', '#2b2529', 2) + times(6, i => `<circle cx="${-16 + i * 7}" cy="-121" r="1.9" fill="#d9d6de"/>`)
    + L('M18,-204 L-19,-130', 4.5)
    + face(1, -229, sk, { eyes: 'open', brow: 'angry', mouth: talk ? 'open' : 'flat', iris: '#1f6f8f', s: .9,
      x: L('M20,-12 L25,-15', 2.2) + `<circle cx="-5" cy="6" r="2.2" fill="none" stroke="#e9e6ee" stroke-width="1.6"/>`,
      hair: P('M-15,6 L-17,-14 Q-18,-38 6,-41 Q30,-42 35,-14 L31,4 Q28,-10 23,-17 L19,-9 L16,-20 L9,-14 L6,-22 Q-4,-20 -6,-8 L-8,4 Z', '#131217', 2.4) + P('M12,-39 Q30,-36 33,-12 L30,-2 Q27,-18 12,-27 Z', '#d3202b', 1.6) + L('M-10,-26 Q-4,-36 8,-37', 2.2, '#6f7f9c') })
    + arm(19, -194, 30 + a * .5, -160, 29 + a, -124, 11, le, sk) + R(22 + a, -134, 13, 6, '#d9d6de', 1.6) + '</g>';
}

function bakbeest(x, y, on = true) {
  const t = y - 156;
  return shadow(x + 80, y + 2, 100, .85) + R(x, t, 152, 156, '#19171c', 3.5, 5) + R(x + 11, t + 12, 130, 132, 'url(#grille)', 3)
    + [[44, 46], [108, 46], [44, 110], [108, 110]].map(([a, b]) => `<circle cx="${x + a}" cy="${t + b}" r="28" fill="${K}" opacity=".5"/><circle cx="${x + a}" cy="${t + b}" r="9" fill="#6f6450" opacity=".35"/>`).join('')
    + SH(`M${x + 11},${t + 12} L${x + 34},${t + 12} L${x + 22},${t + 144} L${x + 11},${t + 144} Z`, .7) + HT(`M${x + 34},${t + 12} L${x + 56},${t + 12} L${x + 40},${t + 144} L${x + 22},${t + 144} Z`, 'hatch', .7)
    + rot(-9, x + 106, t + 126, R(x + 86, t + 112, 48, 24, '#0b0a0c', 1.5, 3) + mbc(x + 91, t + 120, 40, '#e4e4e2'))
    + rot(7, x + 38, t + 118, P(`M${x + 24},${t + 114} Q${x + 24},${t + 100} ${x + 38},${t + 100} Q${x + 52},${t + 100} ${x + 52},${t + 114} L${x + 47},${t + 121} L${x + 46},${t + 129} L${x + 31},${t + 129} L${x + 29},${t + 121} Z`, '#e8e2d2', 2) + SH(`M${x + 29},${t + 113} l7,-1 l-1,7 l-5,0 z M${x + 47},${t + 113} l-7,-1 l1,7 l5,0 z`))
    + R(x + 2, t - 66, 148, 64, '#19171c', 3.5, 5) + L(`M${x + 50},${t - 66} Q${x + 76},${t - 80} ${x + 102},${t - 66}`, 6) + R(x + 11, t - 56, 130, 27, '#c39a45', 2.4)
    + SH(`M${x + 11},${t - 56} L${x + 40},${t - 56} L${x + 28},${t - 29} L${x + 11},${t - 29} Z`, .5)
    + times(5, i => C(x + 26 + i * 20, t - 42, 6.5, K, 1) + L(`M${x + 26 + i * 20},${t - 42} l${i === 4 ? 4 : 0},-5`, 2, '#fff')) + C(x + 129, t - 42, 6, on ? '#ff3a30' : '#3a1212', 2.4)
    + T(x + 76, t - 9, 17, 'Bakbeest', '#e9d8a4', 'Pirata One') + (on ? glow(x + 129, t - 42, 34, '#ff3a30', 1) + glow(x + 76, t - 74, 70, '#ff7a2a', .6) : '');
}

/* silhouetten met een randje licht */
const SIL = ['', 'M-7,-196 L-10,-222 L-2,-204 L2,-228 L5,-204 L13,-222 L10,-196 Z', 'M-26,-190 L28,-192 L16,-198 L13,-214 Q0,-219 -13,-213 L-15,-196 Z', 'M-14,-176 Q-22,-212 0,-213 Q22,-212 15,-180 L24,-160 L-22,-160 Z', 'M-19,-176 Q-30,-218 0,-220 Q30,-218 19,-176 Z'];
function silo(x, y, s = 1, v = 0, rim = '#ff3a3a', pose = 0, flip = false) {
  const arms = pose === 1 ? 'M-22,-154 L-36,-196 L-26,-232 L-18,-230 L-24,-196 L-8,-160 Z M22,-154 L36,-190 L30,-234 L38,-234 L46,-188 L26,-140 Z' : 'M-24,-150 L-34,-112 L-24,-86 L-18,-90 L-22,-112 L-14,-140 Z M22,-150 L36,-116 L46,-134 L52,-130 L38,-100 L16,-130 Z';
  const shp = `<path d="M-16,0 L-16,-88 L-22,-150 Q-12,-160 0,-161 Q12,-160 22,-150 L16,-88 L18,0 L6,0 L1,-78 L-5,0 Z"/><path d="${arms}"/><ellipse cx="0" cy="-179" rx="14" ry="18"/>${SIL[v] ? `<path d="${SIL[v]}"/>` : ''}`;
  return at(x, y, `<g fill="${rim}" transform="translate(3,-1.5)">${shp}</g><g fill="${K}">${shp}</g>`, s, flip);
}
