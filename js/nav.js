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

  // Hvis Alecs pil (img/arrow-left.svg eller arrow-right.svg) ikke findes endnu,
  // vises en pil skrevet med tekst i stedet
  const pil = knap.querySelector("img");
  const mangler = () => knap.classList.add("mangler");
  pil.addEventListener("error", mangler);
  if (pil.complete && pil.naturalWidth === 0) {
    mangler();
  }
});
