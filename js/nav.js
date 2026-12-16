// Global nav: knappen viser og skjuler menuen
// På mobil åbner ☰ menuen. På desktop klapper « sidebaren sammen.

const globalNav = document.querySelector(".global-nav");

if (globalNav) {
  const menuKnap = globalNav.querySelector(".menu-knap");
  const globalMenu = globalNav.querySelector(".global-menu");

  menuKnap.addEventListener("click", skiftMenu);

  function skiftMenu() {
    globalNav.classList.toggle("skift");
    opdaterKnap();
  }

  // Fortæl skærmlæsere, om menuen er åben eller lukket
  function opdaterKnap() {
    if (getComputedStyle(globalMenu).display === "none") {
      menuKnap.setAttribute("aria-expanded", "false");
    } else {
      menuKnap.setAttribute("aria-expanded", "true");
    }
  }

  // Tjek igen, hvis vinduet skifter mellem mobil og desktop
  window.addEventListener("resize", opdaterKnap);

  opdaterKnap();
}
