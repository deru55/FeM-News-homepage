const menuBtn = document.querySelector("[data-menu-btn]");
const primaryNav = document.querySelector("[data-primary-nav]");

menuBtn.addEventListener("click", () => {
  const isMenuOpen = menuBtn.getAttribute("aria-expanded") === "true";

  menuBtn.setAttribute("aria-expanded", String(!isMenuOpen));
});

document.addEventListener("click", (e) => {
  const clickedInsideNav = primaryNav.contains(e.target);
  const clickedOnMenuBtn = menuBtn.contains(e.target);

  if (!clickedInsideNav && !clickedOnMenuBtn) {
    menuBtn.setAttribute("aria-expanded", "false");
  }
});
