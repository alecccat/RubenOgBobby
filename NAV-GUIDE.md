# Global nav og vindue – sådan sætter du det ind på din side

Alle sider skal se ens ud: et "vindue i vinduet" (himmel og græs i midten, pink/gul baggrund udenom), sidebaren med pixel-logoet og de pink knapper i venstre side, og Frisører-baren i bunden.

Designet er Alecs (`css/generel.css` og `css/frisor.css`). `css/nav.css` gør menuknapperne til rigtige links og giver pixel-logoet skarpe kanter. Der skal ikke bruges noget ekstra JavaScript: menuen åbnes og lukkes med `popovertarget` (popover-menuen fra tema 4).

## 1. I `<head>`

```html
<link rel="stylesheet" href="css/generel.css" />
<link rel="stylesheet" href="css/frisor.css" />
<link rel="stylesheet" href="css/nav.css" />
<!-- din egen sides CSS her, fx css/index.css -->
<script src="js/script.js" defer></script>
```

## 2. Lige efter `<body>`

Indsæt hele blokken. Bagefter, stadig inde i `<header>`, kommer Frisører-baren (`<section id="btm-menu">`); kopiér den fra `frisor1.html` eller `butik.html`, så får du også det grå ikon (`#paintpick`).

```html
    <!-- Vinduet i vinduet: himmel og græs bag indholdet (Alecs .background i frisor.css) -->
    <div class="background"></div>
    <header>
      <!-- Global nav: samme som på Alecs frisørsider, men med rigtige links (a) i stedet for knapper -->
      <nav>
        <section class="top-bar">
          <a class="logo" href="index.html"><img src="img/pixel/logo-pixel.webp" alt="Ruben og Bobby logo, gå til forsiden" /></a>

          <button popovertarget="side-menu" type="button">
            <img src="img/navbarmin.svg" alt="Vis og skjul menu" />
          </button>
        </section>

        <div id="side-menu" popover>
          <div class="menu-item">
            <a href="index.html"><span class="visually-hidden">Forside</span></a>
            <p aria-hidden="true">Forside</p>
          </div>
          <div class="menu-item">
            <a href="frisor.html"><span class="visually-hidden">Frisører</span></a>
            <p aria-hidden="true">Frisører</p>
          </div>
          <div class="menu-item">
            <a href="butik.html"><span class="visually-hidden">Butik</span></a>
            <p aria-hidden="true">Butik</p>
          </div>
          <div class="menu-item">
            <a href="galleri.html"><span class="visually-hidden">Galleri</span></a>
            <p aria-hidden="true">Galleri</p>
          </div>
          <div class="menu-item">
            <a href="om-os.html"><span class="visually-hidden">Om os</span></a>
            <p aria-hidden="true">Om os</p>
          </div>
          <div class="menu-item">
            <a href="event.html"><span class="visually-hidden">Events</span></a>
            <p aria-hidden="true">Events</p>
          </div>
          <div class="menu-item">
            <a href="kontakt.html"><span class="visually-hidden">Kontakt</span></a>
            <p aria-hidden="true">Kontakt</p>
          </div>
        </div>
      </nav>
```

Husk at lukke `</header>` efter `#btm-menu`.

## 3. Markér den side, du står på

Find linket til din egen side og tilføj `class="aktiv" aria-current="page"`. Så bliver knappen hvid.

Sarah (`index.html`):

```html
<a href="index.html" class="aktiv" aria-current="page"><span class="visually-hidden">Forside</span></a>
```

Alec (`frisor.html`, `frisor1.html` osv.):

```html
<a href="frisor.html" class="aktiv" aria-current="page"><span class="visually-hidden">Frisører</span></a>
```

## Til Alec

- Menuen på frisørsiderne bruger `<button>` + `window.location.href = "#forside"` i `script.js`. Det sender ikke videre til andre sider, og `getElementById("om-mig-btn")` findes ikke (knappen hedder `om-os-btn`), så scriptet giver en fejl i konsollen på alle sider. Løsning: brug `<a href="...">` som ovenfor og slet `menuLinks`-delen i `script.js`.
- Når menuen er åben, ligger den over logoet (popover ligger altid øverst).

## Tjek

1. Åbn siden med Live Server.
2. Tryk på pilene ved logoet: menuen skal komme frem og forsvinde igen.
3. Klik på alle 7 links.
4. Scroll helt ned: footeren skal kunne ses over Frisører-baren.
