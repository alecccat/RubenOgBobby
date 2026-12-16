document.querySelectorAll(".expand-btn").forEach((button) => {
  const section = button.closest(".expandable");
  const icon = button.querySelector("img");

  button.addEventListener("click", () => {
    section.classList.toggle("expanded");

    const isExpanded = section.classList.contains("expanded");

    icon.src = isExpanded ? "img/minimizeicon.svg" : "img/expandicon.svg";

    icon.alt = isExpanded ? "Fold sammen" : "Fold ud";
  });
});

// Menuen bruger nu rigtige links (a href) i stedet for knapper, se nav.css
