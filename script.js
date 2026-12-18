const primaryNav = document.querySelector("[data-primary-nav]");
const menuBtn = document.querySelector("[data-menu-btn]");
const mainContent = document.querySelector(".main");

const toggleMenu = (status) => {
  menuBtn.setAttribute("aria-expanded", status);
  mainContent.inert = status;
};

menuBtn.addEventListener("click", () => {
  const isMenuOpen = menuBtn.getAttribute("aria-expanded") === "true";

  toggleMenu(String(!isMenuOpen));
});

document.addEventListener("click", (e) => {
  const clickedInsideNav = primaryNav.contains(e.target);
  const clickedOnMenuBtn = menuBtn.contains(e.target);

  if (!clickedInsideNav && !clickedOnMenuBtn) {
    toggleMenu(false);
  }
});
