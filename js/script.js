document.querySelectorAll(".expand-btn").forEach((button) => {
  const section = button.closest(".expandable");
  const icon = button.querySelector("img");

  button.addEventListener("click", () => {
    section.classList.toggle("expanded");

    const isExpanded = section.classList.contains("expanded");

    icon.src = isExpanded ? "img/minimizeicon.svg" : "img/expandicon.svg";

    icon.alt = isExpanded ? "Minimize" : "Expand";
  });
});

const menuLinks = {
  "forside-btn": "#forside",
  "butik-btn": "#butik",
  "galleri-btn": "#galleri",
  "om-mig-btn": "#om-mig",
  "arbejde-btn": "#arbejde",
  "musik-btn": "#musik",
  "events-btn": "#events",
  "kontakt-btn": "#kontakt",
};

Object.entries(menuLinks).forEach(([buttonId, url]) => {
  document.getElementById(buttonId).addEventListener("click", () => {
    window.location.href = url;
  });
});
