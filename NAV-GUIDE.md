# Global nav og ramme – sådan ser det ud på alle sider

Opdateret 16. dec på main (Ronjas liste, punkt 1–7).

- **Rammen** går fra top til bund. På mobil fylder den hele skærmen. På desktop (1000px og bredere) er den 960px bred med orange kant i siderne og pink/gul baggrund udenom. Siden scroller som en almindelig side.
- **Vinduestoppen** står fast øverst og ligner toppen på et gammelt vindue (gul/orange). Der er ikke noget luk-kryds. Til højre er tilbage og frem (`history.back()` og `history.forward()`, se `js/nav.js`).
- **Menuknappen** er en gul fane, der hænger under vinduestoppen i venstre side, som et tøjmærke. Menuen (Alecs sidebar med 6 pink pixel-knapper) går fra vinduestoppen ned til Frisør-baren, og fanen hænger så ved siden af den.
- **Frisør-baren** står fast i bunden på **alle** sider og er lige så bred som rammen (hele himmel-og-græs-baggrunden). Højden vokser jævnt med skærmen (`--bar-h` med `clamp()`), så den ikke hopper. Ved 700px skifter den fra Alecs mobil-svg til desktop-svg.
  - Til venstre: farvefeltet (current paint og past paint).
  - I midten: de 7 frisører.
  - Til højre: logoet, som fører til forsiden.
  - Der er ingen fælles frisørside. Hver frisør har sin egen side (`frisor1.html`, `frisor2.html` …).
- **Farvefeltet** virker som forgrunds- og baggrundsfarven i et tegneprogram. Den øverste firkant er siden, du er på. Den nederste er siden, du kom fra (gemt i `sessionStorage`, og den er et link tilbage). Frisørsider har frisørens farve, andre sider har deres pixel-ikon på pink. Første gang er den nederste grå.

## 1. I `<head>`

```html
<link rel="stylesheet" href="css/generel.css" />
<link rel="stylesheet" href="css/frisor.css" />
<link rel="stylesheet" href="css/nav.css" />
<!-- din egen sides CSS her, fx css/butik.css -->
<script src="js/script.js" defer></script>
<script src="js/nav.js" defer></script>
```

`nav.css` har også `@font-face` til Monospace 821 Bold og DotGothic16 med relative stier, så fonten er ens på alle sider.

## 2. Lige efter `<body>`

Kopiér `<div class="background"></div>` og hele `<header>` fra fx `butik.html`. Den indeholder:

```html
<header>
  <nav>
    <div class="titel-bar">
      <div class="historik">
        <button class="historik-knap" type="button" data-historik="tilbage">…</button>
        <button class="historik-knap" type="button" data-historik="frem">…</button>
      </div>
    </div>
    <button class="menu-knap" popovertarget="side-menu" type="button">…</button>
    <ul id="side-menu" popover>
      <li class="menu-item"><a href="index.html">…</a><p aria-hidden="true">Forside</p></li>
      …
    </ul>
  </nav>
  <section id="btm-menu" aria-labelledby="frisor-titel">
    <p class="bar-titel" id="frisor-titel">Frisører</p>
    <svg class="desk-bar">…</svg>
    <svg class="mobile-bar">…</svg>
    <div class="farvefelt">…</div>
    <a class="logo" href="index.html">…</a>
  </section>
</header>
```

## 3. Markér den side, du står på

Tilføj `class="aktiv" aria-current="page"` på linket til din egen side i menuen, fx på forsiden:

```html
<a href="index.html" class="aktiv" aria-current="page">
```

Frisørsiderne har ikke en knap i menuen længere. I stedet får frisørens knap i baren `aria-current="page"`.

## 4. Ny side? Tilføj den i farvefeltet

Øverst i farvefelt-delen af `js/nav.js` er der en liste (`sider`) med alle filnavne. En ny side skal stå der med enten et pixel-ikon eller en farve:

```js
"om-os.html": { navn: "Om os", ikon: "om-os" },
"frisor4.html": { navn: "Frisør 4", farve: "#4bff50" },
```

## Pixel-ikoner (`img/pixel/`)

- Menu: `forside`, `frisorer`, `butik`, `galleri`, `om-os`, `events`, `kontakt`. Hver findes i en `-hvid` og en `-pink` udgave (16x16 pixels, gemt 8x større).
- `logo-sky.webp`: det originale pixel-logo uden sloganet. Står nu til højre i Frisør-baren.
- `facebook.webp`, `instagram.webp`, `tiktok.webp`: bruges på gallerisiden.

## Til Alec

- **Pilene:** vinduestoppen og galleriets billedvindue bruger `img/arrow-left.svg` og `img/arrow-right.svg`. Indtil de ligger der, viser `nav.js` en pil skrevet med tekst (◀ ▶), og konsollen viser to 404-fejl for de filer. De forsvinder, når du har gemt filerne. Pilene skal være hvide eller lyse, fordi knapperne er orange.
- **`frisor.css`:** `@font-face` bruger nu relative stier (`../fonts/MONOSPACE821BOLDBT.TTF` og `../fonts/DotGothic16-Regular.ttf`). `/RubenOgBobby/fonts/…` virkede kun på GitHub Pages, og `.woff2`/`.woff` findes ikke. De relative stier virker begge steder.
- **Frisør-baren** er flyttet ind i en fast boks i bunden (`#btm-menu`, se `nav.css`). Svg'erne har `preserveAspectRatio="xMinYMax slice"`, så baren bliver skåret af til højre i stedet for at blive klippet med `clip-path`. Det grå ikon (`#paintpick`) bruges ikke længere. Farvefeltet er bygget i HTML/CSS ovenpå, samme sted.
- **Frisør-knapperne** har fået en `<title>` (Frisør 1–7), så skærmlæsere kan læse dem. `frisor4.html`–`frisor7.html` findes ikke endnu.
- **Farverne** til farvefeltet er de samme som Sarahs farvebar: rød `#ff5055`, orange `#ffa650`, gul `#ffeb58`, grøn `#4bff50`, cyan `#49eafa`, blå `#5952f8`, lilla `#ad4cf2`. Ret dem i `js/nav.js`, hvis de ikke passer til knapperne.
- **`frisor.html` er slettet** (16. dec): der skal ikke være en fælles frisørside. Den var en ældre kopi af Sams side, og alt indholdet findes i `frisor3.html`. Den kan hentes tilbage fra git, hvis der bliver brug for den.
- `.top-bar`-reglerne i `generel.css` bruges ikke længere (vinduestoppen hedder `.titel-bar`). De kan slettes.

## Til Sarah (forsiden)

- Forsiden har den samme vinduestop og Frisør-bar som de andre sider. Din egen menu og farvebar er stadig kommenteret ud.
- Nederst i `css/index.css` er der en lille del fra Ronja: samme pink/gule baggrund som de andre sider, og på desktop står forsiden i den samme 960px brede ramme.

## Galleri (billedvinduet)

- Et klik på et billede åbner det i et lille vindue med titellinje ("Billede 3 af 26") og et luk-kryds i hjørnet.
- Under billedet er der knapper til forrige og næste billede. Piletasterne virker også (`js/galleri.js`).

## Tjek

1. Åbn siden med Live Server.
2. Tryk på menuknappen: menuen hænger ned under vinduestoppen.
3. Gå til et par sider og se, at farvefeltet skifter (øverst: denne side, nederst: forrige side).
4. Prøv tilbage og frem i vinduestoppen.
5. Klik på frisørerne og på logoet i baren.
