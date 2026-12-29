/* de route door het spel; draait binnen het spel zelf, aangeroepen door doorloop.js */
say = (w, t) => { LOG.push(w + ': ' + tr(t)); if (typeof t !== 'string' || /undefined/.test(t) || (w !== 'v' && !WIE[w])) throw new Error('say ' + w + ' ' + t); return Promise.resolve(); };
let Q = [];
choose = async o => { o.forEach(x => tr(x.t)); const w = Q.shift(); if (w == null) throw new Error('leeg: ' + o.map(x => x.t).join('|')); const r = o.find(x => x.t.includes(w)); if (!r) throw new Error('geen optie ' + w + ' in ' + o.map(x => x.t).join('|')); return r; };
walkTo = async (x, y) => { const [a, b] = kamer().vloer; if (y < a || y > b || x < 36 || x > 924) throw new Error('buiten vloer ' + S.kamer + ' ' + x + ',' + y); S.x = x; S.y = y; return true; };
const chk = () => { for (const i of ['room', 'fg', 'hits', 'hero', 'defs', 'inv']) { const h = $(i).innerHTML, m = h.match(/.{0,80}(undefined|NaN|\[object|@@).{0,40}/s); if (m) throw new Error('render ' + S.kamer + ' ' + i + ': ' + m[0]); } };
const doe = async (v, id, item) => { const s = plekken().find(x => x.id === id); if (!s) throw new Error('geen plek ' + id + ' in ' + S.kamer); await walkTo(...s.op); if (s.uit && !item && v === 'loop') await ga(s.uit, s.in); else await run(v, id, item, s); chk(); LOG.push('## ' + [v, item, id].filter(Boolean).join(' ') + ' => ' + hint()); };
const praat = async (id, ...q) => { Q = [...q, 'weer door']; await doe('praat', id); if (Q.length) throw new Error('over: ' + Q); };
const inv = i => { if (!has(i)) throw new Error('mist ' + i); };
(async () => { try {
  const vl = 'intro ampOn stemsleutel radioOpen stemt sonate pruik ludo mozartOk inktOp storm blad blauw fuzz plaatOpname plaat speld lemmy kever gig paneelOpen kabelIn won'.split(' ');
  for (const c of [[], ['stemt'], ['lemmy'], vl, vl.filter(x => x !== 'storm'), vl.filter(x => x !== 'gig')]) for (const k in KAMERS) { S.f = Object.fromEntries(c.map(x => [x, 1])); S.kamer = k; renderKamer(); chk();
    for (const p of plekken()) { await walkTo(...p.op); if (p.uit && !KAMERS[p.uit]) throw new Error('uit ' + p.id); for (const v of ['kijk', 'pak', 'gebruik']) if (!(v === 'gebruik' && (p.id === 'bakbeest' || p.uit)) && !(v === 'pak' && /stemsleutel|lessenaar|pruik/.test(p.id))) await run(v, p.id, null, p);
      if (!H['kijk ' + p.id] && !p.uit && c.length === 0) throw new Error('geen kijk ' + k + ' ' + p.id); } }
  // alle gespreksopties
  for (const c of [[], ['storm'], ['fuzz'], ['blauw'], ['lemmy'], ['kever', 'speld'], vl]) for (const d in DLG) { S = fresh(); S.f = Object.fromEntries(c.map(x => [x, 1])); S.kamer = Object.keys(KAMERS).find(k => KAMERS[k].hoofd()[d] || k === 'plein' && d === 'kees'); let n = 0, m = 0; const oud = choose; choose = async o => { m = o.length; return o[n++]; }; await DLG[d](); choose = oud; if (m && n !== m) throw new Error('eind ' + d); }
  for (const i in ITEMS) { S.inv = [i]; renderInv(); chk(); if (!ITEMS[i].kijk) throw new Error(i); }
  for (const k in H) { const p = k.split(' '); if (p.length === 3 && !ITEMS[p[1]]) throw new Error('item ' + k); const id = p[p.length - 1]; S.f = {}; const all = new Set(); for (const g of [{}, { gig: 1 }]) for (const r in KAMERS) { S.f = g; KAMERS[r].plek().filter(Boolean).forEach(x => all.add(x.id)); } if (!all.has(id)) throw new Error('handler zonder plek ' + k); }
  S = fresh(); LOG.length = 0; renderKamer(); await intro();
  await doe('pak', 'stemsleutel'); await doe('gebruik', 'radio', 'stemsleutel'); await doe('gebruik', 'bakbeest', 'buis');
  await reis(1789); await doe('pak', 'lessenaar'); if (has('sonate')) throw 1; await doe('pak', 'pruik'); if (has('pruik')) throw 1;
  await praat('ludovica', 'zelf ook'); await doe('gebruik', 'klavecimbel', 'stemsleutel'); await doe('pak', 'lessenaar'); inv('sonate'); await doe('pak', 'pruik'); inv('pruik');
  await doe('loop', 'deur'); await doe('kijk', 'embleem'); await doe('geef', 'noten', 'sonate'); inv('sonate'); await doe('geef', 'mozart', 'sonate'); await doe('geef', 'noten', 'sonate'); await doe('loop', 'paleisdeur');
  await reis(1977); await praat('nora', 'veiligheidsspelden'); inv('speld'); await doe('kijk', 'mbcflyer'); await doe('loop', 'gutterdeur'); await praat('joey', 'begin je'); await doe('geef', 'kever', 'pruik'); inv('spuitbus'); await doe('kijk', 'tag'); await doe('loop', 'gutter');
  await reis(1954); await doe('loop', 'jdeur'); await doe('geef', 'abe', 'telefoon'); inv('telefoon'); await doe('loop', 'jukedeur');
  await reis(1789); await doe('loop', 'deur'); await doe('geef', 'noten', 'spuitbus'); if (!S.f.storm) throw 1; await doe('loop', 'paleisdeur');
  await reis(1954); await doe('loop', 'jdeur'); await doe('geef', 'abe', 'telefoon'); inv('bladmuziek'); await doe('loop', 'jukedeur'); await doe('geef', 'ruby', 'bladmuziek'); await doe('geef', 'rosetta', 'bladmuziek'); await doe('gebruik', 'speaker', 'speld'); inv('dollar');
  await reis(1977); await doe('loop', 'gutterdeur'); await doe('geef', 'pete', 'dollar'); inv('plaat'); await doe('loop', 'gutter'); await doe('gebruik', 'draaitafel', 'plaat'); if (S.f.gig) throw 1; await doe('gebruik', 'gokkast', 'stemsleutel'); await doe('gebruik', 'draaitafel', 'plaat'); if (!S.f.gig) throw 1;
  await reis(2026); await praat('duco', 'lange kabel'); await doe('loop', 'trap'); await doe('gebruik', 'paneel', 'stemsleutel'); await doe('gebruik', 'paneel', 'kabel'); await doe('loop', 'kelder'); await doe('gebruik', 'bakbeest', 'gitaar'); chk();
  for (const v of VERBS) for (const i of [null, ...Object.keys(ITEMS)]) { pending = i; for (const d of [null, 'Bakbeest', 'raam']) zin(d, v[0]); } pending = null;
  for (const g of [{}, { fx: 0, muz: 0 }]) { Object.assign(GEL, g); geluidKnoppen(); }
  for (const x of [{}, { mbcA: 1, mbcB: 1, mbcC: 1 }]) { Object.assign(S.f, x); toonEinde(); }
  for (const k in KAMERS) { S.kamer = k; renderKamer(); plekken().forEach(p => openKeuze(p, 0, 0)); }
  KLAAR({ gewonnen: S.f.won, regels: LOG.length, mis: [...MIS], vertaald: new Set([...Object.values(WOORDEN[taal] || {}), ...SAMEN]) });
} catch (e) { FOUT(new Error(S.kamer + ' ' + (e.stack || e) + '\n' + LOG.slice(-5).join('\n'))); } })();
