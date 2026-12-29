/* ================= toestand ================= */
const SAVE = 'duivelsinterval-v1'; /* de oude naam van het spel: zo blijven bewaarde spellen werken */
const fresh = () => ({ kamer: 'oefenhok', inv: ['gitaar', 'telefoon'], f: {}, x: 330, y: 452, dir: -1 });
let S = fresh();
let busy = false, verb = 'loop', pending = null, skip = null, walkTok = 0, phase = 0, talking = false;
const f = () => S.f;
const raw = () => !!S.f.gig, stemt = () => !!S.f.stemt && !S.f.storm;
const niveau = () => (S.f.storm ? 1 : 0) + (S.f.plaatOpname ? 1 : 0) + (S.f.gig ? 1 : 0);
function save() { try { localStorage.setItem(SAVE, JSON.stringify(S)); } catch (e) {} }
function loadSaved() { try { const t = localStorage.getItem(SAVE); return t ? JSON.parse(t) : null; } catch (e) { return null; } }
const has = i => S.inv.includes(i);
const give = i => { if (!has(i)) S.inv.push(i); SFX.pak(); setTimeout(() => dingklank(i), 170); renderInv(); save(); };
const drop = i => { S.inv = S.inv.filter(x => x !== i); renderInv(); save(); };
const zet = (...k) => { k.forEach(x => { S.f[x] = 1; }); renderKamer(); save(); };

/* ================= schermeffecten ================= */
function klank(woord, c = '#ffe23a') { const e = $('sfx'); e.textContent = tr(woord); e.style.color = c; e.classList.remove('pop'); void e.offsetWidth; e.classList.add('pop'); }
function schud() { const b = $('stagebox'); b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); }

/* ================= tekenen ================= */
const kamer = () => KAMERS[S.kamer];
const plekken = () => kamer().plek().filter(Boolean);
/* logo's gaan ongeschonden mee: uit de laag met het schetsfilter, op dezelfde plek terug */
function logosVrij() {
  const room = $('room'), los = $('schoon'); los.innerHTML = '';
  const m = room.getCTM?.(); if (!m) return;
  [...room.querySelectorAll('.schoon')].filter(e => !e.parentNode.closest('.schoon')).forEach(e => { const q = e.getCTM(); if (!q) return; const t = m.inverse().multiply(q); e.setAttribute('transform', `matrix(${[t.a, t.b, t.c, t.d, t.e, t.f].join(' ')})`); los.appendChild(e); });
}
function renderKamer() {
  const k = kamer();
  $('room').innerHTML = k.bg(); $('fg').innerHTML = k.fg(); logosVrij();
  $('hits').innerHTML = plekken().map(s => `<rect class="hs" data-id="${s.id}" x="${s.r[0]}" y="${s.r[1]}" width="${s.r[2]}" height="${s.r[3]}"/>`).join('');
  $('loc').textContent = tr(k.naam); drawVera(); flushDefs(); klankwereld();
}
const schaal = y => { const [a, b] = kamer().vloer; return .96 + (y - a) / (b - a) * .1; };
function drawVera() {
  const s = schaal(S.y), e = $('hero');
  e.setAttribute('transform', `translate(${S.x.toFixed(1)},${S.y.toFixed(1)}) scale(${(s * S.dir).toFixed(3)},${s.toFixed(3)})`);
  e.innerHTML = shadow(2, 1, 44) + vera(phase, talking && (Date.now() / 130 | 0) % 2 === 0);
}
const VERBS = [['loop', 'Loop naar'], ['kijk', 'Kijk naar'], ['pak', 'Pak'], ['gebruik', 'Gebruik'], ['praat', 'Praat met'], ['geef', 'Geef']];
const VERBT = Object.fromEntries(VERBS), kaal = t => t.replace(/ (naar|met)$/, '');
const dnaam = i => tr(ITEMS[i].n);
const renderVerbs = () => { $('verbs').innerHTML = VERBS.map(([k, t]) => `<button data-v="${k}" class="${verb === k ? 'on' : ''}">${tr(k === 'loop' ? 'Automatisch' : kaal(t))}</button>`).join(''); };
function renderInv() {
  $('inv').innerHTML = S.inv.map(i => `<button data-i="${i}" title="${dnaam(i)}" aria-label="${dnaam(i)}" class="${pending === i ? 'sel' : ''}"><svg viewBox="0 0 60 60">${ITEMS[i].ic()}</svg></button>`).join('');
  inHand(); flushDefs();
}
/* het voorwerp in de hand reist mee met de muis */
function inHand(id = pending) { const h = $('hand'); h.innerHTML = id ? `<svg viewBox="0 0 60 60">${ITEMS[id].ic()}</svg>` : ''; h.style.display = id ? 'block' : 'none'; }
/* wat een gewone klik op een plek doet */
const NEEM = { stemsleutel: 'stemsleutel', lessenaar: 'sonate', pruik: 'pruik' };
function logisch(s) {
  if (s.uit) return 'loop';
  if (s.id === 'bakbeest') return S.f.ampOn ? 'gebruik' : 'praat';
  if (DLG[s.id] || H['praat ' + s.id]) return 'praat';
  if (s.id === 'stemsleutel') return 'pak';
  if (!S.f['zag_' + s.id]) return 'kijk';
  if (NEEM[s.id] && !S.f[NEEM[s.id]]) return 'pak';
  return H['gebruik ' + s.id] ? 'gebruik' : 'kijk';
}
const doeV = s => pending ? (verb === 'geef' || (verb === 'loop' && DLG[s.id] && s.id !== 'bakbeest') ? 'geef' : 'gebruik') : verb === 'loop' ? logisch(s) : verb;
const zin = (doel, v = verb) => {
  if (pending && v === 'loop') v = 'gebruik';
  if (!doel && !pending && v === 'loop') return tr('Klik voor het logische, rechtsklik voor alle opties');
  if (doel && !pending && v === 'gebruik' && doel === 'Bakbeest') return tr('Reis met Bakbeest');
  return tr(pending || !doel ? kaal(VERBT[v]) : VERBT[v]) + (pending ? ' ' + dnaam(pending) + tr(v === 'geef' ? ' aan' : ' met') : '') + (doel ? ' ' + tr(doel) : '');
};
const sentence = (d, v) => { $('sentence').textContent = zin(d, v); };
function setVerb(v) { verb = v; pending = null; renderVerbs(); renderInv(); sentence(); }

/* ================= spreken ================= */
const WIE = { vera: ['Vera', '#e2404a'], bakbeest: ['Bakbeest', '#ffb35c'], duco: ['Duco', '#7fd0b0'], kees: ['Kees', '#7fd8ea'], augustina: ['Augustina Glad', '#e6e6e6'],
  glad: ['Kapelmeester Glad', '#e8b04a'], ludovica: ['Ludovica', '#8fb4e8'], noten: ['Notenkraker', '#d8b48a'], mozart: ['Mozart', '#ff7a6a'],
  ruby: ['Ruby Jean', '#5accc0'], rosetta: ['Sister Rosetta Tharpe', '#fff0c0'], holloway: ['Holloway', '#e0b080'], zwavel: ['Meneer Zwavel', '#ff6a3a'], johnson: ['Robert Johnson', '#9adcff'], abe: ['Abe', '#d8c070'],
  nora: ['Nora Nagel', '#ff6ab0'], dennis: ['Disco Dennis', '#ffd23a'], lemmy: ['Lemmy', '#c8c0b0'], joey: ['Joey Ramone', '#b0c4dc'], kever: ['Kever', '#8aea5a'], pete: ['Platen-Pete', '#e8a86a'], publiek: ['Het publiek', '#ffe23a'] };
const hoofd = w => w === 'vera' ? [S.x, S.y - 266 * schaal(S.y)] : kamer().hoofd()[w] || [480, 110];
let mond = null;
/* ballon boven het hoofd, binnen het beeld, met de punt altijd naar de spreker; past hij er niet boven, dan komt hij ernaast */
function plaatsBallon(b, p) {
  const doos = $('scene').getBoundingClientRect(), W = doos.width, HH = doos.height, hx = (p[0] - 6) / 948 * W, hy = (p[1] - 3) / 474 * HH, marge = 8, kop = 34 / 948 * W;
  const smal = Math.min(W * .5, 410, p[2] ? Math.max(150, (p[2] - 6) / 948 * W - marge) : 999), ruim = Math.min(W * .62, 560), letter = parseFloat(getComputedStyle(b).fontSize);
  let bw, bh, top;
  for (const [breed, maat] of [[smal, 1], [smal, .9], [smal, .8], [p[2] ? smal : ruim, .8]]) {
    b.style.maxWidth = breed + 'px'; b.style.fontSize = Math.max(11.5, letter * maat) + 'px'; b.style.left = b.style.top = '0px'; bw = b.offsetWidth; bh = b.offsetHeight; top = hy - bh - 20;
    if (top >= 14) { const left = Math.max(marge, Math.min(W - bw - marge, hx - bw / 2)); b.style.left = left + 'px'; b.style.top = top + 'px'; b.style.setProperty('--punt', Math.max(24, Math.min(bw - 24, hx - left)) + 'px'); return; }
  }
  b.style.fontSize = Math.max(11.5, letter * .9) + 'px';
  const rechts = hx < W / 2, ruimte = (rechts ? W - hx : hx) - kop - 20 - marge; b.classList.add(rechts ? 'rechts' : 'links'); b.style.maxWidth = Math.min(ruimte, 410) + 'px'; bw = b.offsetWidth; bh = b.offsetHeight;
  const oog = hy + 26 / 474 * HH; top = Math.max(16, Math.min(HH - bh - 6, oog - bh / 2)); b.style.left = (rechts ? hx + kop + 20 : hx - kop - 20 - bw) + 'px'; b.style.top = top + 'px'; b.style.setProperty('--punt', Math.max(20, Math.min(bh - 20, oog - top)) + 'px');
}
function say(wie, nl) {
  const tekst = tr(nl);
  return new Promise(res => {
    const b = $('bubble'), cap = wie === 'v';
    b.style.fontSize = ''; b.className = cap ? 'cap' : wie === 'bakbeest' ? 'amp' : '';
    b.querySelector('span').textContent = tekst;
    if (!cap) { const p = hoofd(wie); b.querySelector('b').textContent = tr(WIE[wie][0]); b.style.setProperty('--c', WIE[wie][1]); b.hidden = false; plaatsBallon(b, p); }
    b.hidden = false; const zwijg = babbel(wie, tekst);
    if (wie === 'vera') { talking = true; clearInterval(mond); mond = setInterval(drawVera, 130); }
    const klaar = () => { clearTimeout(t); b.hidden = true; zwijg(); skip = null; if (talking) { talking = false; clearInterval(mond); drawVera(); } setTimeout(res, 110); };
    const t = setTimeout(klaar, Math.max(1900, 700 + tekst.length * 58));
    skip = klaar;
  });
}
const B = t => say('vera', t), V = t => say('v', t);
const wacht = ms => new Promise(r => setTimeout(r, ms));
/* regels: ['wie','tekst','wie','tekst',...] */
async function toneel(...r) { for (let i = 0; i < r.length; i += 2) await say(r[i], r[i + 1]); }
let choose = opts => new Promise(res => {
  $('panel').classList.add('talk');
  $('dialog').innerHTML = opts.map((o, i) => `<button data-o="${i}">${tr(o.t)}</button>`).join('');
  $('dialog').onclick = e => { const b = e.target.closest('button'); if (!b) return; SFX.keuze(); $('dialog').onclick = null; $('dialog').innerHTML = ''; $('panel').classList.remove('talk'); res(opts[+b.dataset.o]); };
});
async function gesprek(bouw) { for (;;) { const o = await choose(bouw().filter(Boolean)); await B(o.t); if (o.d) await (Array.isArray(o.d) ? toneel(...o.d) : o.d()); save(); if (o.eind) break; } }

/* ================= lopen en reizen ================= */
function walkTo(x, y) {
  const [a, b] = kamer().vloer; x = Math.max(36, Math.min(924, x)); y = Math.max(a, Math.min(b, y));
  const tok = ++walkTok;
  return new Promise(res => {
    const sx = S.x, sy = S.y, d = Math.hypot(x - sx, (y - sy) * 1.6); if (d < 4) return res(true);
    if (Math.abs(x - sx) > 2) S.dir = x > sx ? 1 : -1;
    const dur = d / 290 * 1000; let t0 = null, haast = false; if (busy) skip = () => { haast = true; };
    const stap = ts => { if (tok !== walkTok) return res(false); if (t0 === null) t0 = ts; const k = haast ? 1 : Math.min(1, (ts - t0) / dur); S.x = sx + (x - sx) * k; S.y = sy + (y - sy) * k; const pas = Math.floor(phase / Math.PI); phase = k < 1 ? k * d / 17 + .01 : 0; if (Math.floor(phase / Math.PI) > pas) stapklank(); drawVera(); if (k < 1) requestAnimationFrame(stap); else { if (busy) skip = null; stapklank(); save(); res(true); } };
    requestAnimationFrame(stap);
  });
}
async function ga(k, op, voor) {
  S.kamer = k; [S.x, S.y] = op; S.dir = S.x > 480 ? -1 : 1; renderKamer(); save();
  if (voor) await voor();
  if (!S.f['gezien_' + k]) { S.f['gezien_' + k] = 1; save(); if (ENTER[k]) await ENTER[k](); }
}
const JAREN = [[1789, 'Wenen', 'Menuet', '#8a1626', 'hofkapel', [220, 454]], [1954, 'Mississippi', 'Blues', '#c2621a', 'juke', [214, 456]], [1977, 'Londen', 'Punk', '#c2246e', 'club', [214, 458]], [2026, 'Amsterdam', 'Nu', '#24607a', 'oefenhok', [250, 446]]];
function kiesJaar() {
  return new Promise(res => {
    $('eras').innerHTML = JAREN.map(([j, p, g, c]) => `<button data-j="${j}" style="background:radial-gradient(#0b0a0c66 1.6px,transparent 2px) 0 0/7px 7px,${c}" ${kamer().jaar === j ? 'disabled' : ''}><b>${j}</b>${tr(p)}<br>${tr(g)}</button>`).join('');
    $('dial').classList.add('show'); SFX.buizen();
    const dicht = v => { if (!v) SFX.nee(); $('dial').classList.remove('show'); $('eras').onclick = $('dialx').onclick = null; res(v); };
    $('eras').onclick = e => { const b = e.target.closest('button'); if (b && !b.disabled) dicht(+b.dataset.j); };
    $('dialx').onclick = () => dicht(null);
  });
}
async function reis(naar) {
  const j = naar || await kiesJaar(); if (!j) return;
  const e = JAREN.find(x => x[0] === j);
  SFX.tijd(); schud(); $('warpt').textContent = j; $('warps').textContent = tr(e[1]) + '. ' + tr(e[2]) + '.'; $('warp').classList.add('on');
  const kap = fragment(j, 1.3);
  await new Promise(res => { const door = () => { clearTimeout(t); $('warp').onclick = null; skip = null; res(); }, t = setTimeout(door, (1.3 + FRAGDUUR) * 1000); skip = $('warp').onclick = () => { kap(); door(); }; });
  await ga(e[4], e[5], async () => { S.dir = 1; drawVera(); $('warp').classList.remove('on'); await wacht(300); });
  if (j === 2026 && raw() && !S.f.terug) { S.f.terug = 1; save(); await terugkeer(); }
}

/* ================= uitvoeren en invoer ================= */
const kies = a => a[Math.floor(Math.random() * a.length)];
const DEF = {
  kijk: n => B(tn('{n}. Verder niks.', hoofdletter(tr(n)))), pak: () => B(kies(['Die blijft hier.', 'Mijn zakken zijn klein en mijn gitaar is groot.', 'Nee. Ik ben muzikant, geen verhuizer.'])),
  praat: () => B('Het zegt niks terug. Net een bassist.'), gebruik: () => B(kies(['Daar komt geen geluid uit.', 'Dat werkt niet.', 'Nee. Zelfs niet op volume elf.'])), geef: () => B('Daar zit niemand op te wachten.')
};
async function run(v, id, item, sp) {
  const n = sp ? sp.n : (ITEMS[id] || {}).n || id;
  if (item) {
    const h = H[`${v} ${item} ${id}`] || H[`${v === 'geef' ? 'gebruik' : 'geef'} ${item} ${id}`];
    if (h) { if (v === 'geef') SFX.geef(); return h(); }
    SFX.nee();
    if (item === 'gitaar') return B(v === 'geef' ? 'Mijn gitaar? Dan geef ik nog eerder een nier.' : 'Ik ga mijn gitaar niet slopen. Pas bij de toegift.');
    return DEF[v](n);
  }
  if (sp) gebaar(v, id); else dingklank(id);
  if (H[`${v} ${id}`]) return H[`${v} ${id}`]();
  if (!sp && v === 'kijk') return B(ITEMS[id].kijk);
  if (v === 'pak' || v === 'gebruik') SFX.nee();
  return DEF[v] ? DEF[v](n) : null;
}
async function lock(fn) {
  busy = true; $('tag').style.display = 'none';
  try { await fn(); } catch (err) { console.error(err); }
  busy = false; setVerb('loop'); save();
}
function onSpot(sp, v) {
  const it = pending; if (v === 'loop' || it) v = doeV(sp);
  if (v === 'geef' && !it) { lock(() => B('Eerst iets uit mijn zakken kiezen.')); return; }
  lock(async () => {
    if (!await walkTo(sp.op[0], sp.op[1])) return;
    if (sp.k) { S.dir = sp.k; drawVera(); }
    if (sp.uit && !it && (v === 'loop' || v === 'gebruik')) { deurklank(sp.id); return ga(sp.uit, sp.in); }
    if (v === 'kijk') S.f['zag_' + sp.id] = 1;
    if (v !== 'loop') await run(v, sp.id, it, sp);
  });
}
function onInv(id, v) {
  if (v === 'loop') v = 'gebruik';
  if (pending) { const it = pending; if (it === id) { pending = null; renderInv(); sentence(); } else lock(() => run(v, id, it)); return; }
  if (v === 'gebruik' || v === 'geef') { pending = id; dingklank(id); renderInv(); sentence(); return; }
  dingklank(id); lock(() => v === 'pak' ? B('Heb ik al.') : v === 'praat' ? B('Ik praat al met een versterker. Ergens ligt een grens.') : B(ITEMS[id].kijk));
}
/* ================= muis en aanraking ================= */
const spotBij = el => { const h = el && el.closest && el.closest('.hs'); return h && plekken().find(x => x.id === h.dataset.id); };
const spotAt = e => spotBij(e.target);
/* muisaanwijzers in inkt */
const CUR = (() => {
  const c = (x, y, inh) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="34" height="34" viewBox="0 0 34 34"><g fill="#efe6d0" stroke="#0b0a0c" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">${inh}</g></svg>`)}") ${x} ${y}, pointer`;
  return { vloer: c(5, 4, '<path d="M4,3 L28,12 Q31,14 28,17 Q24,27 16,29 Q12,30 11,26 Z" fill="#d3202b"/>'), kijk: c(17, 17, '<path d="M2,17 Q17,1 32,17 Q17,33 2,17 Z"/><circle cx="17" cy="17" r="6.5" fill="#d3202b"/><circle cx="17" cy="17" r="2" fill="#0b0a0c"/>'),
    praat: c(9, 30, '<path d="M3,5 H31 V23 H16 L8,31 V23 H3 Z"/><path d="M9,11 H25 M9,17 H20" fill="none"/>'), geef: c(17, 17, '<path d="M4,13 H18 V6 L31,17 L18,28 V21 H4 Z" fill="#ffe23a"/>'),
    pak: c(15, 8, '<path d="M9,31 V22 L3,15 Q3,11 7,13 L10,16 V6 Q12,3 14,6 V4 Q16,1 18,4 V6 Q20,3 22,6 V9 Q25,7 26,10 V22 L23,31 Z"/><path d="M14,6 V15 M18,6 V15 M22,9 V16" fill="none"/>'), gebruik: c(17, 17, '<path d="M20,2 L6,19 H15 L12,32 L28,13 H18 Z" fill="#ffe23a"/>'), loop: c(28, 17, '<path d="M4,3 H18 V31 H4 Z" fill="#8a1626"/><path d="M12,13 H22 V7 L32,17 L22,27 V21 H12 Z"/>') };
})();
/* keuzemenu met alles wat op deze plek kan */
function sluitKeuze() { $('keuze').classList.remove('open'); }
function openKeuze(s, x, y) {
  if (busy) return; pending = null; renderInv(); $('tag').style.display = 'none'; SFX.tik();
  const m = $('keuze'), mens = DLG[s.id], vs = [s.uit && 'loop', 'kijk', (mens || H['praat ' + s.id]) && 'praat', !mens && !s.uit && 'pak', !s.uit && (!mens || s.id === 'bakbeest') && 'gebruik'].filter(Boolean);
  m.innerHTML = `<strong>${hoofdletter(tr(s.n))}</strong><div class="r">${vs.map(v => `<button role="menuitem" data-v="${v}">${tr(v === 'loop' ? 'Ga erheen' : v === 'gebruik' && s.id === 'bakbeest' ? 'Reis' : kaal(VERBT[v]))}</button>`).join('')}</div>`
    + (s.uit ? '' : `<div class="r i">${S.inv.map(i => `<button role="menuitem" data-i="${i}" title="${tr(mens && s.id !== 'bakbeest' ? 'Geef' : 'Gebruik')} ${dnaam(i)}" aria-label="${dnaam(i)}"><svg viewBox="0 0 60 60">${ITEMS[i].ic()}</svg></button>`).join('')}</div>`);
  flushDefs(); m.classList.add('open'); const r = $('scene').getBoundingClientRect();
  m.style.left = Math.max(4, Math.min(r.width - m.offsetWidth - 4, x - r.left - 20)) + 'px'; m.style.top = Math.max(4, Math.min(r.height - m.offsetHeight - 4, y - r.top - 14)) + 'px';
  m.onclick = e => { const b = e.target.closest('button'); if (!b) return; sluitKeuze(); SFX.keuze(); if (b.dataset.i) { verb = 'loop'; pending = b.dataset.i; onSpot(s, 'loop'); } else doeUit(s, b.dataset.v); };
}
function doeUit(s, v) { verb = v; pending = null; onSpot(s, v); }
let stil = 0; /* tot dit tijdstip een klik negeren: hij hoort bij een andere beweging */
$('scene').addEventListener('click', e => {
  if (Date.now() < stil) { stil = 0; return; }
  if ($('keuze').classList.contains('open')) return sluitKeuze();
  if (skip) return skip(); if (busy) return; audio();
  const s = spotAt(e); if (s) return onSpot(s, verb);
  const sv = $('scene'), p = sv.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; const q = p.matrixTransform(sv.getScreenCTM().inverse());
  SFX.tik(); setVerb('loop'); walkTo(q.x, q.y);
});
$('scene').addEventListener('contextmenu', e => { e.preventDefault(); if (skip) return skip(); if (busy) return; audio(); const s = spotAt(e); if (s) openKeuze(s, e.clientX, e.clientY); else { sluitKeuze(); setVerb('loop'); } });
/* ingedrukt houden op een aanraakscherm */
let houd = 0, houdXY = null;
$('scene').addEventListener('pointerdown', e => { if (e.pointerType === 'mouse' || busy) return; const s = spotAt(e), { clientX: x, clientY: y } = e; houdXY = [x, y]; clearTimeout(houd); if (s) houd = setTimeout(() => { stil = Date.now() + 900; openKeuze(s, x, y); }, 480); });
$('scene').addEventListener('pointermove', e => { if (houdXY && Math.hypot(e.clientX - houdXY[0], e.clientY - houdXY[1]) > 12) clearTimeout(houd); });
['pointerup', 'pointercancel'].forEach(n => document.addEventListener(n, () => clearTimeout(houd)));
document.addEventListener('pointerdown', e => { if (!e.target.closest?.('#keuze,#scene')) sluitKeuze(); });
let boven = '';
function wijs1(s, x, y) {
  const tag = $('tag'), open = $('keuze').classList.contains('open'); if (busy || open) s = null;
  if ((s ? s.id : '') !== boven) { boven = s ? s.id : ''; if (s && AC) SFX.zweef(); }
  if (!s) { tag.style.display = 'none'; $('scene').style.cursor = busy ? 'progress' : CUR.vloer; if (!busy) sentence(); return; }
  const v = doeV(s); sentence(s.n, v); tag.textContent = zin(s.n, v); document.querySelectorAll('.hs').forEach(h => { h.style.cursor = pending ? 'none' : CUR[v]; });
  const r = $('stagebox').getBoundingClientRect(); tag.style.display = 'block'; const w = tag.offsetWidth / 2 + 6; tag.style.left = Math.max(w, Math.min(r.width - w - 8, x - r.left)) + 'px'; tag.style.top = Math.max(44, y - r.top - (pending ? 22 : 0)) + 'px';
}
$('scene').addEventListener('mousemove', e => wijs1(spotAt(e), e.clientX, e.clientY));
$('scene').addEventListener('mouseleave', () => { $('tag').style.display = 'none'; });
$('verbs').addEventListener('click', e => { const b = e.target.closest('button'); if (b && !busy) { SFX.tik(); setVerb(b.dataset.v); } });
/* voorwerpen: klikken pakt vast, slepen mag ook, rechtsklik bekijkt */
let sleep = null;
const volg = (x, y) => { $('hand').style.transform = `translate(${x - 27}px,${y - 27}px)`; };
document.addEventListener('pointermove', e => {
  volg(e.clientX, e.clientY); if (!sleep) return;
  if (!sleep.los && Math.hypot(e.clientX - sleep.x, e.clientY - sleep.y) > 9) { sleep.los = true; if (verb !== 'geef') verb = 'loop'; pending = sleep.id; inHand(); dingklank(sleep.id); }
  if (sleep.los) wijs1(spotBij(document.elementFromPoint(e.clientX, e.clientY)), e.clientX, e.clientY);
});
$('inv').addEventListener('pointerdown', e => { const b = e.target.closest('button'); if (b && !busy && e.button === 0) { sleep = { id: b.dataset.i, x: e.clientX, y: e.clientY, los: false }; volg(e.clientX, e.clientY); } });
document.addEventListener('pointerup', e => {
  const d = sleep; sleep = null; if (!d || !d.los) return; stil = Date.now() + 250; $('tag').style.display = 'none';
  const el = document.elementFromPoint(e.clientX, e.clientY), s = spotBij(el), i = el && el.closest && el.closest('#inv button');
  if (s && !busy) onSpot(s, verb); else if (i && i.dataset.i !== d.id && !busy) onInv(i.dataset.i, 'gebruik'); else { pending = null; renderInv(); sentence(); }
});
document.addEventListener('pointercancel', () => { if (sleep && sleep.los) { pending = null; renderInv(); } sleep = null; });
$('inv').addEventListener('click', e => { if (Date.now() < stil) return; const b = e.target.closest('button'); if (b && !busy) { audio(); onInv(b.dataset.i, verb); } });
$('inv').addEventListener('mousemove', e => { if (busy || sleep) return; const b = e.target.closest('button'); $('sentence').textContent = b ? hoofdletter(dnaam(b.dataset.i)) : zin(); });
$('inv').addEventListener('contextmenu', e => { e.preventDefault(); const b = e.target.closest('button'); if (b && !busy) { dingklank(b.dataset.i); lock(() => B(ITEMS[b.dataset.i].kijk)); } });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !busy) { sluitKeuze(); if (pending) setVerb('loop'); } });
$('bhint').addEventListener('click', () => { if (busy) { if (skip) skip(); return; } if (!$('title').classList.contains('show')) { SFX.tik(); lock(() => B(hint())); } });
$('bmenu').addEventListener('click', () => { if (busy) return; $('bcont').hidden = false; $('fin').classList.remove('show'); $('title').classList.add('show'); });
document.addEventListener('keydown', e => { if ((e.key === ' ' || e.key === 'Escape' || e.key === '.') && skip) { e.preventDefault(); skip(); } });
