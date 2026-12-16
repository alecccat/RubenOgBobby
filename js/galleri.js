// ==========================================================
// Ruben og Bobby - galleri.js (Ronja)
// Forrige og næste billede i det store billedvindue
// ==========================================================

// Hver knap ved, hvilket billede den skal vise (data-til="stort-5")
document.querySelectorAll(".bladre-knap").forEach((knap) => {
  knap.addEventListener("click", () => {
    // Luk det billede, vi står på, og vis det næste
    knap.closest("[popover]").hidePopover();
    document.getElementById(knap.dataset.til).showPopover();
  });
});

// Piletasterne på tastaturet virker også, når et billede er åbent
document.addEventListener("keydown", (event) => {
  const aaben = document.querySelector(".stort-billede:popover-open");
  if (!aaben) return;

  const knapper = aaben.querySelectorAll(".bladre-knap");
  if (event.key === "ArrowLeft") knapper[0].click();
  if (event.key === "ArrowRight") knapper[1].click();
});
