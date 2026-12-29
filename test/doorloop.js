/* Speelt het hele spel zonder browser door, in elke taal: alle kamers, plekken, gesprekken en puzzels.
   Meldt vastlopers en teksten zonder vertaling. Gebruik: node test/doorloop.js (na python bouw.py) */
const fs = require('fs'), path = require('path'), vm = require('vm');
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
let js = html.split('<script>')[1].split('</script>')[0];
/* deze teksten zijn in elke taal hetzelfde: namen, merken en klanknabootsingen */
const GELIJK = new Set(`(ommm)|harmonia|77|7 7 ♣|777|$|Duco|Kees|Vera|Ludovica|Mozart|Wolfgang Amadeus Mozart|Ruby Jean|Ruby Jean Calloway|Holloway|Sister Rosetta Tharpe|Robert Johnson|Abe|Disco Dennis|DENNIS|Lemmy|Joey Ramone|Metal BC|Metal BC. In 1789.
Mississippi|Amsterdam|MEMPHIS|Blues|Punk|JUKE|THE GUTTER|DISCO|Ommmmm.|KRRRANG!|BLWEUNG|PSSSSSHT|KRRZZZOWW|RATATATA|KRRRRANNNG!|VWOEM|BONNNG|KRRTSJ`.split(/[|\n]/));
const stub = `
const mk = () => ({ innerHTML: '', textContent: '', style: { setProperty() {} }, hidden: false, dataset: {}, classList: { add() {}, remove() {}, contains() { return false; } }, addEventListener() {}, setAttribute() {}, querySelector: () => mk(), querySelectorAll: () => [], focus() {} });
const els = {}; var document = { getElementById: id => els[id] || (els[id] = mk()), addEventListener() {}, querySelectorAll: () => [], documentElement: {} };
var window = {}, localStorage = { getItem() { return null; }, setItem() {} }, T0 = 0;
var requestAnimationFrame = f => queueMicrotask(() => f(T0 += 100000)), setTimeout = f => { queueMicrotask(f); return 0; }, clearTimeout = () => {}, setInterval = () => 0, clearInterval = () => {};
var getComputedStyle = () => ({ fontSize: '16px' }); var LOG = [], MIS = new Set(), SAMEN = new Set();`;
const proef = fs.readFileSync(path.join(__dirname, 'route.js'), 'utf8');
js = js.replace('function say(', 'let say = function say(').replace("const tr = s => (WOORDEN[taal] || {})[s] ?? s;", "const tr = s => { if (taal !== 'nl' && !(s in WOORDEN[taal])) MIS.add(s); return (WOORDEN[taal] || {})[s] ?? s; };");
js = js.replace('const tn = (s, n) => tr(s).replace(\'{n}\', n);', 'const tn = (s, n) => { const r = tr(s).replace(\'{n}\', n); SAMEN.add(r); return r; };');
js = stub + js.slice(0, js.trimEnd().lastIndexOf('}')) + proef + '\n}\n';
(async () => {
  let mis = 0;
  for (const taal of ['nl', 'en', 'de', 'fr']) {
    const uit = await new Promise((klaar, fout) => vm.runInNewContext(js, { TAAL: taal, KLAAR: klaar, FOUT: fout, queueMicrotask, console, encodeURIComponent, navigator: { languages: [taal] } })).catch(e => e);
    if (uit instanceof Error || !uit.gewonnen) { console.log(`FOUT ${taal}:`, uit.stack || uit); mis++; continue; }
    const gaten = uit.mis.filter(t => t && !GELIJK.has(t) && !uit.vertaald.has(t)); if (gaten.length) { mis++; console.log(`ONVERTAALD ${taal} (${gaten.length}):`, gaten); }
    console.log(`${taal}: uitgespeeld, ${uit.regels} regels gesproken, ${gaten.length} zonder vertaling`);
  }
  process.exit(mis ? 1 : 0);
})();
