# Global nav og vindue – sådan ser det ud på alle sider

Lavet midlertidigt på Ronjas branch (ronja-butik), så alle sider ser ens ud til præsentationen. Alec og Sarah kan tage det over herfra.

- **Mobil:** himmel og græs i hele skærmen. Logo og pile-knap øverst til venstre; knappen åbner sidebaren med 7 pink pixel-knapper.
- **Desktop (1000px og bredere):** siden står som et gammelt vindue (bredere end højt, tyk orange kant, runde hjørner) midt i en pink/gul baggrund. Indholdet scroller inde i vinduet.
- **Frisører-baren** i bunden er kun på frisørsiderne (`frisor.html`, `frisor1.html` osv.). Det grå vindue-ikon først i baren fører tilbage til `frisor.html`.

## 1. I `<head>`

```html
<link rel="stylesheet" href="css/generel.css" />
<link rel="stylesheet" href="css/frisor.css" />
<link rel="stylesheet" href="css/nav.css" />
<!-- din egen sides CSS her, fx css/index.css -->
<script src="js/script.js" defer></script>
```

## 2. Lige efter `<body>`

```html
    <!-- Vinduet i vinduet: himmel og græs bag indholdet på mobil (på desktop er body selve vinduet, se nav.css) -->
    <div class="background"></div>
    <header>
      <!-- Global nav: ens på alle sider. Kun class="aktiv" og aria-current skifter -->
      <nav>
        <section class="top-bar">
          <a class="logo" href="index.html"><img src="img/pixel/logo-sky.webp" alt="Ruben og Bobby logo, gå til forsiden" /></a>

          <button popovertarget="side-menu" type="button">
            <img src="img/navbarmin.svg" alt="Vis og skjul menu" />
          </button>
        </section>

        <div id="side-menu" popover>
          <div class="menu-item">
            <a href="index.html">
              <img class="ikon-hvid" src="img/pixel/forside-hvid.webp" alt="" />
              <img class="ikon-pink" src="img/pixel/forside-pink.webp" alt="" />
              <span class="visually-hidden">Forside</span>
            </a>
            <p aria-hidden="true">Forside</p>
          </div>
          <div class="menu-item">
            <a href="frisor.html">
              <img class="ikon-hvid" src="img/pixel/frisorer-hvid.webp" alt="" />
              <img class="ikon-pink" src="img/pixel/frisorer-pink.webp" alt="" />
              <span class="visually-hidden">Frisører</span>
            </a>
            <p aria-hidden="true">Frisører</p>
          </div>
          <div class="menu-item">
            <a href="butik.html">
              <img class="ikon-hvid" src="img/pixel/butik-hvid.webp" alt="" />
              <img class="ikon-pink" src="img/pixel/butik-pink.webp" alt="" />
              <span class="visually-hidden">Butik</span>
            </a>
            <p aria-hidden="true">Butik</p>
          </div>
          <div class="menu-item">
            <a href="galleri.html">
              <img class="ikon-hvid" src="img/pixel/galleri-hvid.webp" alt="" />
              <img class="ikon-pink" src="img/pixel/galleri-pink.webp" alt="" />
              <span class="visually-hidden">Galleri</span>
            </a>
            <p aria-hidden="true">Galleri</p>
          </div>
          <div class="menu-item">
            <a href="om-os.html">
              <img class="ikon-hvid" src="img/pixel/om-os-hvid.webp" alt="" />
              <img class="ikon-pink" src="img/pixel/om-os-pink.webp" alt="" />
              <span class="visually-hidden">Om os</span>
            </a>
            <p aria-hidden="true">Om os</p>
          </div>
          <div class="menu-item">
            <a href="event.html">
              <img class="ikon-hvid" src="img/pixel/events-hvid.webp" alt="" />
              <img class="ikon-pink" src="img/pixel/events-pink.webp" alt="" />
              <span class="visually-hidden">Events</span>
            </a>
            <p aria-hidden="true">Events</p>
          </div>
          <div class="menu-item">
            <a href="kontakt.html">
              <img class="ikon-hvid" src="img/pixel/kontakt-hvid.webp" alt="" />
              <img class="ikon-pink" src="img/pixel/kontakt-pink.webp" alt="" />
              <span class="visually-hidden">Kontakt</span>
            </a>
            <p aria-hidden="true">Kontakt</p>
          </div>
        </div>
      </nav>
```

På frisørsider kommer `<section id="btm-menu">` herefter (kopiér den fra `frisor.html`). Luk så `</header>`.

## 3. Markér den side, du står på

Tilføj `class="aktiv" aria-current="page"` på linket til din egen side, fx på forsiden:

```html
<a href="index.html" class="aktiv" aria-current="page">
```

Den aktive knap er hvid med pinkt ikon, ligesom når man holder musen over.

## Pixel-ikoner (`img/pixel/`)

- Menu: `forside`, `frisorer`, `butik`, `galleri`, `om-os`, `events`, `kontakt`. Hver findes i en `-hvid` og en `-pink` udgave (16x16 pixels, gemt 8x større).
- `logo-sky.webp`: det originale pixel-logo uden sloganet, til sidebaren.
- `facebook.webp`, `instagram.webp`, `tiktok.webp`: klar til en "Følg os"-footer.

## Ændringer i Alecs filer (så Alec kan tage dem over)

- `js/script.js`: `menuLinks`-delen er slettet. Den gav en fejl ("om-mig-btn" findes ikke), og knapperne sendte kun til `#forside` osv. på samme side. Derfor virkede menuen ikke efter man havde klikket på en frisør. Nu er menuen rigtige `<a href>`-links.
- `frisor.html`, `frisor1-3.html`: ny fælles header (vindue, nav med links og ikoner, Frisører-bar med link på det grå ikon), `nav.css` i `<head>` og rigtige `<title>`.
- `generel.css`: `[popover]`, `[popover] button` og `[popovertarget]` er ændret til `#side-menu`, `#side-menu button` og `.top-bar [popovertarget]`. Før fik alle popovers sidebar-stilen, også Sarahs booking-vindue og billederne i galleriet. `frisor.css` er ikke ændret.
- `frisor.css` beder om `fonts/MONOSPACE821BOLDBT.woff2` og `.woff`, som ikke findes (404 i konsollen). TTF-filen bruges i stedet, så det virker, men linjerne kan slettes.

## Tjek

1. Åbn siden med Live Server.
2. Tryk på pilene ved logoet: menuen kommer frem under logoet.
3. Hold musen over en knap: den bliver hvid, ikonet pinkt, og navnet vises. Klik: knappen trykkes ned.
4. Klik på alle 7 links og på frisørerne i bunden.

## Til Sarah (forsiden, merget 16. dec)

- Din forside er merget ind med alt indhold, billeder, booking-popover og `js/index.js`.
- I `index.html` er din egen menu (`.toolbar`, `#collapse`) og farvebaren (`.palette`) **kommenteret ud**, ikke slettet. Forsiden bruger i stedet den fælles sidebar øverst i `<body>`, med Forside markeret. Farvebaren med frisørerne skal kun være på frisørsiderne.
- I `<head>` er der tilføjet favicon, `meta robots` og `css/nav.css` (før `index.css`).
- `js/index.js`: menuknappen bruges kun, hvis den findes (`if (collapse)`), så scriptet ikke stopper, og booking-vinduet stadig åbner.
- `css/index.css`: nederst sat `--palette-height: 0px`, fordi farvebaren er væk.
- På desktop står forsiden i det samme vindue som de andre sider.
