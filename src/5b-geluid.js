/* ================= geluid: mengpaneel =================
   Alles wordt ter plekke opgewekt, er zijn geen geluidsbestanden. t = tijd in seconden op de klok van AC. */
let AC = null, M = null;
const GEL = (() => { const d = { fx: 1, muz: 1 }; try { return Object.assign(d, JSON.parse(localStorage.getItem('duivelsinterval-geluid') || '{}')); } catch (e) { return d; } })();
function audio() {
  if (!AC) { try { AC = new (window.AudioContext || window.webkitAudioContext)(); mengpaneel(AC); setInterval(() => { if (AC.state === 'running') plan(AC.currentTime + .4); }, 120); } catch (e) { AC = null; } }
  if (AC && AC.state === 'suspended' && !document.hidden) { const p = AC.resume(); if (p && p.catch) p.catch(() => {}); }
  return AC;
}
const nu = (t0 = 0) => AC.currentTime + .005 + t0;
function volume(v, dest) { const g = AC.createGain(); g.gain.value = v; if (dest) g.connect(dest); return g; }
function filter(type, fr, q, dest) { const b = AC.createBiquadFilter(); b.type = type; b.frequency.value = fr; b.Q.value = q; if (dest) b.connect(dest); return b; }
function vervormer(dest, sterk = 22, v = .3) { /* buizenversterker met speakerkast */
  const w = AC.createWaveShaper(); w.curve = Float32Array.from({ length: 2048 }, (_, i) => Math.tanh((i / 1024 - 1) * sterk)); w.oversample = '4x';
  const hp = filter('highpass', 85, .7), pk = filter('peaking', 1900, .9), lp = filter('lowpass', 4300, .8, volume(v, dest)); pk.gain.value = 5;
  w.connect(hp); hp.connect(pk); pk.connect(lp); return w;
}
function mengpaneel(a) {
  const pers = a.createDynamicsCompressor(); pers.threshold.value = -16; pers.ratio.value = 6; pers.attack.value = .003; pers.release.value = .18;
  const rem = a.createDynamicsCompressor(); rem.threshold.value = -5; rem.knee.value = 0; rem.ratio.value = 20; rem.attack.value = .001; rem.release.value = .08; pers.connect(rem); rem.connect(volume(.72, a.destination));
  const n = a.sampleRate * 2 | 0, ruisb = a.createBuffer(1, n, a.sampleRate), d = ruisb.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
  const ir = a.createBuffer(2, a.sampleRate * 1.7 | 0, a.sampleRate); for (let c = 0; c < 2; c++) { const q = ir.getChannelData(c); for (let i = 0; i < q.length; i++) q[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / q.length, 3.2); }
  const galm = a.createConvolver(); galm.buffer = ir; galm.connect(volume(.8, pers));
  M = { pers, ruisb, galm };
  for (const k of ['fx', 'sfeer', 'stem', 'muz']) { M[k] = volume(0, pers); M[k + 'G'] = volume(.1, galm); M[k].connect(M[k + 'G']); }
  M.duck = volume(1, M.muz); M.lp = filter('lowpass', 18000, .5, M.duck); M.vuil = vervormer(M.fx, 22, .26); M.licht = volume(2.3, M.fx); M.voet = volume(8, M.fx); standen();
}
const STAND = { fx: .95, sfeer: .5, stem: .95, muz: .42 };
function standen() { if (!M) return; for (const k in STAND) M[k].gain.setTargetAtTime(STAND[k] * (k === 'muz' ? GEL.muz : GEL.fx), AC.currentTime, .04); }
function demp(niveau, duur) { if (!M) return; const g = M.duck.gain, t = AC.currentTime; g.cancelScheduledValues(t); g.setTargetAtTime(niveau, t, .06); g.setTargetAtTime(1, t + duur, .35); }

/* ================= geluid: instrumenten ================= */
const mi = n => 440 * 2 ** ((n - 69) / 12);
function omhul(t, d, v, att, dest) { const g = AC.createGain(); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + att); g.gain.exponentialRampToValueAtTime(.0001, t + Math.max(d, att + .01)); g.connect(dest || M.licht); return g; }
function toon(t, fr, d, o = {}) {
  const k = AC.createOscillator(); k.type = o.type || 'sine'; k.frequency.setValueAtTime(fr, t); if (o.f2) k.frequency.exponentialRampToValueAtTime(o.f2, t + (o.fd || d));
  if (o.vib) { const l = AC.createOscillator(), lg = volume(fr * o.vib, k.frequency); l.frequency.value = 5.4; l.connect(lg); l.start(t); l.stop(t + d); }
  k.connect(omhul(t, d, o.v ?? .1, o.att ?? .004, o.dest)); k.start(t); k.stop(t + d + .03);
}
function ruis(t, d, o = {}) {
  const s = AC.createBufferSource(); s.buffer = M.ruisb; s.loop = true;
  const b = filter(o.type || 'bandpass', o.f || 1000, o.q ?? 1, omhul(t, d, o.v ?? .1, o.att ?? .002, o.dest)); if (o.f2) { b.frequency.setValueAtTime(o.f, t); b.frequency.exponentialRampToValueAtTime(o.f2, t + d); }
  s.connect(b); s.start(t, Math.random() * 1.5); s.stop(t + d + .03);
}
const snaren = new Map();
function snaarBuf(fr, helder, t60) { /* Karplus-Strong: een aangeslagen snaar */
  const key = fr.toFixed(1) + '|' + helder + '|' + t60; let b = snaren.get(key); if (b) return b;
  const sr = AC.sampleRate, n = Math.max(3, Math.floor(sr / fr - .5)), len = sr * Math.min(2.6, t60 + .1) | 0, dm = Math.pow(.001, 1 / (fr * t60)); b = AC.createBuffer(1, len, sr);
  const y = b.getChannelData(0); let l = 0; for (let i = 0; i < n; i++) { l += helder * ((Math.random() * 2 - 1) - l); y[i] = l; }
  let gem = 0, piek = 0; for (let i = 0; i < n; i++) gem += y[i] / n; for (let i = 0; i < n; i++) { y[i] -= gem; piek = Math.max(piek, Math.abs(y[i])); } for (let i = 0; i < n; i++) y[i] /= piek || 1;
  for (let i = n; i < len; i++) y[i] = dm * .5 * (y[i - n] + (i - n - 1 >= 0 ? y[i - n - 1] : 0));
  b.stem = fr * (n + .5) / sr; snaren.set(key, b); return b;
}
function snaar(t, fr, d, o = {}) {
  const s = AC.createBufferSource(), g = AC.createGain(), b = snaarBuf(fr, o.helder ?? .6, o.t60 ?? 2); s.buffer = b; const r = b.stem;
  s.playbackRate.setValueAtTime(r * (o.van || 1), t); if (o.van) s.playbackRate.linearRampToValueAtTime(r, t + (o.glij || .12));
  if (o.naar) { s.playbackRate.setValueAtTime(r, t + d * .4); s.playbackRate.linearRampToValueAtTime(r * o.naar, t + d * .8); }
  g.gain.setValueAtTime(o.v ?? .3, t); g.gain.setValueAtTime(o.v ?? .3, t + d * .85); g.gain.linearRampToValueAtTime(.0001, t + d); s.connect(g); g.connect(o.dest || M.fx); s.start(t); s.stop(t + d + .02);
}
/* powerchord in een vervormer; pm = met de handpalm gedempt */
const zwaar = (t, n, d, w = M.vuil, pm = 0, v = .24) => [0, 7, 12].forEach(k => snaar(t + k * .0006, mi(n + k), d, { v, dest: w, helder: pm ? .28 : .7, t60: pm ? .3 : 2.6 }));
const fluit = (t, n, d, v, dest) => { toon(t, mi(n), d, { v, att: .05, vib: .006, dest }); toon(t, mi(n) * 2, d * .8, { v: v * .16, att: .05, dest }); ruis(t, d * .7, { f: mi(n) * 2, q: 5, v: v * .55, att: .02, dest }); };
const viool = (t, n, d, v, dest) => { const lp = filter('lowpass', 2300, 1.5, dest || M.fx); toon(t, mi(n), d, { type: 'sawtooth', v, att: .06, vib: .008, dest: lp }); };
const kick = (t, v = .5, dest) => { toon(t, 150, .22, { f2: 42, fd: .09, v, dest }); ruis(t, .012, { f: 3000, v: v * .3, dest }); };
const snare = (t, v = .3, dest) => { ruis(t, .17, { f: 2300, q: .5, v, dest }); toon(t, 210, .1, { f2: 140, v: v * .7, type: 'triangle', dest }); };
const hihat = (t, v = .1, open = 0, dest) => ruis(t, open ? .28 : .045, { type: 'highpass', f: 7600, q: .7, v, dest });
const bekken = (t, v = .2, dest) => { ruis(t, 1.7, { type: 'highpass', f: 4600, q: .4, v, dest }); ruis(t, .5, { f: 3200, q: .6, v: v * .6, dest }); };
const metaal = (t, fr, d, v, dest) => [1, 2.76, 5.4].forEach((k, i) => toon(t, fr * k, d / (1 + i * .7), { v: v / (1 + i), dest }));
const glas = (t, v = .06, dest) => metaal(t, 1900 + Math.random() * 700, .35, v, dest);
const papier = (t, v = .16, dest) => { for (let i = 0; i < 5; i++) ruis(t + i * .045 + Math.random() * .03, .05 + Math.random() * .05, { f: 3000 + Math.random() * 3500, q: .7, v: v * (.4 + Math.random() * .6), att: .01, dest }); };
const plof = (t, v = .3, dest) => { toon(t, 120, .14, { f2: 50, v, dest }); ruis(t, .08, { type: 'lowpass', f: 700, v: v * .8, dest }); };
const kraak = (t, d = .5, v = .05, dest) => { for (let i = 0; i < d * 34; i++) { const u = i / (d * 34); ruis(t + u * d + Math.random() * .008, .012, { f: 500 + 700 * Math.sin(u * 3), q: 9, v: v * 5, dest }); } };
const zoem = (t, d, v = .1, dest) => { toon(t, 50, d, { type: 'sawtooth', v: v * .7, att: .05, dest }); toon(t, 100, d, { v, att: .05, dest }); toon(t, 1550, d * .6, { type: 'square', v: v * .05, dest }); };
const roffel = (t, n = 6, v = .3, dest) => { for (let i = 0; i < n; i++) { const k = i / n; toon(t + i * .085, 230 - 130 * k, .18, { f2: 90 - 30 * k, v, dest }); ruis(t + i * .085, .04, { f: 1800, v: v * .5, dest }); } };

/* ================= geluid: effecten ================= */
const lick = (t, dest, v = .3) => [[55, 0], [58, .24], [60, .46], [61, .64, 1], [60, .92], [58, 1.12], [55, 1.36]].forEach(([n, s, b]) => { snaar(t + s, mi(n), b ? .5 : .32, { v, dest, van: b ? .94 : 0, t60: 2.4 }); if (n === 55) snaar(t + s, mi(43), .5, { v, dest, t60: 2.4 }); });
const FX = {
  tik: t => { ruis(t, .02, { f: 2600, q: 2, v: .22 }); toon(t, 330, .04, { type: 'triangle', v: .06 }); },
  zweef: t => ruis(t, .014, { f: 4200, q: 3, v: .05 }),
  keuze: t => { snaar(t, mi(52), .22, { v: .22, helder: .4 }); snaar(t + .03, mi(59), .22, { v: .18, helder: .4 }); },
  nee: t => { snaar(t, mi(40), .1, { v: .4, helder: .2, t60: .2 }); snaar(t + .11, mi(39), .14, { v: .4, helder: .2, t60: .2 }); },
  geef: t => ruis(t, .24, { f: 500, f2: 2600, q: 1.2, v: .16, att: .1 }),
  pak: t => { ruis(t, .13, { f: 700, f2: 3000, q: 1.2, v: .14, att: .05 }); [52, 59, 64].forEach((n, i) => snaar(t + .1 + i * .05, mi(n), .5, { v: .22 })); },
  tijd: t => { demp(.02, 1.3 + FRAGDUUR); ruis(t, 1.45, { f: 180, f2: 6500, q: 1.6, v: .32, att: 1.2 }); toon(t, 45, 1.45, { type: 'sawtooth', f2: 1500, v: .09, att: 1 }); toon(t, 46, 1.45, { type: 'sawtooth', f2: 2121, v: .07, att: 1 }); for (let i = 0; i < 12; i++) ruis(t + 1.4 * Math.sqrt(i / 12), .03, { f: 900, q: 4, v: .25 }); toon(t + 1.46, 90, .9, { f2: 28, v: .5 }); bekken(t + 1.46, .16); },
  klap: t => { demp(.02, 3); kick(t, .6); zwaar(t, 40, .5); zwaar(t + .5, 46, 2.4); bekken(t, .25); bekken(t + .5, .28); toon(t + .9, mi(82), 2, { type: 'triangle', v: .03, att: .9, vib: .01 }); },
  finale: t => { demp(.02, 4.6); [[40, 0, .28], [40, .32, .12, 1], [40, .48, .12, 1], [46, .64, .5], [45, 1.2, .3], [40, 1.6, .28], [40, 1.92, .12, 1], [43, 2.08, .14], [46, 2.24, .4], [45, 2.7, .2], [43, 2.92, .2], [40, 3.14, 1.7]].forEach(([n, s, d, pm]) => { zwaar(t + s, n, d, M.vuil, pm); kick(t + s, .5); }); [.64, 2.24, 3.14].forEach(s => { bekken(t + s, .22); snare(t + s, .35); }); },
  punk: t => { bekken(t, .3); roffel(t, 8, .4); },
  blues: t => { demp(.02, 2.2); for (let i = 0; i < 16; i++) ruis(t + Math.random() * 2, .008, { f: 3000, q: 1, v: .12 }); lick(t, M.vuil); [0, .46, .92, 1.36].forEach(s => plof(t + s, .3)); },
  menuet: t => { demp(.05, 1.8); [67, 69, 71, 72, 74, 67, 67].forEach((n, i) => snaar(t + i * .2, mi(n), .3, { v: .22, helder: .95, t60: 1 })); },
  storm: t => { demp(.05, 1.8); [64, 70, 64, 70, 67, 70, 76].forEach((n, i) => { snaar(t + i * .13, mi(n), .5, { v: .28, helder: .95 }); if (i % 2 === 0) snaar(t + i * .13, mi(40), .5, { v: .3, helder: .9 }); }); ruis(t + .8, 1.5, { type: 'lowpass', f: 220, v: .5, att: .05 }); },
  vals: t => { demp(.05, 1.6); snaar(t, 440, 1.5, { v: .3, helder: .95 }); snaar(t, 440, 1.5, { v: .3, helder: .95, naar: 1.075 }); },
  gong: t => { [98, 147, 211, 262, 389].forEach((q, i) => toon(t, q, 3.4 - i * .45, { v: .22 / (1 + i * .6), att: .012, vib: .004 })); ruis(t, .3, { f: 900, v: .08 }); },
  spuit: t => { ruis(t, .8, { type: 'highpass', f: 4200, q: .4, v: .16, att: .03 }); },
  schud: t => { for (let i = 0; i < 6; i++) metaal(t + i * .085, 900 + (i % 2) * 260, .06, .08); },
  munt: t => { for (let i = 0; i < 26; i++) metaal(t + i * .045 + Math.random() * .03, 2100 + Math.random() * 1700, .16, .055); },
  prik: t => { plof(t, .25); ruis(t + .02, .22, { f: 2600, f2: 500, q: 2, v: .4 }); zwaar(t + .06, 40, .3, M.vuil, 1); },
  schroef: t => { for (let i = 0; i < 4; i++) { ruis(t + i * .16, .07, { f: 1500 + i * 160, q: 6, v: .4 }); metaal(t + i * .16 + .06, 1300, .05, .04); } metaal(t + .7, 2300, .3, .05); },
  buizen: t => { ruis(t, .03, { f: 1200, q: 2, v: .5 }); zoem(t, 1.5, .2); toon(t, 60, 1.1, { f2: 420, type: 'sawtooth', v: .05, att: .8 }); zwaar(t + .75, 40, .9, M.vuil, 0, .14); },
  plug: t => { ruis(t, .03, { f: 900, q: 1, v: .6 }); zoem(t + .04, .8, .25); ruis(t + .02, .2, { f: 3000, v: .1 }); },
  borst: t => { plof(t, .3); toon(t + .05, 700, .5, { f2: 180, type: 'triangle', v: .04 }); },
  aftel: t => [0, .27, .54, .81].forEach(s => { ruis(t + s, .03, { f: 2100, q: 7, v: 1.1 }); toon(t + s, 1150, .04, { type: 'triangle', v: .16 }); }),
  juich: t => { for (let i = 0; i < 5; i++) ruis(t + i * .1, 2.4, { f: 700 + i * 320, q: 1.6, v: .09, att: .5 }); }
};
const veilig = fn => (...a) => { if (!audio() || !M) return; try { return fn(...a); } catch (e) {} };
const SFX = Object.fromEntries(Object.entries(FX).map(([k, fn]) => [k, veilig(() => fn(nu()))]));

/* klank van een voorwerp: bij oprapen, kiezen en bekijken */
const DINGKLANK = {
  gitaar: t => [40, 45, 50, 55, 59, 64].forEach((n, i) => snaar(t + i * .02, mi(n), .7, { v: .1, helder: .5 })), telefoon: t => { toon(t, 1320, .07, { v: .07 }); toon(t + .09, 990, .12, { v: .07 }); },
  stemsleutel: t => metaal(t, 1500, .3, .09), buis: t => { glas(t, .08); glas(t + .06, .04); }, sonate: t => papier(t), bladmuziek: t => papier(t), pruik: t => ruis(t, .3, { type: 'lowpass', f: 1200, v: .25, att: .03 }),
  spuitbus: FX.schud, speld: t => { metaal(t, 3100, .14, .06); ruis(t + .07, .015, { f: 5200, v: .2 }); }, dollar: t => { metaal(t, 2400, .7, .09); metaal(t + .16, 2400, .5, .05); }, plaat: t => { papier(t, .1); plof(t + .16, .14); }, kabel: t => { plof(t, .25); plof(t + .12, .16); }
};
const dingklank = veilig(id => DINGKLANK[id] && DINGKLANK[id](nu()));

/* klank van een plek: speelt als Vera er iets mee doet zonder voorwerp */
const wijs = (fn, ns) => t => ns.forEach((n, i) => fn(t + i * .19, n, .26));
const blaf = (t, f0 = 300) => { toon(t, f0, .13, { f2: f0 * .45, type: 'sawtooth', v: .16, dest: filter('bandpass', 800, 1.2, M.fx) }); ruis(t, .1, { f: 900, v: .22 }); };
const GEBAAR = {
  bakbeest: t => zoem(t, .7, .16), stemsleutel: DINGKLANK.stemsleutel, pruik: DINGKLANK.pruik,
  posters: t => raw() ? [52, 59, 64, 68].forEach(n => toon(t, mi(n), 1.5, { type: 'triangle', v: .05, att: .3, vib: .005 })) : papier(t), plekmuur: t => toon(t, mi(58), 1.4, { type: 'triangle', v: .06, att: .4 }),
  radio: t => { ruis(t, .8, { f: 2200, q: .6, v: .1, att: .04 }); toon(t + .1, 900, .5, { f2: 2300, v: .03 }); toon(t + .55, 2300, .3, { f2: 700, v: .03 }); }, drumstel: t => raw() ? (roffel(t, 5, .35), bekken(t + .45, .16)) : plof(t, .22),
  etalage: t => { glas(t, .07); }, billboard: t => zoem(t, .5, .06), banier: t => [0, .16, .3].forEach(s => ruis(t + s, .12, { type: 'lowpass', f: 900, v: .22, att: .04 })), zuil: t => [79, 76, 72].forEach((n, i) => fluit(t + i * .13, n, .5, .07)), paneel: t => { zoem(t, .4, .15); ruis(t + .1, .06, { f: 4000, v: .18 }); },
  kees: t => [wijs((q, n, d) => fluit(q, n, d, .12), [76, 79, 81, 79]), wijs((q, n, d) => viool(q, n, d, .09), [64, 70, 67, 76]), wijs((q, n, d) => snaar(q, mi(n), d + .2, { v: .3 }), [55, 58, 60, 61]), wijs((q, n, d) => zwaar(q, n, d, M.vuil, 0, .14), [40, 40, 46, 45])][niveau()](t),
  raam: t => ruis(t, 1.1, { f: 420, f2: 800, q: 4, v: .16, att: .4 }), decreet: t => papier(t), affiches: t => papier(t), flyers: t => papier(t), mbcflyer: t => { papier(t, .1); zwaar(t + .25, 40, .16, M.vuil, 1, .16); zwaar(t + .45, 46, .5, M.vuil, 0, .12); },
  musici: t => { viool(t, 55, .5, .07); viool(t + .05, 62, .5, .05); viool(t + .45, 61, .5, .06); }, klavecimbel: t => [57, 64, 69].forEach((n, i) => snaar(t + i * .06, mi(n), .7, { v: .2, helder: .95 })), lessenaar: t => { ruis(t, .25, { f: 380, q: 2, v: .3, att: .08 }); plof(t + .24, .2); },
  embleem: t => { plof(t, .2); zwaar(t + .15, 40, .16, M.vuil, 1, .16); zwaar(t + .35, 46, .5, M.vuil, 0, .12); }, tag: t => { FX.schud(t); zwaar(t + .5, 40, .16, M.vuil, 1, .16); zwaar(t + .7, 46, .5, M.vuil, 0, .12); },
  fles: t => { glas(t); glas(t + .14); }, lantaarn: t => { for (let i = 0; i < 7; i++) ruis(t + i * .08, .04, { f: 700 + Math.random() * 900, v: .12 }); }, drukkerij: t => [0, .34].forEach(s => { plof(t + s, .35); metaal(t + s + .1, 500, .1, .05); kraak(t + s + .12, .16, .04); }),
  speaker: t => f().fuzz ? zwaar(t, 40, .6) : snaar(t, mi(52), .6, { v: .25, helder: .35 }), opname: t => { for (let i = 0; i < 9; i++) ruis(t + i * .06, .01, { f: 2600, v: .16 }); }, jukebox: t => { plof(t, .25); metaal(t + .1, 900, .2, .05); }, bar: t => { glas(t); glas(t + .2, .04); }, bord: t => zoem(t, .5, .05),
  zon: t => snaar(t, mi(52), 1.4, { v: .22, van: .84, glij: .35 }), wegwijzer: t => kraak(t, .5), uitstal: t => [55, 62, 66, 71].forEach((n, i) => snaar(t + i * .05, mi(n) * 1.02, .3, { v: .2, helder: .95, t60: .5 })), hond: t => { ruis(t, .55, { type: 'lowpass', f: 300, v: .4, att: .25 }); ruis(t + .7, .5, { f: 700, q: 2, v: .1, att: .2 }); },
  band: t => { roffel(t, 4, .3); hihat(t + .36, .12, 1); }, discobal: t => [88, 91, 95, 100, 103].forEach((n, i) => toon(t + i * .06, mi(n), .4, { v: .03 })), gokkast: t => { kraak(t, .2, .05); [72, 76, 79, 84].forEach((n, i) => toon(t + .25 + i * .07, mi(n), .08, { type: 'square', v: .04 })); }, draaitafel: t => { ruis(t, .13, { f: 700, f2: 2600, q: 3, v: .4 }); ruis(t + .15, .16, { f: 2600, f2: 500, q: 3, v: .4 }); },
  muur: FX.schud, vuilnis: t => { papier(t, .22); papier(t + .15, .16); }, cel: t => [0, .5].forEach(s => { toon(t + s, 400, .34, { v: .07, att: .01 }); toon(t + s, 450, .34, { v: .07, att: .01 }); }), bak: t => { for (let i = 0; i < 6; i++) ruis(t + i * .1, .05, { f: 1300 + i * 90, q: 1.4, v: .25 }); }
};
const GEBAAR_X = { 'praat hond': t => { toon(t, 82, .8, { type: 'sawtooth', v: .16, att: .15, vib: .05, dest: filter('lowpass', 700, 2, M.fx) }); }, 'pak hond': t => { blaf(t); blaf(t + .22, 340); }, 'gebruik gong': () => {}, 'gebruik bakbeest': () => {}, 'gebruik jukebox': () => {}, 'gebruik klavecimbel': t => snaar(t, 440, 1.2, { v: .3, helder: .95 }) };
const gebaar = veilig((v, id) => { const g = GEBAAR_X[v + ' ' + id] || GEBAAR[id]; if (g) g(nu()); });

/* deuren en trappen */
const treden = (t, op) => { for (let i = 0; i < 5; i++) { plof(t + i * .13, .2); metaal(t + i * .13, 420 + i * (op ? 40 : -30), .07, .03); } };
const zwareDeur = t => { kraak(t, .45, .06); plof(t + .5, .5); };
const DEUR = { trap: t => treden(t, 1), kelder: t => treden(t, 0), gutterdeur: t => { treden(t, 1); plof(t + .65, .35); }, gutter: t => { plof(t, .35); treden(t + .12, 0); }, deur: zwareDeur, paleisdeur: zwareDeur, jdeur: t => { kraak(t, .3, .05); plof(t + .35, .22); plof(t + .47, .12); } }; DEUR.jukedeur = DEUR.jdeur;
const deurklank = veilig(id => DEUR[id] && DEUR[id](nu()));

/* voetstappen: elke vloer klinkt anders */
const VLOER = { oefenhok: 'beton', club: 'beton', plein: 'nat', londen: 'nat', hofkapel: 'steen', wenen: 'kei', juke: 'hout', kruispunt: 'zand' };
let voet = 0;
const stapklank = veilig(() => {
  const t = nu(), w = .8 + Math.random() * .4, h = voet++ % 2 ? 1 : .88, v = VLOER[S.kamer]; let d = M.voet;
  if (AC.createStereoPanner) { d = AC.createStereoPanner(); d.pan.value = Math.max(-.7, Math.min(.7, (S.x - 480) / 600)); d.connect(M.voet); }
  if (v === 'zand') { ruis(t, .12, { f: 1500 * h, q: .7, v: .2 * w, att: .025, dest: d }); ruis(t + .04, .06, { f: 3300, q: 1, v: .08 * w, dest: d }); }
  else {
    toon(t, (v === 'hout' ? 170 : 115) * h, .09, { f2: v === 'hout' ? 85 : 55, v: .52 * w, dest: d });
    ruis(t, v === 'hout' ? .05 : .035, { f: ({ hout: 520, steen: 2100, kei: 1500 }[v] || 1000) * h, q: v === 'hout' ? 2.5 : 1.3, v: ({ steen: .66, kei: .6 }[v] || .5) * w, dest: d });
    if (v === 'nat') ruis(t + .015, .12, { f: 3600, q: .7, v: .1 * w, att: .02, dest: d }); if (v === 'hout' && Math.random() < .14) kraak(t + .05, .16, .025, d);
  }
  if (voet % 2) metaal(t + .02, 4200 + Math.random() * 900, .05, .008, d); /* riemketting */
});

/* ================= geluid: stemmen =================
   Gemompel op de klinkers van de zin. [toonhoogte, mondholte, volume, soort] */
const STEM = { vera: [215, 1.12, 1], bakbeest: [62, .8, 1.3, 'amp'], duco: [118, .95, 1], kees: [150, 1, 1], augustina: [235, 1.08, 1, 'luid'], glad: [175, 1.02, 1], ludovica: [228, 1.15, 1], noten: [100, .9, 1.1], mozart: [205, 1.1, 1], ruby: [185, 1.06, 1], rosetta: [170, 1.02, 1.1], holloway: [125, .95, 1], zwavel: [78, .84, 1.2], johnson: [135, .97, .8, 'geest'], abe: [104, .92, 1], nora: [240, 1.14, 1.1], dennis: [160, 1, 1], lemmy: [72, .84, 1.4, 'rauw'], joey: [112, .9, 1], kever: [195, 1.05, 1.1], pete: [122, .95, 1], publiek: [200, 1, 1] };
const KLINKER = { a: [760, 1250], e: [520, 1850], i: [310, 2250], o: [480, 860], u: [340, 1500], y: [320, 2100] };
function babbel(wie, tekst) {
  if (!audio() || !M) return () => {};
  try {
    const t0 = nu(), uit = volume(1, M.stem);
    let t = t0; const stop = () => { try { uit.gain.setTargetAtTime(0, AC.currentTime, .015); setTimeout(() => uit.disconnect(), 200); } catch (e) {} };
    if (wie === 'v') { const n = Math.min(26, Math.ceil(tekst.length / 3)); for (let i = 0; i < n; i++) { ruis(t, .016, { f: 2300 + Math.random() * 900, q: 2, v: .34, dest: uit }); toon(t, 190, .02, { v: .09, dest: uit }); t += .045 + Math.random() * .035 + (i % 6 === 5 ? .06 : 0); } demp(.6, t - t0); return stop; }
    const [f0, mond, v, soort] = STEM[wie] || [160, 1, 1], druk = tekst === tekst.toUpperCase() ? 1.22 : 1, lg = (tekst.toLowerCase().match(/[aeiouy]+|[.!?,]/g) || ['a']).slice(0, 24), vraag = /\?\s*$/.test(tekst);
    let d = uit; if (soort === 'amp' || soort === 'rauw') d = vervormer(uit, soort === 'amp' ? 9 : 5, .3); if (soort === 'luid') d = filter('bandpass', 1500, 1.3, volume(1.8, uit)); if (soort === 'geest') uit.connect(volume(.7, M.galm));
    lg.forEach((k, i) => {
      if (/[.!?,]/.test(k)) { t += .1; return; }
      const [a, b] = KLINKER[k[0]] || KLINKER.a, u = i / lg.length, len = .075 + (k.length > 1 ? .035 : 0) + Math.random() * .02, h = f0 * druk * (1.08 - .16 * u + (vraag && u > .75 ? .3 : 0)) * (.95 + Math.random() * .1);
      const o = AC.createOscillator(), g = omhul(t, len, .5 * v, .012, d); o.type = 'sawtooth'; o.frequency.setValueAtTime(h, t); o.frequency.linearRampToValueAtTime(h * .93, t + len);
      o.connect(filter('bandpass', a * mond, 6, g)); o.connect(filter('bandpass', b * mond, 9, volume(.6, g))); o.start(t); o.stop(t + len + .02);
      if (Math.random() < .3) ruis(t - .012 < t0 ? t : t - .012, .02, { f: 3800, q: .8, v: .05, dest: uit });
      t += len + .018;
    });
    demp(.55, t - t0); return stop;
  } catch (e) { return () => {}; }
}
