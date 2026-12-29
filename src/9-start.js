/* ================= start ================= */
function speel() { $('title').classList.remove('show'); renderKamer(); renderVerbs(); renderInv(); sentence(); if (!S.f.intro) lock(intro); }
$('bnew').onclick = () => { podium = false; S = fresh(); save(); audio(); speel(); };
function zetTaal(t) {
  taal = t; try { localStorage.setItem(TAALKEUS, t); } catch (e) {}
  paginaTaal(); geluidKnoppen(); renderVerbs(); renderInv(); sentence(); if ($('title').classList.contains('show')) omslag(); else renderKamer();
}
$('talen').onclick = e => { const b = e.target.closest('button'); if (!b) return; SFX.tik(); zetTaal(b.dataset.taal); $('talen').querySelector(`[data-taal=${taal}]`).focus(); };
$('bcont').onclick = () => { audio(); speel(); };
function boot(data) {
  paginaTaal(); geluidKnoppen();
  const s = data && data.kamer && KAMERS[data.kamer] ? data : loadSaved();
  if (s && KAMERS[s.kamer]) { S = Object.assign(fresh(), s); $('bcont').hidden = false; }
  renderKamer(); renderVerbs(); renderInv(); sentence();
  if ($('title').classList.contains('show')) omslag();
}
/* omslag: Vera op het kruispunt */
function omslag() { const o = S; S = { ...fresh(), kamer: 'kruispunt', x: 690, y: 462, dir: -1 }; renderKamer(); $('loc').textContent = ''; S = o; }
window.claude?.hot?.snapshot?.(() => S);
if (window.claude?.hot?.ready) window.claude.hot.ready(d => boot(d)); else boot(window.claude?.hot?.data ?? null);
}
</script>
</body>
</html>
