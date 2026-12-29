/* ================= taal: de Nederlandse tekst is de sleutel, talen/*.json levert de vertaling ================= */
const TALEN = { nl: 'Nederlands', en: 'English', de: 'Deutsch', fr: 'Français' }, WOORDEN = @@TALEN@@;
const TAALKEUS = 'metaalmoeheid-taal';
let taal = (() => {
  let t = null; try { t = localStorage.getItem(TAALKEUS); } catch (e) {}
  if (TALEN[t]) return t;
  const n = typeof navigator === 'undefined' ? [] : navigator.languages || [navigator.language || ''];
  return n.map(x => x.slice(0, 2).toLowerCase()).find(x => TALEN[x]) || 'en';
})();
const tr = s => (WOORDEN[taal] || {})[s] ?? s;
const tn = (s, n) => tr(s).replace('{n}', n);
const hoofdletter = s => s[0].toUpperCase() + s.slice(1);
/* vaste teksten in de pagina: data-t vertaalt de inhoud, data-ta het aria-label */
function paginaTaal() {
  document.documentElement.lang = taal; document.title = tr('Metaalmoeheid');
  document.querySelectorAll('[data-t]').forEach(e => { e.nl ??= e.innerHTML; e.innerHTML = tr(e.nl); });
  document.querySelectorAll('[data-ta]').forEach(e => e.setAttribute('aria-label', tr(e.dataset.ta)));
  document.getElementById('talen').innerHTML = Object.entries(TALEN).map(([k, n]) => `<button class="btn" data-taal="${k}" lang="${k}" aria-label="${n}" aria-pressed="${k === taal}"><span>${n}</span></button>`).join('');
}
