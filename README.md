# Metaalmoeheid

Een point-and-click-avontuur in graphic-novelstijl over de geschiedenis van harde muziek. Speelbaar in de browser, in het Nederlands, Engels (*Metal Fatigue*), Duits (*Metallermüdung*) en Frans (*Fatigue du métal*).

Gitarist Vera Vonk speelt in 2026 twee verboden noten, veel te hard. De klap scheurt een gat in de tijd en in 1789 verbiedt een Weense kapelmeester het duivelsinterval. Daardoor heeft de blues nooit bestaan, en rock-’n-roll, punk en metal dus ook niet. Met een pratende buizenversterker reist Vera langs Wenen 1789, Mississippi 1954 en Londen 1977 om de muziek weer kapot te maken.

## Spelen

Open `index.html` in een browser. Alles zit in dat ene bestand, ook de lettertypen. Het spel werkt dus zonder internet.

- **Klikken** doet wat het meest logisch is.
- **Rechtsklikken** (of ingedrukt houden op een aanraakscherm) toont alle mogelijkheden.
- **Slepen** gebruikt een voorwerp op iets of iemand.
- **M** zet geluid en muziek uit en weer aan.
- **Vera, wat nu?** geeft een hint.

De taal kies je op het titelscherm. De eerste keer volgt het spel de taal van je browser. Voortgang en instellingen blijven in de browser bewaard.

## Bouwen en testen

Bewerk `index.html` niet rechtstreeks: het wordt gemaakt uit `src/`, `talen/` en `assets/`.

```
python bouw.py
node test/doorloop.js
```

De test speelt het hele spel in alle vier de talen door zonder browser. Hij meldt vastlopers en teksten zonder vertaling. Nodig: Python 3 en Node.js, zonder extra pakketten.

Wijzigingen gaan via een branch en een pull request naar `main`. GitHub draait dan dezelfde test en controleert of `index.html` opnieuw is gebouwd. Zet na het klonen één keer het lokale slot op `main` aan:

```
git config core.hooksPath .githooks
```

| Map of bestand | Inhoud |
|---|---|
| `src/1-head.html` | pagina en opmaak |
| `src/1b-taal.js` | taalkeuze en vertaalfunctie |
| `src/2-art.js` t/m `5-kamers.js` | tekenwerk, figuren en kamers (SVG) |
| `src/5b-geluid.js`, `5c-muziek.js` | geluid en muziek, volledig gemaakt met WebAudio |
| `src/6-motor.js` | besturing, lopen, praten, tijdreizen |
| `src/7-verhaal.js`, `8-puzzels.js` | verhaal, gesprekken, hints en puzzels |
| `talen/*.json` | vertalingen, met de Nederlandse tekst als sleutel |

Wie een Nederlandse tekst wijzigt, past in `talen/` ook de sleutel aan. Zonder vertaling toont het spel de Nederlandse tekst.

## Licentie

Het spel valt onder de [MIT-licentie](LICENSE): je mag het gebruiken, aanpassen en verspreiden als je de licentietekst meelevert. Niet onder die licentie vallen:

- **De logo's** van Metal BC (Metal Business Club) en Stichting No Guts No Glory. Die zijn van die organisaties, ook waar ze in `src/` zijn nagetekend of in `index.html` zijn ingebouwd. Vraag hun toestemming of haal de logo's weg als je het spel of een eigen versie verspreidt.
- **De lettertypen** in `assets/fonts/`, die ook in `index.html` zijn ingebouwd. Special Elite valt onder de Apache-licentie, de andere onder de SIL Open Font License. De teksten staan ernaast.

## Personen en muziek

- De historische muzikanten in het spel zeggen verzonnen teksten. Zij of hun erfgenamen zijn niet bij het spel betrokken.
- Alle muziek is voor het spel gemaakt, behalve de opening van *Eine kleine Nachtmusik* van Mozart (publiek domein).
