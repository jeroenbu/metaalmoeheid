/* ================= hints ================= */
function hint() {
  const s = S.f;
  if (!s.ampOn) return has('buis') ? 'Die radiobuis past vast in Bakbeest.' : has('stemsleutel') ? 'De radio op de plank zit dicht met vierkante schroefjes. Ik heb iets met een vierkant gat.' : 'In een oude radio zitten buizen. Voor de schroefjes heb ik een stemsleutel nodig. Er ligt er een bij Duco op de grond.';
  if (s.gig) {
    if (S.kamer !== 'oefenhok' && S.kamer !== 'plein') return 'Terug naar 2026. Eens zien wat er van Duco geworden is.';
    if (s.won) return 'Alles is weer kapot zoals het hoort.';
    if (!has('kabel') && !s.kabelIn) return 'Ik moet Bakbeest aansluiten op de zuil boven. Duco heeft vast een kabel.';
    if (!s.paneelOpen) return 'De zuil op het plein heeft een paneel met vierkante schroefjes.';
    if (!s.kabelIn) return 'Kabel in het open paneel van de zuil.';
    return 'Alles zit vast. Gitaar in Bakbeest. Nu.';
  }
  if (!s.gezien_hofkapel) return 'Bakbeest werkt. Het begon in 1789, dus daar begin ik ook.';
  if (!s.storm) {
    if (!has('sonate') && !s.sonate) return !s.ludo ? 'De kopiiste in de hofkapel kijkt alsof ze ergens op broedt. Eens met haar praten.' : !s.stemt ? 'Glad verlaat zijn lessenaar alleen voor een vals klavecimbel. Stempennen zijn vierkant.' : 'Glad is druk met stemmen. De lade van zijn lessenaar!';
    if (!s.mozartOk) return 'Notenkraker drukt alleen met een aanbeveling. Er staat een componist met een reputatie bij hem in de steeg.';
    if (!s.inktOp) return 'Mozart heeft getekend. Nu de sonate naar Notenkraker.';
    if (has('spuitbus')) return 'Zwarte verf is ook inkt. Naar Notenkraker!';
    if (has('pruik')) return 'Kever, in de achterstraat van Londen 1977, wil iets deftigs. Ik heb een pruik.';
    return s.gezien_londen ? 'Kever ruilt zijn spuitbus voor iets deftigs. Glad heeft een reservepruik, en hij is even bezig.' : 'Notenkraker heeft zwarte inkt nodig. Waar spoten ze alles zwart? Londen, 1977.';
  }
  if (!s.plaatOpname) {
    if (!s.blad) return 'De gedrukte sonate kan de wereld over zijn gereisd. In 1954 is er een pandjeshuis bij het kruispunt. Abe wil iets wat hij nog nooit gezien heeft.';
    if (!s.blauw) return 'Ruby Jean leest geen noten. Sister Rosetta aan de bar wel.';
    if (!s.fuzz) return has('speld') ? 'Een prikje in dat brave versterkertje van Ruby.' : 'Ruby’s speaker moet kapot. Iets kleins en scherps. Nora in 1977 hangt er vol mee.';
  }
  if (!s.plaat) return 'Als er een plaat van Ruby bestaat, dan staat hij in 1977 in een bak bij Platen-Pete. En ik heb een dollar uit 1954.';
  if (!s.lemmy) return 'Dennis wijkt alleen van zijn draaitafel voor contant geld. Lemmy’s gokkast zit er vol mee, achter een vierkant slotje.';
  return 'Dennis raapt kwartjes. Plaat op de draaitafel!';
}

/* ================= puzzels en reacties ================= */
const spoor = async (k, ...r) => { await toneel(...r); if (!S.f[k]) { S.f[k] = 1; await B(tn('Dat is spoor {n} van 3.', ['mbcA', 'mbcB', 'mbcC'].filter(x => S.f[x]).length)); } };
const gek = (...r) => () => toneel(...r);
const H = {
  /* Bakbeest, overal */
  'kijk bakbeest': () => B(S.f.ampOn ? 'Bakbeest. Honderd watt, vier speakers, één mening. Op zijn grille plakt een sticker van Metal BC.' : 'Bakbeest. Zijn eindbuis is zwart geblakerd. Op zijn grille plakt een sticker van Metal BC.'),
  'praat bakbeest': () => DLG.bakbeest(),
  'gebruik bakbeest': () => S.f.ampOn ? reis() : toneel('bakbeest', 'Ik kan praten en lekken. Voor tijdreizen heb ik een nieuwe buis nodig.'),
  'pak bakbeest': gek('vera', 'Vierenvijftig kilo. Ik heb hem ooit een trap op gedragen. Ik heb het er nog steeds over met mijn therapeut.'),
  'gebruik buis bakbeest': async () => { drop('buis'); SFX.buizen(); zet('ampOn'); schud(); klank('VWOEM', '#ff8a3a'); await wacht(900); await toneel('bakbeest', 'Aaah. Warm glas. Ik proef 1956.', 'bakbeest', 'Gebruik mij en draai aan de tijdknop. Ik sta in elk jaar waar het bijna luid werd.'); },
  'gebruik gitaar bakbeest': () => ({
    oefenhok: () => S.f.won ? toneel('bakbeest', 'Toegift? Mijn buizen huilen van geluk.').then(() => { SFX.finale(); schud(); klank('KRRRANG!'); }) : S.f.kabelIn ? finale() : raw() ? toneel('bakbeest', 'Nu hoort alleen deze kelder ons. Ik wil de hele stad.') : toneel('bakbeest', S.f.ampOn ? 'Niet hier, niet nu. Zo zijn we in deze ellende beland.' : 'Zonder buis ben ik een nachtkastje.'),
    hofkapel: gek('bakbeest', 'Als Glad dit hoort, verbiedt hij ook elektriciteit. En die moeten ze nog uitvinden.'),
    juke: gek('vera', 'Nee. Als ik het voorspeel, is het van mij. Het moet van Ruby zijn.'), club: gek('vera', 'Nora moet het zelf doen. Punk met een voorbeeld is gewoon huiswerk.')
  })[S.kamer](),
  /* 2026: oefenhok */
  'kijk posters': gek('vera', '"Zachte Harp". "Panfluit 9, voor bij de lift". Er bestaan dus ook Panfluit 1 tot en met 8.'),
  'kijk plekmuur': gek('vera', 'Een lichte rechthoek. Hier hing iets. Iets belangrijks.', 'vera', 'Het voelt alsof ik iemand iets beloofd heb en niet meer weet wie.'),
  'kijk radio': () => B(S.f.radioOpen ? 'De achterkant hangt open. Sorry, opa van Duco.' : 'Een radio uit de jaren vijftig, met echte buizen. De achterkant zit dicht met vierkante schroefjes.'),
  'pak radio': gek('vera', 'Ik heb niet de radio nodig, maar wat erin zit.'), 'gebruik radio': gek('vera', 'Panfluit. Volgende zender: panfluit. Volgende zender: iemand die over panfluit praat.'),
  'gebruik stemsleutel radio': async () => { if (S.f.radioOpen) return B('Die heb ik al leeggeroofd.'); SFX.schroef(); await V('Vier vierkante schroefjes. Vier kwartslagen. De achterkant klapt open.'); S.f.radioOpen = 1; give('buis'); renderKamer(); await B('Een gave buis. Hij is nog lauw. Van wie, wil ik niet weten.'); },
  'kijk drumstel': () => B(raw() ? 'Duco’s drumstel. Op het basdrumvel staat No Guts No Glory. Daar spelen we vanavond voor.' : 'Onder dat laken staat een drumstel. Iemand heeft er "Niet storen" op gehangen. Dat is het treurigste wat ik ooit zag.'),
  'pak drumstel': gek('duco', 'Niet het laken optillen. Daaronder zit onrust.'), 'gebruik drumstel': () => raw() ? toneel('duco', 'Eén gitarist per kruk. En jij bent hem niet.') : H['pak drumstel'](),
  'kijk duco': () => B(raw() ? 'Duco. Mouwloos, bezweet en gelukkig. Op zijn vest zit een M met een bliksem.' : 'Duco. In lila. Hij glimlacht alsof iemand hem heeft opgevouwen.'), 'praat duco': () => DLG.duco(),
  'kijk gong': () => B(raw() ? 'Hij heeft hem ingedeukt. Mooi.' : 'Een gong. Eén slag per kwartier, volgens de gebruiksaanwijzing.'), 'gebruik gong': async () => { SFX.gong(); klank('BONNNG', '#e8c05a'); await wacht(900); await say('duco', raw() ? 'Die telde ik niet in!' : 'Dat was te vroeg. Nu moet ik opnieuw beginnen met ontspannen.'); },
  'kijk stemsleutel': gek('vera', 'Een stemsleutel. In een wereld zonder drummers ligt die zomaar op de grond.'), 'pak stemsleutel': async () => { S.f.stemsleutel = 1; give('stemsleutel'); renderKamer(); await B('Vierkant gat. Je weet nooit wat je ermee opendraait.'); },
  /* 2026: plein */
  'kijk etalage': gek('vera', 'De Glad Store. Oortjes die alles wegfilteren behalve oortjesreclame.'), 'kijk billboard': gek('vera', 'Augustina Glad. Nazaat van de Kapelmeester. Zelfde neus, groter budget.'),
  'kijk banier': gek('vera', 'De banier van No Guts No Glory. Hij hangt er weer. Alsof hij nooit weg is geweest.'),
  'kijk kees': () => B(['Kees. Hij speelt panfluit met de blik van een gijzelaar.', 'Kees. Hij heeft nu een viool. En wenkbrauwen.', 'Kees met een gitaar. Zijn ogen staan alsof hij iets heeft meegemaakt.', 'Kees met een hanenkam. Dit gaat goed.'][niveau()]), 'praat kees': () => DLG.kees(),
  'kijk zuil': gek('vera', 'Een Harmonia-zuil. Strijkt elk geluid in de stad glad. Onderin zit een paneel.'), 'praat zuil': gek('augustina', 'Uw stem is zojuist verzacht. Graag gedaan.'), 'gebruik gitaar zuil': gek('vera', 'Met mijn blote gitaar maak ik geen indruk op een zuil van vier meter. Ik heb Bakbeest nodig.'),
  'kijk paneel': () => B(S.f.kabelIn ? 'De kabel zit vast. Vijftig meter slecht idee.' : S.f.paneelOpen ? 'Draden en een grote ingang. LINE IN. Wat attent.' : 'Een onderhoudspaneel met een bliksempje en vier vierkante schroefjes.'), 'gebruik paneel': gek('vera', 'Met mijn nagels gaat dat niet lukken.'),
  'gebruik stemsleutel paneel': async () => { if (S.f.paneelOpen) return B('Het is al open.'); SFX.schroef(); zet('paneelOpen'); await B(raw() ? 'Open. En daar zit een ingang. Nu de kabel nog.' : 'Open. Er zit een ingang in. Als ik ooit iets heb om erin te steken, weet ik je te vinden.'); },
  'gebruik kabel paneel': async () => { if (!S.f.paneelOpen) return B('Het paneel zit nog dicht. Vier vierkante schroefjes.'); drop('kabel'); SFX.plug(); zet('kabelIn'); klank('KLIK', '#6affe8'); await toneel('augustina', 'Onbekend apparaat gevonden. Is het een panfluit?', 'vera', 'Ja hoor.', 'vera', 'Nu naar beneden. Gitaar in Bakbeest.'); },
  /* 1789: hofkapel */
  'kijk glad': () => B(S.f.storm ? 'Hij kookt. Er komt poeder uit zijn oren.' : 'Kapelmeester Augustin Glad. Een man als een liniaal.'), 'praat glad': () => DLG.glad(),
  'kijk ludovica': gek('vera', 'Inkt aan haar vingers en onweer in haar ogen. Die zou nu in een band zitten.'), 'praat ludovica': () => DLG.ludovica(),
  'geef sonate ludovica': gek('ludovica', 'Je hebt haar! Niet aan mij geven, hij fouilleert me. Naar Notenkraker, in de steeg. Rennen!'),
  'kijk lessenaar': () => B(S.f.sonate ? 'De lade staat open en is leeg.' : 'Een lessenaar met een lade. Er steekt een hoekje papier uit.'),
  'pak lessenaar': async () => { if (S.f.sonate) return B('Leeg.'); if (!stemt()) return toneel('glad', 'HANDEN! Van! Mijn! Lade!'); S.f.sonate = 1; give('sonate'); renderKamer(); await B('"Sonate in Storm, L. Storm." Ze heeft in de kantlijn bliksems getekend. Ik hou van haar.'); }, 'gebruik lessenaar': () => H['pak lessenaar'](),
  'kijk klavecimbel': gek('vera', 'Een klavecimbel. De snaren zitten op vierkante stempennen. Interessant.'), 'gebruik klavecimbel': async () => { await say('glad', 'Die A was zuiver. Uw houding niet. Wegwezen.'); }, 'gebruik gitaar klavecimbel': gek('bakbeest', 'Eerst binnenkomen, dan slopen.'),
  'gebruik stemsleutel klavecimbel': () => S.f.stemt ? B('Die heeft genoeg geleden.') : gestemd(),
  'kijk pruik': () => B(S.f.pruik ? 'Een kale bol. Hij kijkt opgelucht.' : 'De reservepruik van Glad. Drie pond paardenhaar en eigendunk.'), 'pak pruik': async () => { if (S.f.pruik) return B('Die is al onderweg naar een betere toekomst.'); if (!S.f.stemt) return toneel('glad', 'Dat is mijn RESERVEPRUIK, geen buffet!'); S.f.pruik = 1; give('pruik'); renderKamer(); await B('Hebbes. Iets zegt me dat er iemand is die hier heel blij van wordt.'); },
  'kijk musici': gek('vera', 'Een viool en een cello. Ze spelen al uren hetzelfde. In hun ogen brandt geen licht meer.'), 'praat musici': gek('v', 'De cellist knippert twee keer. Dat betekent: help.'), 'kijk decreet': gek('vera', '"Verboden: het duivelsinterval, alsmede bewegen met de voet." Ondertekend: A. Glad.'), 'pak decreet': gek('vera', 'Over een paar dagen is het vanzelf kachelpapier. Als ik mijn werk doe.'), 'kijk raam': gek('vera', 'Wenen bij maanlicht. Nog geen enkele parkeergarage.'),
  /* 1789: steeg */
  'kijk mozart': gek('vera', 'Wolfgang Amadeus Mozart. Klein, blut en hij heeft de leukste lach van de achttiende eeuw.'), 'praat mozart': () => DLG.mozart(),
  'geef sonate mozart': async () => { if (S.f.mozartOk) return toneel('mozart', 'Ik heb al getekend. Een tweede keer kost geld.'); await toneel('mozart', 'Laat eens zien. Hm. Hm! HA!', 'mozart', 'Maat dertien. Dat MAG helemaal niet! Wat een heerlijk kreng! Wie is dit?', 'vera', 'Ludovica Storm. Ze kopieert menuetten.', 'mozart', 'Zonde van de inkt. Geef hier. "Wie dit niet mooi vindt, heeft gelijk en moet het nog eens horen. W.A. Mozart."'); S.f.mozartOk = 1; save(); await B('Een aanbeveling van Mozart. Beter dan een playlist.'); },
  'geef gitaar mozart': gek('mozart', 'Wat een onzinnige luit. Waar haal je er zo een?'), 'geef dollar mozart': gek('mozart', 'Verleidelijk, maar mijn schuldeisers nemen geen buitenlands geld.'),
  'kijk noten': gek('vera', 'Meester Notenkraker. Drukker, ondernemer en wandelende inktvlek.'), 'praat noten': () => DLG.noten(),
  'geef sonate noten': async () => { if (!S.f.mozartOk) return toneel('noten', 'L. Storm? Nooit van gehoord. Breng me een aanbeveling van iemand met een reputatie en ik druk hem.', 'vera', 'Iemand met een reputatie. In deze steeg.'); drop('sonate'); S.f.inktOp = 1; save(); await toneel('noten', 'Een aanbeveling van MOZART? Op een verboden stuk? Daar koop ik een tweede huis van!', 'noten', 'Alleen... mijn inkt is op. Glad heeft de hele voorraad laten verdunnen tot beige.', 'vera', 'Zwart dus. Heel erg zwart. Ik weet wel een jaar waar ze daarvan houden.'); if (has('spuitbus')) await B('Sterker nog, ik heb het al bij me.'); },
  'geef spuitbus noten': () => S.f.inktOp ? gedrukt() : toneel('noten', 'Prachtig zwart. Maar ik heb nog niets om te drukken.'),
  'kijk drukkerij': () => B(S.f.storm ? 'De pers draait zo hard dat het pand meeswingt.' : 'Een drukpers. Hij staat stil en ruikt naar ambitie.'), 'kijk lantaarn': gek('vera', 'Een straatlantaarn op olie. Flikkert precies in vierkwartsmaat.'), 'kijk fles': gek('vera', 'Mozarts kantoor.'), 'pak fles': gek('mozart', 'Dat is mijn inspiratie, juffrouw.'),
  'kijk embleem': () => spoor('mbcA', 'vera', 'Een gevelsteen. Een M, met een bliksem in het hart. Wacht even. Die zit ook op mijn shirt.', 'vera', 'Metal BC. In 1789.'),
  'kijk affiches': () => B(S.f.storm ? 'STORM. Overal STORM. Dit is de eerste flyercampagne uit de geschiedenis.' : '"Verboden te plakken, te fluiten en te swingen." Dat laatste woord bestaat nog niet eens.'),
  /* 1954: juke joint */
  'kijk ruby': gek('vera', 'Ruby Jean Calloway. Haar vingers willen iets wat haar versterker niet durft.'), 'praat ruby': () => DLG.ruby(),
  'geef bladmuziek ruby': gek('ruby', 'Stippen op een hek. Ik lees geen noten, schat. Maar Rosetta daar aan de bar wel.'), 'kijk rosetta': gek('vera', 'Sister Rosetta Tharpe. Avondjurk, elektrische gitaar. Zonder haar geen van ons.'), 'praat rosetta': () => DLG.rosetta(),
  'geef bladmuziek rosetta': async () => { await toneel('rosetta', 'Wenen, 1789. "Storm". Eens kijken wat dat kind te zeggen had.'); SFX.storm(); await wacht(900); await toneel('rosetta', 'Oh. Oh, dat is geen storm. Dat is een BEKENTENIS. Ruby! Tussen je vier en je vijf. Leun erop en laat niet los!', 'ruby', 'Daar... DAAR is hij. Hij zat er de hele tijd. Het is alsof hij blauw is.'); drop('bladmuziek'); zet('blauw'); if (S.f.fuzz) return opname(); await toneel('ruby', 'Maar hoor nou. Dit versterkertje maakt er een wiegenliedje van.'); },
  'kijk speaker': () => B(S.f.fuzz ? 'Een scheur in de conus. Het mooiste gaatje uit de muziekgeschiedenis.' : 'Een keurig versterkertje van vijf watt. "Net 5W". Er moet iets kapot aan.'), 'gebruik speaker': gek('ruby', 'Er zit één knop op en die staat al open.'), 'gebruik gitaar speaker': gek('vera', 'Een gitaar erdoorheen rammen is overdreven. Een klein gaatje is genoeg.'),
  'gebruik speld speaker': async () => { await V('Vera prikt de veiligheidsspeld uit 1977 dwars door de speaker uit 1954.'); drop('speld'); SFX.prik(); zet('fuzz'); klank('KRRTSJ', '#ffd23a'); await wacht(900); await toneel('ruby', 'Je hebt mijn versterker VERMOORD! ...Wacht. Speel dat eens terug.'); if (S.f.blauw) return opname(); await toneel('ruby', 'Smerig. Ik vind het geweldig. Had ik nu die noot nog.'); },
  'kijk holloway': gek('vera', 'Holloway. Hij luistert met zijn hele voorhoofd.'), 'praat holloway': () => DLG.holloway(), 'kijk opname': gek('vera', 'Hij snijdt het geluid rechtstreeks in een schijf. Eén kans, geen edits. Op een briefje staat "NIET BRAAF".'), 'gebruik opname': gek('holloway', 'Afblijven. Ik druk pas als het pijn doet.'),
  'kijk jukebox': gek('vera', 'Veertig platen. Allemaal over maneschijn.'), 'gebruik jukebox': async () => { SFX.menuet(); await wacht(1200); await B('Een foxtrot. In Mississippi. Dit is echt een kapotte tijdlijn.'); }, 'kijk bar': gek('vera', 'Iemand met een hoed die nergens op reageert. Elke bar heeft er eentje.'), 'praat bar': gek('v', 'De hoed knikt. Meer krijg je niet.'), 'kijk bord': gek('vera', 'IJskoud bier, vijfentwintig cent. Dit jaar bevalt me.'),
  /* 1954: kruispunt */
  'kijk zwavel': gek('vera', 'Wit pak, rode ogen, geen schaduw. Wel een visitekaartje, zo te zien.'), 'praat zwavel': () => DLG.zwavel(), 'geef telefoon zwavel': gek('zwavel', 'Zo’n ding? Daar heb ik er al miljarden zielen mee.'), 'geef gitaar zwavel': gek('zwavel', 'Stemmen kan ik hem wel. Dat is mijn vaste openingszet.', 'vera', 'Afblijven.'),
  'kijk johnson': gek('vera', 'Robert Johnson. Doorschijnend, in streepjespak, met de langste vingers die ik ooit zag.'), 'praat johnson': () => DLG.johnson(), 'pak johnson': gek('vera', 'Mijn hand gaat door hem heen. Koud, en in E.'),
  'kijk abe': gek('vera', 'Abe. Hij heeft alles al gezien en het meeste gekocht.'), 'praat abe': () => DLG.abe(),
  'kijk uitstal': () => B(S.f.storm && !S.f.blad ? 'Tussen de banjo’s hangt een vergeeld vel. STORM. Wenen, 1789. Het heeft de reis gehaald!' : 'Een banjo zonder snaren en een lampenkap. Niks voor mij.'), 'pak uitstal': gek('abe', 'Kijken is gratis. Pakken is ruilen.'),
  'geef telefoon abe': async () => { if (!S.f.storm) return toneel('abe', 'Een zwart spiegeltje dat licht geeft. Mooi! Maar wat wil je ervoor? Een banjo?', 'vera', 'Nog niets wat hier ligt. Nog niet.'); await toneel('abe', 'Een spiegel waar licht uit komt. En er staat... "opslag bijna vol". Poëzie!', 'abe', 'Neem dat Europese vel maar mee. Het zoemt toch alleen maar.'); drop('telefoon'); S.f.blad = 1; give('bladmuziek'); renderKamer(); await B('Eén telefoon met één procent. Beste deal sinds de uitvinding van de kruising.'); }, 'geef telefoon uitstal': () => H['geef telefoon abe'](),
  'kijk wegwijzer': gek('vera', '"Memphis" de ene kant op, "Nergens" de andere. Ik heb op beide plekken gespeeld.'), 'kijk hond': gek('vera', 'Hij slaapt op de tel.'), 'praat hond': gek('vera', 'Brave hond.', 'v', 'De hond gromt in A mineur.'), 'pak hond': gek('abe', 'Alles is te ruil. Behalve hij.'), 'kijk zon': gek('vera', 'Zo’n zonsondergang zet je op een platenhoes.'),
  /* 1977: club */
  'kijk nora': gek('vera', 'Nora Nagel. Tartan broek, haar als een ongeluk. Ze houdt haar gitaar vast als een breekijzer.'), 'praat nora': () => DLG.nora(), 'geef plaat nora': gek('nora', '1954? Ik wil het horen. Hard. Dennis heeft de enige draaitafel.'), 'geef pruik nora': gek('nora', 'Geef die aan Kever, buiten. Hij spaart dingen om te beledigen.'),
  'kijk band': gek('vera', 'Bas en drums. Op het basdrumvel staat "SPIJK". Meer paste niet.'), 'praat band': gek('v', 'De drummer haalt zijn schouders op. Strak in de maat, dat wel.'),
  'kijk dennis': () => B(S.f.gig ? 'Dennis zit vol veiligheidsspelden. Hij is nog nooit zo gelukkig geweest.' : 'Disco Dennis. Paarse bril, open boord en het zelfvertrouwen van een man zonder publiek.'), 'praat dennis': () => DLG.dennis(), 'geef plaat dennis': () => H['gebruik plaat draaitafel'](), 'geef dollar dennis': gek('dennis', 'Eén munt? Daar kom ik mijn hokje niet voor uit, schat. Het moet rinkelen.'),
  'kijk draaitafel': () => B(S.f.gig ? 'De plaat van Ruby Jean draait nog. De naald rookt.' : 'Twee draaitafels. Links draait disco, rechts draait ook disco.'), 'gebruik draaitafel': () => S.f.gig ? B('Laat maar draaien.') : S.f.lemmy ? B('Vrij baan. Nu nog een plaat die de moeite waard is.') : toneel('dennis', 'Vingers weg, schat.'),
  'gebruik plaat draaitafel': () => S.f.lemmy ? optreden() : toneel('dennis', 'Niemand zet hier een plaat op behalve Dennis!', 'vera', 'Hij moet daar weg. Wat zei hij ook weer? Alleen voor contant geld.'),
  'kijk lemmy': gek('vera', 'Lemmy. Hoed, patroongordel, bakkebaarden. Als er een standbeeld van herrie bestond, was het dit.'), 'praat lemmy': () => DLG.lemmy(),
  'kijk gokkast': () => B(S.f.lemmy ? 'Drie zevens. Leeg.' : 'Een gokkast, tot de rand vol kwartjes. Aan de zijkant zit een vierkant slotje.'), 'gebruik gokkast': gek('lemmy', 'Aansluiten achter mij. Ik ben al sinds dinsdag bijna klaar.'), 'geef dollar gokkast': gek('vera', 'Mijn enige loon ooit? Nee.'),
  'gebruik stemsleutel gokkast': async () => { if (S.f.lemmy) return B('Leeg is leeg.'); SFX.schroef(); await V('De stemsleutel past. Natuurlijk past hij.'); SFX.munt(); klank('RINKELDEKINKEL', '#ffd23a'); zet('lemmy'); await wacht(1200); await toneel('lemmy', 'Nou. Dat werd tijd.', 'dennis', 'KWARTJES! Er liggen KWARTJES op de grond! Dat zijn MIJN kwartjes!', 'vera', 'En weg is de bewaker van de draaitafel.'); },
  'kijk discobal': gek('vera', 'Hij hangt aan een heel dun touwtje. Ik geef hem hooguit één gitaarsolo.'), 'pak discobal': gek('dennis', 'Alles in deze club mag stuk, behalve de bal!'), 'kijk flyers': gek('vera', '"NEE". "NU". "WEG". Punk is ook gewoon heel goede copywriting.'),
  'kijk mbcflyer': () => spoor('mbcB', 'vera', 'Een zwarte flyer. "Vanavond, achterdeur, drie keer kloppen." En eronder: Metal BC.', 'vera', 'Zakendoen in 1977 begon blijkbaar bij de achterdeur.'),
  /* 1977: straat */
  'kijk kever': () => B(S.f.kever ? 'Kever met een pruik van tweehonderd jaar oud en een hanenkam er dwars doorheen. Geschiedenis!' : 'Kever. Groene hanenkam, laatste spuitbus.'), 'praat kever': () => DLG.kever(),
  'geef pruik kever': async () => { await toneel('kever', 'Is dat... een ECHTE? Met POEDER?', 'vera', 'Van een echte kapelmeester. Hij wilde hem niet missen.', 'kever', 'Dit is het mooiste wat iemand ooit voor me gestolen heeft. Hier. Mijn laatste zwarte.'); drop('pruik'); S.f.kever = 1; give('spuitbus'); renderKamer(); },
  'kijk muur': gek('vera', 'HERRIE IS VRIJ. Daar valt niets aan toe te voegen.'), 'gebruik spuitbus muur': gek('kever', 'Eén kunstenaar per muur!'), 'kijk tag': () => spoor('mbcC', 'vera', 'Een klein tekentje, onderaan de muur. Een M met een bliksem.', 'vera', 'Ze zijn overal. Of beter gezegd: altijd.'),
  'kijk vuilnis': gek('vera', 'Vuilniszakken. In 1977 is dit een kledinglijn.'), 'pak vuilnis': gek('vera', 'Ik heb al een jas.'), 'kijk cel': gek('vera', 'Een telefooncel. Iemand heeft er een heel liefdesleven in gekrast.'), 'gebruik cel': gek('v', 'Vera draait haar eigen nummer uit 2026.', 'vera', 'In gesprek. Met wie dan?'),
  'kijk joey': gek('vera', 'Joey Ramone. Twee meter leer en haar. Er zit ergens een gezicht in.'), 'praat joey': () => DLG.joey(), 'geef telefoon joey': gek('joey', 'Heeft geen draaischijf.'),
  'kijk pete': gek('vera', 'Platen-Pete. Hij aait een hoes. Ik oordeel niet.'), 'praat pete': () => DLG.pete(),
  'kijk bak': () => B(S.f.plaat ? 'Orgelmuziek, disco, orgeldisco.' : S.f.plaatOpname ? 'Tussen de orgelmuziek: Ruby Jean Calloway, "Kapotte Speaker Blues", 1954. Hij bestaat! Vijftig pence.' : 'Orgelmuziek, disco, orgeldisco. Niks met tanden.'), 'pak bak': () => S.f.plaatOpname && !S.f.plaat ? toneel('pete', 'Vijftig pence, schat. Het is een winkel.') : H['kijk bak'](),
  'geef dollar pete': async () => { await toneel('pete', 'Een zilveren dollar uit 1954? In deze staat? Glimt alsof je hem gisteren kreeg.', 'vera', 'Eergisteren.', 'pete', 'Neem die plaat mee. Neem voor mijn part de regen mee.'); drop('dollar'); S.f.plaat = 1; give('plaat'); renderKamer(); }, 'geef dollar bak': () => H['geef dollar pete'](), 'geef plaat pete': gek('pete', 'Terugbrengen kan niet. Ik ben emotioneel verdergegaan.')
};
