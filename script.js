const headerLogo = document.querySelector(".header__logo");
const menuBtn = document.querySelector("[data-menu-btn]");
const primaryNav = document.querySelector("[data-primary-nav]");
const mainContent = document.querySelector(".main");
const desktopVersion = window.matchMedia("(min-width: 64rem)");

const toggleMenu = (status) => {
  menuBtn.setAttribute("aria-expanded", String(status));
  mainContent.inert = status;
  headerLogo.inert = status;
};

menuBtn.addEventListener("click", () => {
  const isMenuOpen = menuBtn.getAttribute("aria-expanded") === "true";

  toggleMenu(!isMenuOpen);
});

document.addEventListener("click", (e) => {
  const clickedInsideNav = primaryNav.contains(e.target);
  const clickedOnMenuBtn = menuBtn.contains(e.target);

  if (!clickedInsideNav && !clickedOnMenuBtn) {
    toggleMenu(false);
  }
});

desktopVersion.addEventListener("change", () => {
  if (desktopVersion.matches) toggleMenu(false);
});
