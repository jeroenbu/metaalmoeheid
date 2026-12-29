/* ================= voorwerpen ================= */
const blaadje = (c, inner) => rot(-6, 30, 30, `<rect x="16" y="9" width="34" height="46" fill="${K}" opacity=".4"/>` + R(12, 6, 34, 46, c, 2.4) + inner);
const balk = y => times(4, i => L(`M16,${y + i * 3} H42`, .9)) + C(21, y + 7, 2.2, K, 0) + L(`M23,${y + 7} v-8`, 1.4) + C(33, y + 4, 2.2, K, 0) + L(`M35,${y + 4} v-8`, 1.4);
const flits = (x, y, s) => SH(`M${x},${y} l${-7 * s},${10 * s} h${5 * s} l${-4 * s},${10 * s} l${10 * s},${-12 * s} h${-5 * s} l${4 * s},${-8 * s} z`);
const ITEMS = {
  gitaar: { n: 'gitaar', kijk: 'Mijn gitaar. Wit, puntig en overal illegaal in dit nieuwe tijdperk.', ic: () => giet(24, 38, -45, 'v', '#fff', .42) },
  telefoon: { n: 'telefoon', kijk: 'Eén procent batterij en een gebarsten scherm. Als spiegeltje doet hij het nog prima.', ic: () => rot(12, 30, 30, R(17, 5, 26, 50, '#19171c', 2.6, 5) + R(21, 11, 18, 36, '#4a7a9a', 1.6) + L('M22,18 L31,28 L26,34 L38,44 M31,28 L39,22', 1.6, '#fff') + T(30, 27, 0, '')) },
  stemsleutel: { n: 'stemsleutel', kijk: 'Een stemsleutel voor drums. Vierkant gat, past op alles met een vierkant kopje.', ic: () => P('M8,12 L52,12 L52,22 L36,22 L36,52 L24,52 L24,22 L8,22 Z', '#b9bcc8', 2.6) + SH('M8,12 H20 V22 H8 Z M24,22 H29 V52 H24 Z', .85) + R(27, 44, 7, 8, K, 0) },
  buis: { n: 'radiobuis', kijk: 'Een buis uit opa’s radio. Glas, draad en een gloeiend hartje. Net een ouderwetse romanticus.', ic: () => P('M18,46 V18 Q18,5 30,5 Q42,5 42,18 V46 Z', '#f2d9a8', 2.6) + R(24, 18, 12, 24, '#5a5660', 2) + L('M27,18 V12 M33,18 V12', 1.6) + R(16, 45, 28, 9, K, 1) + L('M21,54 v4 M27,54 v4 M33,54 v4 M39,54 v4', 2) + glow(30, 30, 20, '#ff7a1a', 1) },
  sonate: { n: 'Storm-sonate', kijk: () => S.f.mozartOk ? 'De Storm-sonate, met een aanbeveling van Mozart in de kantlijn. En een inktvlek die ook van Mozart is.' : 'De Storm-sonate van Ludovica Storm. In maat dertien staan mijn twee noten. Daar heeft ze het papier bijna doorboord.', ic: () => blaadje('#f0e4c4', balk(13) + balk(28) + flits(36, 34, .8) + (f().mozartOk ? L('M16,46 q4,-6 7,0 q4,-5 8,0', 1.8, '#c2272d') : '')) },
  pruik: { n: 'pruik', kijk: 'De reservepruik van Kapelmeester Glad. Ruikt naar poeder en vooroordelen.', ic: () => `<g transform="translate(26,36) scale(.86)">${pruikHaar('#fff')}</g>` },
  spuitbus: { n: 'spuitbus', kijk: 'Zwarte verf. Er zit nog genoeg in voor een klein schandaal.', ic: () => R(19, 18, 22, 37, '#19171c', 2.6, 3) + P('M21,18 L25,11 H35 L39,18 Z', '#b9bcc8', 2) + R(27, 4, 7, 7, '#d3202b', 1.8) + R(19, 28, 22, 12, '#ffe23a', 1.6) + L('M24,4 l-10,-2 M24,7 l-12,2', 1.6) },
  speld: { n: 'veiligheidsspeld', kijk: 'Van Nora gekregen. Houdt broeken bij elkaar en maatschappijen uit elkaar.', ic: () => L('M12,42 L46,14 M14,50 L50,22', 6) + L('M12,42 L46,14 M14,50 L50,22', 2.6, '#c9ced8') + C(12, 47, 6, 'none', 5) + C(12, 47, 6, 'none', 0) + P('M42,8 L56,14 L54,28 L46,24 Z', '#c9ced8', 2.4) },
  bladmuziek: { n: 'bladmuziek', kijk: 'De Storm-sonate, gedrukt in Wenen. Honderdvijfenzestig jaar onderweg geweest om hier te belanden.', ic: () => blaadje('#dcc48c', T(29, 19, 10, 'STORM') + flits(32, 21, .9) + balk(38)) },
  dollar: { n: 'zilveren dollar', kijk: 'Mijn loon als producer. Eén dollar. Dat is nog steeds meer dan streaming.', ic: () => C(30, 30, 22, '#cfd3dc', 2.8) + C(30, 30, 17, 'none', 1.6) + SH('M30,8 A22,22 0 0 0 14,45 A26,26 0 0 1 30,8 Z', .8) + T(32, 41, 28, '$') },
  plaat: { n: 'plaat van Ruby Jean', kijk: 'Ruby Jean Calloway, "Kapotte Speaker Blues". De groeven zijn grijsgedraaid. Iemand hield hier heel veel van.', ic: () => C(30, 30, 25, '#19171c', 2.6) + C(30, 30, 19, 'none', 1) + C(30, 30, 14, 'none', 1) + L('M14,20 A20,20 0 0 1 24,11 M46,40 A20,20 0 0 1 36,49', 2.4, '#8d8899') + C(30, 30, 9, '#ff8a1a', 2) + C(30, 30, 2, K, 0) },
  kabel: { n: 'kabel van vijftig meter', kijk: 'Duco kocht hem ooit "voor als ik op het plein wil spelen". Vandaag dus.', ic: () => times(3, i => `<ellipse cx="29" cy="32" rx="${23 - i * 6}" ry="${20 - i * 6}" fill="none" stroke="${K}" stroke-width="5.5"/><ellipse cx="29" cy="32" rx="${23 - i * 6}" ry="${20 - i * 6}" fill="none" stroke="#d3202b" stroke-width="2.2"/>`) + L('M46,46 L55,54', 7) + L('M50,50 L56,55', 3, '#cfd3dc') }
};
Object.values(ITEMS).forEach(i => { if (typeof i.kijk === 'function') Object.defineProperty(i, 'kijk', { get: i.kijk }); });

/* ================= scènes ================= */
async function intro() {
  schud(); klank('KRRRANG!'); SFX.klap(); await wacht(1500);
  await toneel('v', 'Amsterdam, 2026. Een kelder onder een kraakpand. Tien seconden geleden was dit de luidste plek van de stad.',
    'vera', 'Au. Mijn oren. Mijn hoofd. Waarom is de muur MINTGROEN?',
    'duco', 'Ommmmm.', 'vera', 'Duco? Waar is je drumstel? Waarom draag je lila?',
    'bakbeest', 'Hij hoort je niet, Vera. Hij is in balans.', 'vera', 'Mijn versterker praat.',
    'bakbeest', 'Je speelde een tritonus op volume elf. Het duivelsinterval. Mijn eindbuis klapte en er scheurde een gat in de tijd.',
    'bakbeest', 'Jouw noot vloog naar Wenen, 1789, recht in het oor van Kapelmeester Augustin Glad. Absoluut gehoor. Absoluut geen humor.',
    'bakbeest', 'Hij verbood die twee noten in heel Europa. En zonder die twee noten geen blues. Zonder blues geen rock-’n-roll. Zonder rock geen punk...',
    'vera', '...en geen metal.', 'bakbeest', 'Wel elf albums met panfluit.', 'vera', 'Hoe draaien we dit terug?',
    'bakbeest', 'Ik kan erheen. Maar niet zonder nieuwe buis. Zoek er een.');
  zet('intro');
}
async function gestemd() {
  await V('Vera zet de stemsleutel op de stempennen en geeft de A een klein, gemeen kwartslagje.');
  SFX.vals(); klank('BLWEUNG', '#9fc4ff'); await wacht(900);
  await toneel('glad', 'WAT? WAS? DAT? Die A! Die A is ZIEK!', 'glad', 'Niemand raakt iets aan! Niemand ademt! Dit moet ik zelf herstellen!');
  zet('stemt'); await toneel('v', 'De Kapelmeester stort zich op het klavecimbel. Zijn lessenaar is voor het eerst in elf jaar onbewaakt.', 'vera', 'Zijn pruik trouwens ook.');
}
async function gedrukt() {
  drop('spuitbus'); SFX.spuit(); klank('PSSSSSHT', '#fff');
  await toneel('noten', 'Heilige Gutenberg! Inkt uit een kanonnetje!', 'noten', 'Zwarter dan het hart van een belastinginner. Duizend stuks! Nog vannacht!');
  zet('storm'); schud(); SFX.storm(); klank('STORM!', '#ffd87a'); await wacht(1100);
  await toneel('v', 'Voor zonsopgang hangt de sonate aan elke muur. Tegen de middag fluit de bakker haar. Het decreet is nog precies één ding waard: kachelpapier.',
    'glad', 'WIE FLUIT DAAR? IK HOOR IEMAND SWINGEN!', 'vera', 'Eén noot terug in de wereld. Eens kijken hoe ver papier kan reizen in honderdvijfenzestig jaar.');
}
async function opname() {
  await toneel('ruby', 'Kapotte speaker. Kapotte noot. Eens horen wat die twee tegen elkaar te zeggen hebben.');
  schud(); SFX.blues(); klank('KRRZZZOWW', '#ff9a3a'); await wacht(1700);
  await toneel('v', 'Het licht flikkert. Iemand laat een glas vallen en raapt het niet op.', 'rosetta', 'Halleluja. En dat bedoel ik zoals het klinkt.',
    'holloway', 'STOP! Nee, niet stoppen! NOOIT stoppen! De machine loopt!', 'holloway', 'Drie minuten en vier seconden. Ik noem hem "Kapotte Speaker Blues".', 'holloway', 'En jij, met die broek: producersloon. Eén zilveren dollar.');
  give('dollar'); zet('plaatOpname');
  await toneel('ruby', 'Wie ben jij eigenlijk?', 'vera', 'Een fan. Een heel vroege.');
}
async function optreden() {
  await toneel('v', 'Vera laat de naald zakken. Eerst alleen gekraak. Dan 1954.');
  SFX.blues(); schud(); klank('KRRZZZOWW', '#ff9a3a'); await wacht(1700);
  await toneel('nora', 'Wat. Is. DAT.', 'vera', 'Een vrouw, een kapotte speaker en geen toestemming.', 'nora', 'Dat zijn wij. Alleen langzamer. SPIJKERS! STEKKERS ERIN!', 'nora', 'EENTWEEDRIEVIER!');
  drop('plaat'); zet('gig'); schud(); SFX.punk(); klank('RATATATA', '#ff4a9a'); await wacht(1900);
  await toneel('v', 'Drie akkoorden, anderhalve minuut, geen refrein. De discobal overleeft de eerste maat niet.', 'dennis', 'Het is afschuwelijk! Het is geen muziek! Doe het NOG EEN KEER!',
    'lemmy', 'Mooi. Nu nog harder.', 'bakbeest', 'Vera. Voel je dat? 2026 begint te trillen. Tijd om naar huis te gaan.');
}
async function terugkeer() {
  await toneel('duco', 'VERA! Waar zat je? We moeten zo op!', 'vera', 'Duco! Je draagt mouwloos! Je bent weer JIJ!', 'duco', 'Wie zou ik anders zijn?',
    'vera', 'Een man met een gong.', 'duco', 'Vanavond spelen we voor No Guts No Glory. Dat was je toch niet vergeten?',
    'vera', 'De lege plek op de muur... Dát was het. Nee. Nooit meer.',
    'bakbeest', 'Eén probleem. Boven staat nog steeds een Harmonia-zuil. Die strijkt alles glad wat jullie spelen. Niemand zal jullie horen.', 'vera', 'Dan spelen we dóór die zuil.');
}
async function finale() {
  busy = true;
  await toneel('bakbeest', 'Kabel vast. Buis warm. Ik sta op elf.', 'duco', 'Hoe beginnen we?', 'vera', S.f.joey ? 'Zoals Joey zei. Tot vier tellen en nergens spijt van hebben.' : 'Tot vier tellen en nergens spijt van hebben.', 'duco', 'EEN! TWEE! DRIE! VIER!');
  SFX.aftel(); await wacht(1080); schud(); SFX.finale(); klank('KRRRRANNNG!', '#ff3a30'); await wacht(1500); schud(); await wacht(1700); podium = true; klankwereld();
  await V('Een sonate uit Wenen. Een kapotte speaker uit Mississippi. Drie akkoorden uit een Londense kelder. Alles tegelijk, vijftig meter kabel omhoog, elke zuil van de stad in.');
  await ga('plein', [560, 452]); klank('BOEM', '#6affe8'); schud(); SFX.borst(); SFX.juich();
  await toneel('augustina', 'Hier Glad Audio. Wij ontvangen een... wat ís dat? Heeft het RANDJES?', 'vera', 'Dat, mevrouw Glad, heet metal.',
    'augustina', 'Het is lomp! Het is lelijk! Mijn voet beweegt! WAAROM BEWEEGT MIJN VOET?', 'kees', 'DIT IS GEEN PANFLUIT!',
    'v', 'Op het plein gaat één vuist de lucht in. Dan tien. Dan tel je ze niet meer.', 'v', 'En achteraan, waar de rook het dikst is, staan een paar figuren die er eigenlijk niet kunnen zijn. Een hoed. Een aureool van haar. Twee vingers omhoog.', 'vera', 'Deze is voor jullie. En voor iedereen die vanavond wat extra herrie kan gebruiken.');
  S.f.won = 1; podium = false; save(); SFX.juich(); toonEinde();
}
function toonEinde() {
  const n = ['mbcA', 'mbcB', 'mbcC'].filter(k => S.f[k]).length;
  const kaart = [['1789', 'De Storm-sonate wordt het meest verboden succes van Europa. In Bonn koopt een zekere Ludwig een exemplaar en speelt het te hard. Glad kweekt voortaan tulpen, op volgorde van hoogte.'],
    ['1954', 'Ruby Jean neemt nog negen platen op en laat nooit een speaker repareren. Overal prikken jonge gitaristen gaten in hun versterker. Fabrikanten begrijpen er niets van.'],
    ['1977', 'De Roestige Spijkers splijten na elf optredens uit elkaar. Iedereen die erbij was, begint zelf een band. Dennis draagt driehonderd veiligheidsspelden en komt geen vliegveld meer op.'],
    ['2026', 'De zuilen spelen weer van alles, ook panfluit, maar nu vervormd. Het optreden voor No Guts No Glory loopt drie uur uit. Because living is more than being alive.']];
  $('fin').innerHTML = `<h3>${tr('De muziek is weer kapot')}</h3><div class="cards">${kaart.map(([j, t]) => `<div class="card"><b>${j}</b>${tr(t)}</div>`).join('')}</div>
    <p style="max-width:640px;margin:0 0 8px;font:400 13px/1.4 'Special Elite',monospace;color:#ece3cf">${n === 3 ? tr('Je vond alle drie de sporen van Metal BC. Ze waren er altijd al.') : tn('Sporen van Metal BC gevonden: {n} van de 3. Iemand laat al sinds 1789 een M met een bliksem achter.', n)}</p>
    <div style="display:flex;gap:26px;align-items:center;justify-content:center;margin-bottom:8px"><img src="${NG_W}" alt="${tr('Stichting No Guts No Glory')}" style="height:72px"><svg viewBox="0 0 210 42" width="180" height="36" role="img" aria-label="Metal BC">${mbc(2, 1, 204, '#e4e4e2')}</svg></div>
    <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center"><button class="btn big" id="bagain">${tr('Opnieuw')}</button><button class="btn" id="bstay">${tr('Nog even rondkijken')}</button></div>`;
  $('fin').classList.add('show');
  $('bagain').onclick = () => { $('fin').classList.remove('show'); podium = false; S = fresh(); save(); speel(); };
  $('bstay').onclick = () => $('fin').classList.remove('show');
}
const ENTER = {
  plein: () => toneel('v', 'Boven de kelder begint de nieuwe wereld. Uit de zuil komt panfluit. Uit de volgende zuil ook.', 'kees', 'Welkom op het plein. Geniet u al rustig genoeg?'),
  hofkapel: async () => { SFX.menuet(); await toneel('v', 'Wenen, 1789. Vier maten menuet, en dan nog eens dezelfde vier.', 'glad', 'Opnieuw! Met minder gevoel!', 'vera', 'Dat is hem. De man die mijn noot hoorde.', 'bakbeest', 'Ik sta achter het gordijn. Als iemand iets vraagt, ben ik een ladekast.'); },
  wenen: () => toneel('vera', 'Paardenvijgen, kaarsvet en... is dat MOZART?', 'mozart', 'Dat hangt ervan af. Krijgt u nog geld van me?'),
  juke: () => toneel('v', 'Mississippi, 1954. Buiten kookt de lucht. Binnen speelt iemand heel netjes gitaar.', 'holloway', 'Prachtig, juffrouw. Keurig. Ik val bijna in slaap.', 'ruby', 'Ik ook, meneer. Er ontbreekt iets. Ik weet alleen niet wat.'),
  kruispunt: () => toneel('v', 'Waar twee wegen kruisen kun je alles ruilen. Behalve terug.', 'zwavel', 'Goedenavond, juffrouw. Wat een heerlijk verdorven gitaar.'),
  club: () => toneel('v', 'Londen, 1977. Zweet, bier en een discobal die niemand besteld heeft.', 'dennis', 'En DANSEN! Iedereen danst!', 'vera', 'Niemand danst.', 'nora', 'Niemand heeft reden.'),
  londen: () => toneel('v', 'Buiten regent het zoals het alleen in Londen regent: persoonlijk.', 'joey', 'Hé.')
};

/* ================= gesprekken ================= */
const DOEI = { t: 'Ik moet weer door.', eind: 1 };
const DLG = {
  bakbeest: () => gesprek(() => [
    { t: 'Wat is het duivelsinterval precies?', d: ['bakbeest', 'Twee noten met drie hele tonen ertussen. De tritonus. Diabolus in musica, noemden ze hem. Hij klinkt alsof er iets achter de deur staat.', 'bakbeest', 'Vroeger was hij hooguit onbeleefd. Pas door jou en Glad is hij echt verboden.'] },
    { t: 'Leer me iets over vervorming.', d: ['bakbeest', 'In onze eigen tijdlijn? Pure pech. In 1951 namen ze in Memphis "Rocket 88" op met een beschadigde versterker. Hij was stuk. Hij klonk beter.', 'bakbeest', 'Daarna gingen mensen het expres doen. Potloden in de speaker. Scheermesjes. Ik heb er nachtmerries van.'] },
    { t: 'En hoe werd het zo zwaar?', d: ['bakbeest', 'Birmingham, jaren zestig. Tony Iommi verliest in een fabriek twee vingertoppen. Hij smelt zelf dopjes van een plastic fles en legt slappere snaren op.', 'bakbeest', 'Iedereen zei dat hij moest stoppen. In plaats daarvan kreeg je heavy metal.'] },
    { t: 'Wat zit er voor sticker op je?', d: async () => { await toneel('bakbeest', 'Metal BC. De Metal Business Club. Overdag een pak, ’s avonds een pit.', 'bakbeest', 'Let op die M met de bliksem. Ik zweer je dat ik hem vaker ben tegengekomen dan logisch is.'); } },
    { t: 'Wat moet ik nu doen?', d: async () => say('bakbeest', hint()) }, DOEI]),
  duco: () => gesprek(() => raw() ? [
    { t: 'Vertel nog eens over vanavond.', d: ['duco', 'No Guts No Glory. Een stichting die bijzondere belevenissen regelt voor mensen met kanker en hun naasten. Vaak met muziek.', 'duco', 'Dus geen gepruts vanavond. Vanavond tellen we.'] },
    !has('kabel') && !S.f.kabelIn && { t: 'Heb jij een heel lange kabel?', d: async () => { await toneel('duco', 'Vijftig meter! Gekocht voor als we ooit op het plein zouden spelen. Jij zei dat het weggegooid geld was.', 'vera', 'Ik neem alles terug.', 'duco', 'Eén kant zit al in Bakbeest. De andere kant is jouw probleem.'); give('kabel'); } },
    { t: 'Wie heeft die heiligen op de muur geschilderd?', d: ['duco', 'Jij. Vorig jaar. Ozzy, Dio en Cliff Burton. Je huilde bij het haar.', 'vera', 'Dat was verf in mijn oog.'] }, DOEI
  ] : [
    { t: 'Duco, je bent drummer!', d: ['duco', 'Ik ben gongist. Gecertificeerd door Glad Audio. Eén slag per kwartier.', 'vera', 'Je deed er vroeger vierhonderd per minuut.', 'duco', 'Dat klinkt als iets waarvoor je naar de dokter gaat.'] },
    { t: 'Zegt het woord "metal" je iets?', d: ['duco', 'Daar maken ze trappen van.'] },
    { t: 'Van wie is die oude radio?', d: ['duco', 'Van mijn opa. Er zitten nog echte buizen in. De achterkant zit dicht met vierkante schroefjes. Heel rustgevend, vierkant.'] }, DOEI]),
  kees: () => gesprek(() => [
    { t: 'Wat speel je?', d: () => toneel(...[['kees', 'Panfluit. Glad Audio betaalt alleen panfluit. Ik droom in panfluit, Vera.', 'vera', 'Hoe weet jij mijn naam?', 'kees', 'Weet ik niet. Zit er een liedje in mij dat jou kent?'],
      ['kees', 'De Storm-sonate! Mijn oma speelde die al. In maat dertien zit iets waar je tanden van gaan jeuken.'], ['kees', 'Een ouwe blues. Over een kapotte speaker. Eén akkoord en toch ben je drie minuten later iemand anders.'],
      ['kees', 'WEET IK NIET! MAAR HET GAAT SNEL!']][niveau()]) },
    { t: 'Wat is dat voor zuil?', d: ['kees', 'Harmonia. Staat op elk plein. Ze luistert mee en strijkt alles glad wat ruw klinkt.', 'kees', 'Onderhoud gaat via dat paneeltje. Vierkante schroeven. Heeft geen mens gereedschap voor.'] }, DOEI]),
  glad: () => S.f.storm ? toneel('glad', 'Ze FLUITEN het! De bakker! De bisschop! Mijn EIGEN MOEDER!', 'vera', 'Het is ook best pakkend.') : stemt() ? toneel('glad', 'STIL! Ik hoor een A die een kwart komma te laag hangt! Dit duurt UREN!') : gesprek(() => [
    { t: 'Waarom dat decreet?', d: ['glad', 'Gisteravond sneed er een klank door mijn slaapkamer. Twee noten. Vals, gemeen, ongewassen...', 'glad', '...en mijn voet bewóóg. Zonder toestemming. Nooit meer.'] },
    { t: 'Wat zit er in die lade?', d: ['glad', 'In beslag genomen smeerlapperij. Ik wijk niet van deze lessenaar.', 'glad', 'Tenzij het klavecimbel vals staat. Dan moet ik wel. Ik heb absoluut gehoor. Het is een vloek, en ik ben er dol op.'] },
    { t: 'Mooie pruik.', d: ['glad', 'Dit is de doordeweekse. De reservepruik staat daar. Aankijken mag.'] }, DOEI]),
  ludovica: () => gesprek(() => [
    { t: 'Wie ben jij?', d: ['ludovica', 'Ludovica Storm. Kopiiste. Ik schrijf tweehonderd menuetten per week over. Ze zijn allemaal hetzelfde menuet.'] },
    !S.f.storm && { t: 'Schrijf je zelf ook?', d: async () => { await toneel('ludovica', 'Zachtjes, ja. Een sonate over onweer. Met die twee noten erin. Glad heeft haar afgepakt. Ze ligt in zijn lade.', 'ludovica', 'Wie haar terughaalt, moet haar laten drukken. Bij Notenkraker, in de steeg. Eén vel kan hij verbranden. Duizend niet.'); S.f.ludo = 1; } },
    S.f.storm && { t: 'Hoe voelt het?', d: ['ludovica', 'Alsof ik mijn hele leven heb gefluisterd en iemand eindelijk het raam openzet.', 'vera', 'Wacht maar tot je een versterker hoort.', 'ludovica', 'Een wat?', 'vera', 'Een ladekast.'] },
    { t: 'Hoe houd je het hier uit?', d: ['ludovica', 'Ik laat in elk menuet één fout zitten. Niemand heeft het ooit gemerkt. Dat zegt alles over de menuetten.'] }, DOEI]),
  noten: () => gesprek(() => [
    { t: 'Wat drukt u zoal?', d: ['noten', 'Alles wat verkoopt. Menuetten, gebeden en pamfletten waarvan ik nooit gehoord heb.'] },
    !S.f.storm && { t: 'Drukt u ook verboden muziek?', d: ['noten', 'Verboden verkoopt drie keer zo goed. Maar een ónbekende naam verkoopt niet. Ik wil een aanbeveling. Van iemand met een reputatie.', 'vera', 'Een goede reputatie?', 'noten', 'Een reputatie.'] },
    S.f.inktOp && !S.f.storm && { t: 'Nog steeds geen inkt?', d: ['noten', 'Geen druppel. Zwart moet het zijn. Zo zwart dat de muur er bang van wordt.'] },
    { t: 'Wat is dat teken in uw gevelsteen?', d: ['noten', 'Dat zat er al toen mijn grootvader het pand kocht. Een poort met een bliksem. Wij denken: een smid.', 'vera', 'Zoiets, ja.'] }, DOEI]),
  mozart: () => gesprek(() => [
    { t: 'U bent echt Mozart.', d: ['mozart', 'Iemand moet het doen. Het betaalt slecht en de helft van de zaal praat erdoorheen.'] },
    { t: 'Wat vindt u van het decreet?', d: ['mozart', 'Vier jaar terug begon ik een strijkkwartet met een opening zo wrang dat men dacht dat de drukker gek was geworden.', 'mozart', 'Lelijk is een kleur, juffrouw. Glad schildert alleen met beige.'] },
    { t: 'Hoe krijg je Glad van zijn plek?', d: ['mozart', 'Een valse snaar. Hij kan er niet van slapen. Wij hebben ooit een heel weekend gewonnen met één slappe A.', 'mozart', 'Klavecimbels hebben van die vierkante stempennen. Ik zeg verder niets.'] },
    S.f.storm && { t: 'De sonate is overal.', d: ['mozart', 'Ik hoorde haar vanochtend door drie straten heen. Dat is me zelf maar een keer of vierhonderd gelukt.'] }, DOEI]),
  ruby: () => gesprek(() => [
    !S.f.plaatOpname && { t: 'Wat ontbreekt er volgens jou?', d: ['ruby', 'Een noot. Hij zit ergens tussen de vier en de vijf. Ik schuif eroverheen en elke keer kijken mensen me aan alsof ik iets breek.', 'ruby', 'En dit versterkertje maakt alles braaf. Je kunt erdoorheen vloeken en het klinkt als een kerstkaart.'] },
    S.f.fuzz && !S.f.blauw && { t: 'Hoe bevalt de kapotte speaker?', d: ['ruby', 'Smerig. Ik hou ervan. Maar mijn nette liedjes klinken nu als nette liedjes met griep. Ik heb die noot nodig.'] },
    S.f.blauw && !S.f.fuzz && { t: 'Dus je hebt de noot.', d: ['ruby', 'De noot wel. Maar hij hoort te scheuren en dit kastje strijkt hem glad. Iemand moet er een gat in maken.'] },
    S.f.plaatOpname && { t: 'Dat was ongelooflijk.', d: ['ruby', 'Dat was een kapotte speaker en een slecht humeur. Stel je voor wat er gebeurt als ik uitgeslapen ben.'] },
    { t: 'Wie is die vrouw aan de bar?', d: ['ruby', 'Dat is Sister Rosetta Tharpe, schat. Zij speelde elektrische gitaar in de kerk toen de rest nog tamboerijn deed. En ze leest noten als de krant.'] }, DOEI]),
  rosetta: () => gesprek(() => [
    { t: 'Mevrouw Tharpe. U bent mijn held.', d: ['rosetta', 'Dan heb je smaak. Ga rechtop staan als je dat zegt.', 'vera', 'Bij ons noemen ze u de peetmoeder van de rock-’n-roll.', 'rosetta', 'Ik weet niet wat dat is, maar ik wil de rechten.'] },
    { t: 'Hoe kreeg u de kerk zover?', d: ['rosetta', 'Ik vroeg het niet. Ik zette hem harder. God heeft uitstekende oren.'] },
    !S.f.blauw && { t: 'Kunt u Ruby helpen?', d: ['rosetta', 'Ze zoekt een noot die uit de wereld is verdwenen. Vind hem op papier en ik lees hem haar voor.'] },
    S.f.plaatOpname && { t: 'Wat vond u van de opname?', d: ['rosetta', 'Dat meisje heeft net de deur ingetrapt die ik al op een kier had.'] }, DOEI]),
  holloway: () => gesprek(() => [
    { t: 'Wat zoekt u hier?', d: ['holloway', 'Een geluid dat nog niemand heeft. Ik heb tweeduizend mijl gereden en veertig keer hetzelfde liedje opgenomen.'] },
    !S.f.plaatOpname && { t: 'Neem Ruby Jean op!', d: ['holloway', 'Ze is goed. Ze is keurig. Keurig ligt al in de winkel. Als het rauw wordt, druk ik op de knop.'] },
    S.f.plaatOpname && { t: 'Komt de plaat uit?', d: ['holloway', 'Driehonderd stuks. Misschien vindt iemand er over twintig jaar nog eentje in een bak.', 'vera', 'Drieëntwintig.', 'holloway', 'Wat?', 'vera', 'Niks.'] }, DOEI]),
  zwavel: () => gesprek(() => [
    { t: 'Bent u wie ik denk dat u bent?', d: ['zwavel', 'Ik ben in de muziek. Contracten. Kleine lettertjes. U begrijpt het genre.'] },
    { t: 'Wat kost een beetje talent?', d: ['zwavel', 'Eén ziel. Licht gebruikt mag ook.', 'vera', 'Die heb ik al verpand aan een drummer.', 'zwavel', 'Gecondoleerd.'] },
    { t: 'Kent u het duivelsinterval?', d: () => S.f.storm ? toneel('zwavel', 'Eindelijk! Een sonate uit Wenen, in de etalage van Abe. Honderdvijfenzestig jaar wacht ik al op mijn naamsvermelding.') : toneel('zwavel', 'Er is iets naar mij vernoemd? En ik weet er níéts van? Dan heeft iemand in het verleden zitten knoeien. Wenen, zo te ruiken.') }, DOEI]),
  johnson: () => gesprek(() => [
    { t: 'Robert Johnson? U bent dood.', d: ['johnson', 'Zestien jaar al. Het tempo ligt laag, maar de akoestiek is goed.'] },
    { t: 'Heeft u hier uw ziel verkocht?', d: ['johnson', 'Dat vertellen ze. Weet je wat ik deed? Een jaar lang elke nacht oefenen. Op een kerkhof, want daar klaagt niemand.', 'zwavel', 'Hij verpest altijd mijn verkooppraatje.'] },
    !S.f.plaatOpname && { t: 'Hoe help ik Ruby Jean?', d: ['johnson', 'Zij heeft de handen al. Ze mist de noot en ze mist het vuil. Die noot is van papier. Het vuil komt van iets kleins en scherps.'] },
    S.f.plaatOpname && { t: 'Heeft u het gehoord?', d: ['johnson', 'Kind, ze hoorden het tot onder de grond. Ik ken er een paar die weer rechtop zitten.'] }, DOEI]),
  abe: () => gesprek(() => [
    { t: 'Wat heeft u te koop?', d: () => S.f.storm && !S.f.blad ? toneel('abe', 'Een banjo zonder snaren en een vel muziek uit Europa. Lag al in de zaak toen ik hem kocht. Ze zeggen dat het papier zoemt als het onweert.') : toneel('abe', 'Een banjo zonder snaren, een trompet zonder adem en een kunstgebit zonder verleden.') },
    { t: 'Neemt u ook ruilhandel?', d: ['abe', 'Liever dan geld. Breng me iets wat ik nog nooit gezien heb. En ik heb een glazen oog gezien met een kompas erin.'] },
    { t: 'Bijt de hond?', d: ['abe', 'Alleen drummers.'] }, DOEI]),
  nora: () => S.f.gig ? toneel('nora', 'KAN NIET PRATEN! SPEEL! KOM ERBIJ!') : gesprek(() => [
    { t: 'Jullie zijn een band?', d: ['nora', 'De Roestige Spijkers. We hebben haar, haast en een hekel aan alles. Alleen geen geluid. Als we spelen, klinkt het als schoolzwemmen.'] },
    !S.f.speld && { t: 'Mag ik een van die veiligheidsspelden?', d: async () => { await toneel('nora', 'Pak maar. Ze zijn scherper dan ons repertoire.'); S.f.speld = 1; give('speld'); } },
    { t: 'Waarom speel je dan niet?', d: ['nora', 'Dennis geeft ons het podium pas als er iemand gaat dansen. En ik weet niet hoe het moet klinken. Ik weet alleen dat het nog niet bestaat.'] },
    { t: 'Je hebt maar drie akkoorden nodig.', d: ['nora', 'DRIE? Wat ben jij, een orkest?'] }, DOEI]),
  dennis: () => S.f.gig ? toneel('dennis', 'IK HEB EEN SPELD DOOR MIJN OOR! IK VOEL ALLES!') : S.f.lemmy ? toneel('dennis', 'Kwartjes! Overal kwartjes! Niemand komt aan mijn draaitafel! ...Zevenentwintig, achtentwintig...') : gesprek(() => [
    { t: 'Waarom draait u disco in deze kelder?', d: ['dennis', 'Omdat ik een discobal heb, schat. Je begint met wat je hebt.'] },
    { t: 'Mag ik een plaat opzetten?', d: ['dennis', 'Niemand raakt mijn draaitafel aan. Ik wijk niet van deze plek. Alleen voor contant geld.'] },
    { t: 'Laat de Spijkers spelen.', d: ['dennis', 'Dat is geen muziek, dat is een klacht met een snoer eraan. Laat me eerst horen dat het ergens vandaan komt.'] }, DOEI]),
  lemmy: () => gesprek(() => [
    { t: 'Jij bent Lemmy.', d: ['lemmy', 'Weet ik. Staat op mijn rekeningen.'] },
    !S.f.lemmy && { t: 'Win je een beetje?', d: ['lemmy', 'Dit kreng eet al sinds dinsdag mijn kwartjes. Er zit een vierkant slotje aan de zijkant. Als dat openging, werd ik een gelukkig man.', 'lemmy', 'En Dennis ook. Die ruikt een gevallen kwartje door een betonnen muur.'] },
    S.f.lemmy && { t: 'Tevreden?', d: ['lemmy', 'Rijk en nog steeds dorstig. Ik sta bij je in het krijt, meid.'] },
    { t: 'Is dit punk of metal?', d: ['lemmy', 'Het is rock-’n-roll. De rest is voor mensen met een etiketteermachine.'] },
    { t: 'Heb je advies voor een gitarist?', d: ['lemmy', 'Als ze zeggen dat het te hard is, zijn ze te oud of jij staat te zacht.'] }, DOEI]),
  kever: () => gesprek(() => [
    { t: 'Mooi werk.', d: ['kever', 'HERRIE IS VRIJ. Er had VRIJHEID moeten staan, maar toen kwam de politie.'] },
    !S.f.kever && { t: 'Mag ik die spuitbus?', d: ['kever', 'Mijn laatste zwarte? Alleen voor iets waarmee ik de complete adel voor schut zet. Iets écht deftigs.'] },
    S.f.kever && { t: 'Staat je goed.', d: ['kever', 'Ik ben Lodewijk de Zoveelste en ik heb SCHIJT aan de belasting.'] },
    { t: 'Ken jij dat teken daar op de muur?', d: ['kever', 'Die M? Niet van mij. Stond er al. Hij komt terug als je hem overschildert. Respect.'] }, DOEI]),
  joey: () => gesprek(() => [
    { t: 'Joey Ramone. Wauw.', d: ['joey', 'Ja. Ik wacht op een telefoontje. Of op een taxi. Een van de twee.'] },
    { t: 'Hoe begin je een nummer?', d: async () => { await toneel('joey', 'Tot vier tellen.', 'vera', 'En dan?', 'joey', 'Dan is het al bijna afgelopen.', 'vera', 'Dat is misschien het beste muziekadvies ooit.'); S.f.joey = 1; } },
    { t: 'Die band binnen heeft hulp nodig.', d: ['joey', 'Zeg dat ze minder moeten oefenen en vaker moeten spelen. En als het fout gaat: sneller.'] }, DOEI]),
  pete: () => gesprek(() => [
    { t: 'Heb je iets rauws?', d: () => S.f.plaatOpname ? toneel('pete', 'In de bak, tussen de orgelmuziek. Een Amerikaantje uit 1954. Ruby Jean nog wat. Klinkt alsof de versterker in brand staat.') : toneel('pete', 'Alles in de bak is zacht. Iedereen klaagt, niemand weet waarover.') },
    { t: 'Doe je ook korting?', d: ['pete', 'Vijftig pence is al de prijs waarbij ik huil. Maar voor een mooie oude munt word ik week.'] }, DOEI])
};
