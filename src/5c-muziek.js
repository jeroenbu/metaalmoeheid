/* ================= geluid: muziek =================
   Elke lus: bpm, n = aantal stappen, m = stappen per tel, speel(stap, t, dest, staplengte, ronde). */
const loopsnaar = (t, n, d, dest, v = .3, helder = .35) => snaar(t, mi(n), d, { v, helder, t60: 1.6, dest });
const LUS = {
  /* 2026, glad: muzak zonder randjes */
  panfluit: { bpm: 66, m: 2, n: 32, speel(i, t, D, s) {
    const n = [76, 0, 79, 0, 81, 0, 79, 76, 74, 0, 0, 0, 72, 0, 74, 0, 76, 0, 79, 0, 76, 0, 74, 72, 69, 0, 0, 0, 72, 0, 0, 0][i]; if (n) fluit(t, n, s * 1.9, .1, D);
    if (i % 8 === 0) [[48, 55, 64], [45, 52, 60], [53, 57, 60], [43, 50, 59]][i / 8].forEach(k => toon(t, mi(k), s * 8, { v: .05, att: .5, dest: D })); } },
  /* 1789: vier maten, en dan nog eens dezelfde vier */
  menuet: { bpm: 104, m: 2, n: 24, speel(i, t, D, s) {
    const n = [79, 0, 78, 76, 74, 0, 76, 0, 74, 72, 71, 0, 72, 74, 76, 0, 72, 0, 71, 0, 69, 0, 67, 0][i], b = [55, 59, 62, 48, 52, 55, 57, 60, 62, 50, 54, 43][i / 2];
    if (n) snaar(t, mi(n), s * 1.7, { v: .2, helder: .95, t60: 1.1, dest: D }); if (i % 2 === 0) snaar(t, mi(b), s * 1.8, { v: .18, helder: .9, t60: 1.3, dest: D }); } },
  stemmen: { bpm: 60, m: 1, n: 6, speel(i, t, D, s, r) { if (i > 3) return; const v = 1 + .06 * Math.abs(Math.sin((r * 6 + i) * .9)); snaar(t, 440, 1.3, { v: .2, helder: .95, dest: D }); snaar(t, 440 * v, 1.3, { v: .2, helder: .95, dest: D, naar: 1 + (1 / v - 1) * .5 }); } },
  storm: { bpm: 126, m: 4, n: 64, speel(i, t, D, s) {
    const m = i >> 4, a = [[64, 67, 70, 76], [64, 69, 72, 76], [63, 66, 69, 75], [64, 70, 76, 79]][m], n = a[[0, 1, 2, 3, 2, 1, 2, 3][i % 8]]; snaar(t, mi(n), s * 1.8, { v: .15, helder: .95, t60: .9, dest: D });
    if (i % 8 === 0 || i % 16 === 6) { const b = [40, 45, 47, 40][m]; [b, b - 12].forEach(k => snaar(t, mi(k), s * 6, { v: .17, helder: .85, dest: D })); } } },
  fluitje: { bpm: 112, m: 2, n: 48, speel(i, t, D, s) { const n = [76, 82, 76, 82, 79, 82, 88, 0, 76, 82, 81, 79, 76, 0, 0, 0][i]; if (n) { toon(t, mi(n), s * .95, { v: .17, att: .03, vib: .012, dest: D }); ruis(t, s * .6, { f: mi(n), q: 8, v: .12, att: .02, dest: D }); } } },
  /* 1954: twaalf maten shuffle in E, 12 stappen per maat */
  juke: { bpm: 92, m: 3, n: 144, speel(i, t, D, s) {
    const maat = i / 12 | 0, k = i % 12, g = [0, 0, 0, 0, 5, 5, 0, 0, 7, 5, 0, 7][maat], F = f(), G = F.fuzz ? (this.w || (this.w = {}), this.w.d === D ? this.w.v : (this.w.d = D, this.w.v = vervormer(D, 10, .22))) : D;
    if (k % 3 === 0) loopsnaar(t, 28 + 12 + g - 12 + [0, 4, 7, 9][k / 3], s * 2.6, D, .5, .2);
    if (k % 3 !== 1) { const h = k % 6 < 3 ? 7 : 9; [52 + g, 52 + g + h].forEach(q => snaar(t, mi(q - 12), s * .9, { v: F.fuzz ? .16 : .11, dest: G, helder: .45, t60: .6 })); hihat(t, .03, 0, D); }
    if (k === 3 || k === 9) ruis(t, .1, { f: 1900, q: .6, v: .09, dest: D }); if (k === 0 || k === 6) kick(t, .22, D);
    if (maat % 4 >= 2) { const l = (F.blauw ? [64, 0, 67, 69, 70, 0, 69, 67, 64, 62, 0, 64] : [64, 0, 0, 68, 0, 0, 71, 0, 0, 68, 0, 0])[k]; if (l) snaar(t, mi(l), s * 1.8, { v: F.fuzz ? .3 : .2, dest: G, van: l === 70 ? .94 : 0, helder: .6 }); } } },
  slide: { bpm: 58, m: 2, n: 32, speel(i, t, D, s, r) {
    const n = [40, 0, 0, 64, 67, 0, 64, 0, 0, 0, 40, 0, 70, 69, 67, 0, 0, 0, 0, 0, 45, 0, 64, 62, 0, 0, 40, 0, 0, 0, 0, 0][i]; if (!n) return;
    snaar(t, mi(n), n < 50 ? 2.2 : 1.5, { v: n < 50 ? .3 : .24, van: n > 60 ? [.89, .94, .84][r % 3] : 0, glij: .22, dest: D }); } },
  /* 1977: eerst disco, dan de deur eruit */
  disco: { bpm: 114, m: 4, n: 64, speel(i, t, D, s) {
    const g = [40, 45, 43, 47][i >> 4], k = i % 16; if (k % 4 === 0) kick(t, .5, D); if (k % 4 === 2) hihat(t, .08, 1, D); else if (k % 2) hihat(t, .03, 0, D); if (k === 4 || k === 12) snare(t, .2, D);
    if (k % 2 === 0) loopsnaar(t, g - 12 + (k % 4 ? 12 : 0), s * 1.6, D, .42, .4);
    if ([3, 6, 11, 14].includes(k)) [12, 15, 19, 22].forEach(q => snaar(t, mi(g + 12 + q), .09, { v: .09, helder: .9, t60: .3, dest: D })); if (i % 32 === 24) for (let q = 0; q < 4; q++) viool(t + q * s, g + 36 - q * 2, s * 1.2, .035, D); } },
  punk: { bpm: 178, m: 2, n: 64, speel(i, t, D, s, r, w) {
    const m = i >> 3, k = i % 8, n = [40, 40, 43, 45, 40, 40, 47, 45][m]; zwaar(t, n, s * .92, w, 0, .22); loopsnaar(t, n - 12, s * .95, D, .5, .5);
    if (k % 4 === 0 || k === 5) kick(t, .5, D); if (k % 4 === 2) snare(t, .34, D); hihat(t, .07, 0, D); if (i % 32 === 0) bekken(t, .14, D); if (i > 59) snare(t, .3, D); } },
  /* 2026, weer kapot */
  repetitie: { bpm: 96, m: 4, n: 32, speel(i, t, D, s, r) { const k = i % 16; if ([0, 3, 8, 10].includes(k)) kick(t, .5, D); if (k === 4 || k === 12) snare(t, .32, D); if (k % 2 === 0) hihat(t, .07, k === 14, D); if (r % 2 && i > 27) toon(t, 220 - (i - 28) * 34, .2, { f2: 70, v: .3, dest: D }); } },
  metal: { bpm: 132, m: 4, n: 128, speel(i, t, D, s, r, w) {
    const k = i % 16, m = i >> 4, rf = [[40, 1], 0, [40, 1], [40, 1], 0, [40, 1], [46, 0], 0, [40, 1], [40, 1], 0, [40, 1], [45, 0], 0, [43, 0], 0], ac = { 6: [[40, 0], [43, 0]], 7: [[46, 0], [45, 0]] }[m];
    if (ac) { if (k % 8 === 0) zwaar(t, ac[k / 8][0], s * 7.6, w, 0, .24); } else if (rf[k]) zwaar(t, rf[k][0], rf[k][1] ? s * .8 : s * 1.9, w, rf[k][1], .24);
    const b = ac ? ac[k >> 3][0] : (rf[k] || [40])[0]; if (k % 2 === 0) loopsnaar(t, b - 12, s * 1.7, D, .42, .5);
    if (ac || [0, 2, 3, 5, 8, 9, 11, 14].includes(k)) kick(t, ac && k % 2 ? .32 : .48, D); if (k === 4 || k === 12) snare(t, .4, D); if (k % 4 === 0) hihat(t, .09, 1, D); if (i % 64 === 0 || i === 96) bekken(t, .18, D);
    if (m >= 4 && m < 6 || r % 2 && m >= 2 && m < 4) { const l = [76, 0, 79, 0, 82, 0, 81, 79, 76, 0, 74, 0, 76, 0, 71, 0][k]; if (l) snaar(t, mi(l), s * 2.2, { v: .2, dest: w, helder: .8, van: l === 82 ? .94 : 0 }); } } }
};
/* welke muziek hoort bij kamer en verhaal, en hoe gedempt klinkt ze door de muren */
let podium = false;
function muziekKeuze() {
  const F = S.f, k = S.kamer;
  if (podium || (F.won && (k === 'plein' || k === 'oefenhok'))) return ['metal', 18000, 1];
  return ({ oefenhok: raw() ? ['repetitie', 5000, .6] : ['panfluit', 650, .9], plein: ['panfluit', 7000, .9], hofkapel: F.storm ? ['storm', 9000, .9] : F.stemt ? ['stemmen', 9000, .8] : ['menuet', 9000, .9], wenen: F.storm ? ['fluitje', 9000, .9] : ['menuet', 600, .9],
    juke: ['juke', 9000, 1], kruispunt: ['slide', 7000, 1], club: raw() ? ['punk', 14000, .9] : ['disco', 3200, .8], londen: raw() ? ['punk', 380, 1.3] : ['disco', 300, 1.3] })[k];
}

/* ================= geluid: sfeer =================
   vast(D) start doorlopende lagen, los = [kans per seconde, functie(t, D)] */
let bronnen = [];
function laag(D, type, fr, q, v, golf = 0, tempo = .2) {
  const s = AC.createBufferSource(), g = volume(v, D); s.buffer = M.ruisb; s.loop = true; s.playbackRate.value = .9 + Math.random() * .2; s.connect(filter(type, fr, q, g)); s.start(0, Math.random()); bronnen.push(s);
  if (golf) { const l = AC.createOscillator(); l.frequency.value = tempo; l.connect(volume(v * golf, g.gain)); l.start(); bronnen.push(l); }
}
function brom(D, fr, v, type = 'sine') { const o = AC.createOscillator(); o.type = type; o.frequency.value = fr; o.connect(volume(v, D)); o.start(); bronnen.push(o); }
const regen = D => { laag(D, 'highpass', 2600, .4, .07, .25, .13); laag(D, 'bandpass', 700, .5, .07, .3, .09); };
const geroezemoes = (D, v) => { laag(D, 'bandpass', 420, 1.6, v, .55, 2.3); laag(D, 'bandpass', 780, 2.2, v * .7, .6, 3.1); laag(D, 'bandpass', 260, 1.5, v, .5, 1.7); };
const druppel = (t, D) => { const q = 900 + Math.random() * 800; toon(t, q, .09, { f2: q * 1.8, v: .1, dest: D }); };
const auto = (t, D) => ruis(t, 3.4, { type: 'lowpass', f: 500, f2: 1100, v: .2, att: 1.5, dest: D });
const krekels = (t, D) => { const q = 4100 + Math.random() * 500; for (let i = 0; i < 12; i++) toon(t + i * .055, q, .035, { v: .035, att: .008, dest: D }); };
const klokslag = (t, D) => { [1, 2.02, 2.76, 4.1].forEach((k, i) => toon(t, 196 * k, 4 - i * .7, { v: .1 / (i + 1), att: .01, dest: D })); };
const hoeven = (t, D) => { for (let i = 0; i < 14; i++) { const v = .16 * Math.sin((i + 1) / 15 * Math.PI); toon(t + i * .19 + (i % 2) * .05, i % 2 ? 620 : 760, .05, { f2: 330, type: 'triangle', v, dest: D }); } };
const tik = (t, D) => ruis(t, .012, { f: 2200 + Math.random() * 2500, q: 1.4, v: .18, dest: D });
const SFEER = {
  oefenhok: { vast: D => { brom(D, 50, .05); brom(D, 100, .035); laag(D, 'lowpass', 260, .4, .09, .3, .07); }, los: [[.16, druppel], [.05, (t, D) => metaal(t, 260, .5, .04, D)]] },
  plein: { vast: D => { regen(D); laag(D, 'lowpass', 200, .4, .16, .3, .05); }, los: [[.09, auto], [.03, (t, D) => { toon(t, 880, .5, { v: .02, dest: D }); toon(t + .5, 660, .7, { v: .02, dest: D }); }]] },
  hofkapel: { vast: D => laag(D, 'lowpass', 300, .5, .06, .4, .11), los: [[1.6, (t, D) => ruis(t, .03, { f: 900 + Math.random() * 1500, v: .05, dest: D })], [.05, (t, D) => kraak(t, .4, .03, D)], [.04, (t, D) => { ruis(t, .12, { f: 1000, q: 1, v: .12, dest: D }); ruis(t + .2, .16, { f: 800, q: 1, v: .14, dest: D }); }]] },
  wenen: { vast: D => laag(D, 'bandpass', 420, 1.4, .1, .6, .09), los: [[.04, klokslag], [.07, hoeven], [.05, (t, D) => { blaf(t, 330); }]] },
  juke: { vast: D => { geroezemoes(D, .07); laag(D, 'highpass', 5200, .4, .008); }, los: [[2.6, tik], [.22, (t, D) => glas(t, .035, D)], [.08, (t, D) => kraak(t, .3, .025, D)]] },
  kruispunt: { vast: D => laag(D, 'bandpass', 360, 1.2, .12, .6, .07), los: [[.9, krekels], [.04, (t, D) => toon(t, 340, 1.8, { f2: 250, v: .05, att: .4, vib: .02, dest: D })], [.05, (t, D) => kraak(t, .6, .03, D)]] },
  club: { vast: D => { geroezemoes(D, raw() ? .13 : .06); brom(D, 50, .03); if (raw()) laag(D, 'bandpass', 1500, 1.2, .04, .7, .8); }, los: [[.16, (t, D) => glas(t, .035, D)], [.1, (t, D) => ruis(t, .3, { type: 'highpass', f: 5000, v: .03, att: .1, dest: D })]] },
  londen: { vast: D => { regen(D); brom(D, 100, .012, 'sawtooth'); }, los: [[.07, auto], [.12, druppel], [.4, (t, D) => ruis(t, .05, { f: 3800, q: 3, v: .05, dest: D })], [.025, (t, D) => { for (let i = 0; i < 12; i++) plof(t + i * .3 + (i % 2) * -.12, .13, D); }]] }
};

/* ================= geluid: fragment bij een tijdsprong ================= */
const FRAGDUUR = 3.7;
const FRAGMENT = {
  /* de opening van Eine kleine Nachtmusik (Mozart, 1787, rechtenvrij) */
  1789: (t, D) => { const q = .42; [[67, 0, 1], [62, 1.5, .5], [67, 2, 1], [62, 3.5, .5], [67, 4, .5], [62, 4.5, .5], [67, 5, .5], [71, 5.5, .5], [74, 6, 1.7]].forEach(([n, b, l]) => [0, -12, -24].forEach((o, i) => { viool(t + b * q, n + o, l * q * .95, .34, D); viool(t + b * q + .012, n + o + .06, l * q * .9, .18, D); if (!i) snaar(t + b * q, mi(n - 12), l * q, { v: .12, helder: .95, dest: D }); })); },
  /* boogie in E met een klassieke turnaround */
  1954: (t, D) => { const s = .15, w = vervormer(D, 9, .3); [7, 7, 9, 9, 10, 10, 9, 9].forEach((h, i) => { const p = t + ((i >> 1) * 3 + (i % 2) * 2) * s; [40, 40 + h].forEach(n => snaar(p, mi(n), s * 1.5, { v: .3, helder: .5, dest: w })); });
    [62, 61, 60].forEach((n, i) => [64, n, 64].forEach((m, k) => snaar(t + (12 + i * 3 + k) * s, mi(m), s * 1.3, { v: .3, helder: .6, dest: w }))); [47, 51, 57, 62].forEach((n, i) => snaar(t + 21 * s + i * .012, mi(n), .6, { v: .22, dest: w }));
    for (let k = 0; k < 8; k++) { kick(t + k * 3 * s, .4, D); if (k % 2) snare(t + k * 3 * s, .22, D); hihat(t + (k * 3 + 2) * s, .06, 0, D); } },
  /* aftellen en drie akkoorden */
  1977: (t, D) => { const s = .165, w = vervormer(D, 26, .26); for (let i = 0; i < 4; i++) ruis(t + i * s, .03, { f: 2100, q: 7, v: 1.6, dest: D }); const a = t + 4 * s; bekken(a, .2, D);
    [45, 45, 45, 45, 50, 50, 50, 50, 52, 52, 50, 50].forEach((n, i) => { zwaar(a + i * s, n, s * .92, w, 0, .24); snaar(a + i * s, mi(n - 12), s, { v: .5, helder: .5, dest: D }); if (i % 2 === 0) kick(a + i * s, .5, D); else snare(a + i * s, i % 4 === 1 ? .36 : .18, D); hihat(a + i * s, .08, 0, D); }); zwaar(a + 12 * s, 45, 1, w); bekken(a + 12 * s, .2, D); kick(a + 12 * s, .5, D); },
  /* zonder blues panfluit, met blues metal */
  2026: (t, D) => { if (raw()) { const w = vervormer(D, 22, .26), s = .1136; for (let i = 0; i < 28; i++) LUS.metal.speel(32 + i, t + i * s, D, s, 1, w); zwaar(t + 28 * s, 40, .5, w); bekken(t + 28 * s, .2, D); } else for (let i = 0; i < 14; i++) LUS.panfluit.speel(i, t + i * .25, volume(2.2, D), .25); }
};
function fragment(j, over) { /* geeft een functie terug die het fragment afkapt */
  if (!audio() || !M) return () => {};
  try { const D = volume(1.9, M.muz); FRAGMENT[j](nu(over), D); setTimeout(() => weg(D, .1), (over + FRAGDUUR) * 1000); return () => { weg(D, .04); demp(1, 0); }; } catch (e) {} return () => {};
}

/* ================= geluid: regie ================= */
let lus = null, sfeer = null;
function klankwereld() {
  if (!AC || !M) return;
  try {
    const t = AC.currentTime, [naam, lp, v] = muziekKeuze(), sk = S.kamer + (raw() ? '+' : '');
    M.lp.frequency.setTargetAtTime(lp, t, .15); ['fxG', 'stemG'].forEach(k => M[k].gain.setTargetAtTime(({ hofkapel: .42, wenen: .22, oefenhok: .16, plein: .12 })[S.kamer] || .07, t, .1));
    if (!lus || lus.naam !== naam) { if (lus) weg(lus.D, .12); const D = volume(0, M.lp); D.gain.setTargetAtTime(v, t, .08); lus = { naam, D, i: 0, r: 0, t: t + .25, w: vervormer(D, 22, .24) }; } else lus.D.gain.setTargetAtTime(v, t, .2);
    if (!sfeer || sfeer.sk !== sk) { if (sfeer) { const oud = sfeer.bronnen; weg(sfeer.D, .2); oud.forEach(b => { try { b.stop(t + 1.5); } catch (e) {} }); } bronnen = []; const D = volume(0, M.sfeer); D.gain.setTargetAtTime(1, t, .35); SFEER[S.kamer].vast(D); sfeer = { sk, D, bronnen, los: SFEER[S.kamer].los, t }; }
  } catch (e) {}
}
function weg(D, tc) { D.gain.cancelScheduledValues(AC.currentTime); D.gain.setTargetAtTime(0, AC.currentTime, tc); setTimeout(() => { try { D.disconnect(); } catch (e) {} }, 2000); }
/* zet alle noten en losse geluiden klaar tot tijdstip 'tot' */
function plan(tot) {
  if (lus) { const L = LUS[lus.naam], s = 60 / L.bpm / L.m; if (lus.t < AC.currentTime - .3) lus.t = AC.currentTime + .05; while (lus.t < tot) { try { L.speel(lus.i, lus.t, lus.D, s, lus.r, lus.w); } catch (e) {} lus.t += s; if (++lus.i >= L.n) { lus.i = 0; lus.r++; } } }
  if (sfeer && tot > sfeer.t) { const d = Math.min(1, tot - sfeer.t); sfeer.los.forEach(([kans, fn]) => { if (Math.random() < kans * d) try { fn(Math.max(AC.currentTime, sfeer.t) + Math.random() * d, sfeer.D); } catch (e) {} }); sfeer.t = tot; }
}

/* ================= geluid: knoppen ================= */
function geluidKnoppen() {
  $('bgeluid').textContent = tr('Geluid: ' + (GEL.fx ? 'aan' : 'uit')); $('bmuziek').textContent = tr('Muziek: ' + (GEL.muz ? 'aan' : 'uit'));
  $('bgeluid').setAttribute('aria-pressed', !!GEL.fx); $('bmuziek').setAttribute('aria-pressed', !!GEL.muz);
}
function zetGeluid(k, v) { GEL[k] = v; try { localStorage.setItem('duivelsinterval-geluid', JSON.stringify(GEL)); } catch (e) {} audio(); standen(); geluidKnoppen(); }
$('bgeluid').addEventListener('click', () => zetGeluid('fx', GEL.fx ? 0 : 1)); $('bmuziek').addEventListener('click', () => zetGeluid('muz', GEL.muz ? 0 : 1)); geluidKnoppen();
document.addEventListener('keydown', e => { if ((e.key === 'm' || e.key === 'M') && !e.ctrlKey && !e.metaKey && !e.altKey) { const v = GEL.fx || GEL.muz ? 0 : 1; zetGeluid('fx', v); zetGeluid('muz', v); } });
document.addEventListener('visibilitychange', () => { if (!AC) return; const p = document.hidden ? AC.suspend() : AC.resume(); if (p && p.catch) p.catch(() => {}); });
/* browsers staan pas geluid toe na een klik of toets: daarna loopt de klankwereld */
['pointerdown', 'keydown'].forEach(n => document.addEventListener(n, () => { const nieuw = !AC; if (audio() && nieuw && !$('title').classList.contains('show')) klankwereld(); }, true));
