# Procesnoter – Ruben og Bobby redesign (tema 5)

Noter til præsentationen 17. december. Skrevet ud fra arbejdet på Ronjas branch `ronja-butik`.

## Holdet og opgavefordeling

| Hvem | Ansvar | Branch |
|---|---|---|
| Alec | Frisørsiderne (`frisor.html`, `frisor1-7.html`), design-systemet (`generel.css`, `frisor.css`), Frisører-baren og sidebaren | `alec-frisor` |
| Sarah | Forsiden (`index.html`) | `sarah-forside` |
| Ronja | Butiksiden (`butik.html`, `butik.css`), global nav og vindue (`nav.css`), pixel-ikoner | `ronja-butik` |

Vi arbejdede efter reglen fra 4. december: **én person = én HTML-fil + én CSS-fil**, så vi ikke skriver i de samme filer og får konflikter i git.

## Forløbet

1. **Research:** vi kiggede på Ruben og Bobbys TikTok, Instagram, Facebook og den nuværende Squarespace-side.
2. **Figma:** PBS, sitemap, Lo-Fi og Hi-Fi (mobil og desktop). Stilen er inspireret af gamle Windows XP-vinduer, retro-spil og pixel-art, fordi butikken sælger retrospil og legetøj.
3. **GitHub:** Alec lavede repoet, og vi lavede hver vores branch.
4. **Kodning (15.-16. dec):**
   - Butiksiden blev bygget mobile first ud fra Hi-Fi.
   - Billeder fra butikken på Nørrebro blev lavet om til `.webp` og fik beskrivende filnavne (fx `spilvaeg.webp`, `my-little-pony.webp`).
   - Merch og priser blev hentet fra den nuværende webshop. Dollarpriserne er omregnet til kroner (ca. 7 kr. pr. dollar, rundet til 5 kr.).
   - Fælles nav og "vindue i vinduet" blev lavet på alle sider.
   - Ronja tegnede pixel-ikonerne i Aseprite.

## Designvalg vi kan forklare

- **Vindue i vinduet:** på desktop står sitet som et gammelt computervindue (912 x 630 px, tyk orange kant, runde hjørner) midt i en pink/gul baggrund. På mobil fylder det hele skærmen.
- **XP-titelbjælker:** overskrifter (h1/h2) ligner gule vindues-titelbjælker. Indholdet står i grå "vinduer" (`.container`).
- **Pixel-art:**
  - Frisørerne er pixel-figurer i bundbaren.
  - Menuikonerne er tegnet i 16x16 pixels i samme stil: hus, saks, pose, kamera, hjerte, stjerne og telefon.
  - Logoet er det originale pixel-logo fra butikken.
  - `image-rendering: pixelated` holder kanterne skarpe.
- **Farver:** pink knapper, gul/orange XP-gradient og orange kant (`#f16c23`). Farverne ligger som custom properties i `html`-reglen.
- **Interaktion:**
  - Menuknapperne bliver hvide ved hover, og ikonet skifter fra hvidt til pinkt.
  - Ved klik trykkes knappen ned (`:active` + `translateY(2px)`), ligesom en gammel Windows-knap.
- **Frisører-baren** er kun på frisørsiderne. Det grå vindue-ikon først i baren fører tilbage til frisør-forsiden.
- **Galleriet på butiksiden** viser 4 billeder. Udvid-knappen viser 4 mere (Alecs `.expandable` + `script.js`).

## Det har vi brugt fra undervisningen

- **HTML:**
  - Semantisk HTML: `header`, `nav`, `main`, `section`, `article`, `aside`, `footer`.
  - `nav > ul > li > a`.
  - `alt`-tekster og `lang="da"`.
  - Relative stier og filnavne med små bogstaver og bindestreg.
- **CSS:**
  - Mobile first med `@media (width >= 800px)` / `(width >= 1000px)`.
  - CSS Grid med `fr` og `gap`, og flexbox.
  - Custom properties.
  - Starter-reglerne (`box-sizing`, `img { display: block; max-width: 100% }`).
- **Billeder og fonte:** `.webp`-billeder og egne fonte med `@font-face` (Monospac821 BT og DotGothic16).
- **Popover-menu** (`popovertarget` / `popover`) fra tema 4. Menuen åbnes uden JavaScript.
- **Tilgængelighed:** `.visually-hidden` til skærmlæsertekst, `aria-current="page"` på den aktive side og `:focus-visible`.
- **Skoleprojekt:** `<meta name="robots" content="noindex, nofollow">`, fordi det er et skoleprojekt.
- **Git:** branches og pull → commit → pull → push.

## Problemer vi løste undervejs

- **Indholdet blev skubbet skævt**, da sidebaren kom på. Det blev løst ved at lægge alt, der står fast (logo, menu, bundbar), inde i vinduet.
- **Menuen virkede ikke efter klik på en frisør.** Knapperne var `<button>` med JavaScript, der kun sendte til `#forside` på samme side. Scriptet ledte også efter en knap, der ikke fandtes (`om-mig-btn`), og stoppede med en fejl. Løsning: rigtige `<a href>`-links i stedet.
- **Indhold blev skjult bag Frisører-baren.** Det blev løst med plads i bunden.
- **Alle sider skulle se ens ud,** men vi var tre om koden. Løsning: én fælles `nav.css` og en guide (`NAV-GUIDE.md`) til at kopiere den samme header ind.
- **Billederne var store mobilbilleder.** De blev gjort mindre og gemt som `.webp`.

## Mangler / næste skridt

- Sarahs forside og Alecs endelige kode skal merges sammen med Ronjas branch.
- Galleri, Events, Kontakt og Om os er tomme sider.
- Frisør 4-7 mangler.
- Facebook-, Instagram- og TikTok-ikonerne er tegnet, men endnu ikke sat ind i en "Følg os"-footer.
- Siderne skal valideres i W3C's HTML- og CSS-validator.
- Fontene bør laves om til `.woff2` (I lærte, at woff2 er bedst).
- `frisor.css` beder om `.woff2`/`.woff`-filer, som ikke findes. De giver 404 i konsollen.

## Værktøjer

VS Code med Live Server, Figma, Aseprite (pixel-ikoner), GitHub og Claude Code som kodehjælp.

## Forslag til præsentationen

1. Kort om Ruben og Bobby og målgruppen: retro-elskere og kunder i frisørsalonen.
2. Research og hvorfor vi valgte XP/pixel-stilen.
3. PBS og sitemap.
4. Lo-Fi → Hi-Fi i Figma.
5. Vis sitet live: mobil først, så desktop-vinduet. Klik i menuen og på frisørerne.
6. Hver person viser sin side: forside, frisør og butik.
7. Udfordringer: samarbejde i git og at få alle sider til at se ens ud.
8. Hvad vi ville gøre næste gang.
