const menuBtn = document.querySelector("[data-menu-btn]");

menuBtn.addEventListener("click", () => {
  const isMenuOpen = menuBtn.getAttribute("aria-expanded") === "true";

  menuBtn.setAttribute("aria-expanded", !isMenuOpen);
});
