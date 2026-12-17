// ==========================================================
// Ruben og Bobby - nav.js (Ronja)
// Tilbage- og frem-knapperne i vinduestoppen
// ==========================================================

// ---------- Tilbage og frem ----------

document.querySelectorAll(".historik-knap").forEach((knap) => {
  // Knappen bruger browserens egen historik, ligesom pilene i en browser
  knap.addEventListener("click", () => {
    if (knap.dataset.historik === "tilbage") {
      history.back();
    } else {
      history.forward();
    }
  });
});

// Hvis Alecs pile (img/arrow-left.svg og arrow-right.svg) ikke findes endnu,
// vises en pil skrevet med tekst i stedet (også i galleriets billedvindue)
document.querySelectorAll(".historik-knap, .bladre-knap").forEach((knap) => {
  const pil = knap.querySelector("img");
  const mangler = () => knap.classList.add("mangler");
  pil.addEventListener("error", mangler);
  if (pil.complete && pil.naturalWidth === 0) {
    mangler();
  }
});

// ---------- Farvefeltet (current paint og past paint) ----------

// Som forgrunds- og baggrundsfarven i et tegneprogram:
// den øverste firkant er siden, du er på, og den nederste er siden, du kom fra.
// Frisørsider har frisørens farve (samme som knappen i baren).
// Andre sider har deres pixel-ikon på pink baggrund.
const sider = {
  "index.html": { navn: "Forside", ikon: "forside" },
  "butik.html": { navn: "Butik", ikon: "butik" },
  "galleri.html": { navn: "Galleri", ikon: "galleri" },
  "om-os.html": { navn: "Om os", ikon: "om-os" },
  "event.html": { navn: "Events", ikon: "events" },
  "kontakt.html": { navn: "Kontakt", ikon: "kontakt" },
  "frisor1.html": { navn: "Frisør 1", farve: "#ff5055" }, // rød
  "frisor2.html": { navn: "Frisør 2", farve: "#ffa650" }, // orange
  "frisor3.html": { navn: "Frisør 3", farve: "#ffeb58" }, // gul
  "frisor4.html": { navn: "Frisør 4", farve: "#4bff50" }, // grøn
  "frisor5.html": { navn: "Frisør 5", farve: "#49eafa" }, // cyan
  "frisor6.html": { navn: "Frisør 6", farve: "#5952f8" }, // blå
  "frisor7.html": { navn: "Frisør 7", farve: "#ad4cf2" }, // lilla
};

// Filnavnet på siden, fx "butik.html" (forsiden kan også hedde "")
const nuvaerende = location.pathname.split("/").pop() || "index.html";

// sessionStorage husker siderne, så længe fanen er åben
const sidst = sessionStorage.getItem("nuvaerende-side");
if (sidst && sidst !== nuvaerende) {
  // Vi kommer fra en anden side: den bliver "past paint"
  sessionStorage.setItem("forrige-side", sidst);
}
sessionStorage.setItem("nuvaerende-side", nuvaerende);
const forrige = sessionStorage.getItem("forrige-side");

// Maler én firkant med en sides farve eller ikon
function mal(firkant, fil) {
  const side = sider[fil];
  if (!side) return; // ukendt side: firkanten forbliver grå

  const ikon = firkant.querySelector("img");
  if (side.farve) {
    firkant.style.background = side.farve;
  } else {
    firkant.style.background = "var(--color-nav-pink)";
    ikon.src = "img/pixel/" + side.ikon + "-hvid.webp";
    ikon.hidden = false;
  }
}

const currentPaint = document.querySelector(".current-paint");
const pastPaint = document.querySelector(".past-paint");

if (currentPaint) {
  mal(currentPaint, nuvaerende);
}

// Første besøg: ingen forrige side, så past paint er grå og ikke et link
if (pastPaint && forrige && sider[forrige]) {
  mal(pastPaint, forrige);
  pastPaint.href = forrige;
  pastPaint.querySelector(".visually-hidden").textContent = "Forrige side: " + sider[forrige].navn;
}

// Husker, og beholder, side-menu som den var på siden du lige har forladt

const sideMenu = document.querySelector("#side-menu");
const menuButton = document.querySelector(".menu-knap");

if (sideMenu) {
  if (sessionStorage.getItem("sideMenuOpen") === "true") {
    sideMenu.showPopover();
  }

  // her husker den om siden var åben eller lukket sidst
  sideMenu.addEventListener("toggle", () => {
    sessionStorage.setItem("sideMenuOpen", sideMenu.matches(":popover-open") ? "true" : "false");
  });
}
