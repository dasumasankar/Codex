const desktopQuery = window.matchMedia("(min-width: 768px)");

document.querySelectorAll(".services-dropdown").forEach((dropdown) => {
  const openOnEnter = () => dropdown.open = true;
  const closeOnLeave = () => dropdown.open = false;
  const updateBehavior = () => {
    dropdown.removeEventListener("mouseenter", openOnEnter);
    dropdown.removeEventListener("mouseleave", closeOnLeave);
    if (desktopQuery.matches) {
      dropdown.addEventListener("mouseenter", openOnEnter);
      dropdown.addEventListener("mouseleave", closeOnLeave);
    }
  };
  desktopQuery.addEventListener("change", updateBehavior);
  updateBehavior();
});

const mobileMenu = document.getElementById("mobile-menu");
const mobileOpen = document.getElementById("menu-open");
const mobileClose = document.getElementById("menu-close");
if (mobileMenu && mobileOpen && mobileClose) {
  mobileOpen.addEventListener("click", () => mobileMenu.classList.add("open"));
  mobileClose.addEventListener("click", () => mobileMenu.classList.remove("open"));
  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => mobileMenu.classList.remove("open"));
  });
}
