# Global nav – sådan sætter du den ind på din side

Den globale nav (logo + menu) er ens på alle sider. Stylingen ligger i `css/nav.css` og knappen styres af `js/nav.js`. Du skal kun indsætte to ting i din HTML-fil og ændre én linje.

- **Mobil:** logo og en gul ☰-knap øverst. Knappen åbner en liste med pink knapper.
- **Desktop (800px og bredere):** gul sidebar i venstre side. «-knappen klapper menuen sammen og ud igen.
- **Brede skærme (1000px og bredere):** sitet står som et 912px bredt "vindue" midt på skærmen med pink/orange baggrund udenom.
- Bundmenuen med frisørerne (Alecs `#btm-menu` i `generel.css`) er uændret og står stadig nederst.

## 1. I `<head>`

Indsæt de to linjer under dine andre `<link>`- og `<script>`-linjer:

```html
<link rel="stylesheet" href="css/nav.css" />
<script src="js/nav.js" defer></script>
```

`nav.css` skal stå **før** din egen sides CSS (fx `index.css`), så din side kan overskrive den, hvis det er nødvendigt.

## 2. Øverst i `<header>`

Indsæt hele blokken som det første inde i `<header>` (før `#btm-menu`, hvis du har den):

```html
<!-- Global nav: samme på alle sider (css/nav.css og js/nav.js). Kun class="aktiv" og aria-current skifter -->
<nav class="global-nav">
  <a class="logo" href="index.html"><img src="img/logo.webp" alt="Ruben og Bobby logo, gå til forsiden" /></a>

  <button class="menu-knap" type="button" aria-expanded="false" aria-controls="global-menu">
    <span class="ikon-mobil" aria-hidden="true">☰</span>
    <span class="ikon-desktop" aria-hidden="true">«</span>
    <span class="visually-hidden">Menu</span>
  </button>

  <ul class="global-menu" id="global-menu">
    <li><a href="index.html">Forside</a></li>
    <li><a href="frisor.html">Frisører</a></li>
    <li><a href="butik.html">Butik</a></li>
    <li><a href="event.html">Events</a></li>
    <li><a href="galleri.html">Galleri</a></li>
    <li><a href="kontakt.html">Kontakt</a></li>
    <li><a href="om-os.html">Om os</a></li>
  </ul>
</nav>
```

## 3. Markér den side, du står på

Find linket til din egen side i listen og tilføj `class="aktiv"` og `aria-current="page"`. Så bliver knappen hvid med pink tekst.

**Sarah (forsiden, `index.html`):**

```html
<li><a class="aktiv" href="index.html" aria-current="page">Forside</a></li>
```

**Alec (`frisor.html` og `frisor1.html`, `frisor2.html` osv.):**

```html
<li><a class="aktiv" href="frisor.html" aria-current="page">Frisører</a></li>
```

Kun ét link pr. side må have `aktiv`.

## Tjek

1. Åbn siden med Live Server.
2. Mobil (smal skærm): tryk på ☰. Menuen skal folde ud, og din side skal være hvid.
3. Desktop (bred skærm): sidebaren står i venstre side. Tryk på «, så klappes menuen sammen, og pilen vender.
4. Klik på alle 7 links.

## Hvis noget ser forkert ud

- **Indholdet står under sidebaren på desktop:** `nav.css` giver `body` `padding-left: 110px` fra 800px. Hvis din egen CSS sætter `padding` på `body`, så brug `padding-left: 110px` dér også.
- **Knappen gør ingenting:** tjek at `js/nav.js` er linket med `defer`, og at nav'en har `class="global-nav"`.
- Skriv til Ronja, hvis noget skal ændres i `nav.css` – så er det ét sted, og alle sider følger med.
