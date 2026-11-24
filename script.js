const root = document.documentElement;
const themeToggle = document.querySelector("#theme-toggle");
const themeIcon = themeToggle.querySelector(".theme-icon");
const themeLabel = themeToggle.querySelector(".theme-label");
const menuToggle = document.querySelector("#menu-toggle");
const sidebar = document.querySelector("#sidebar");
const collapseToggle = document.querySelector("#sidebar-collapse");
const scrim = document.querySelector("#mobile-scrim");
const navLinks = document.querySelectorAll(".nav-link");
const themeColor = document.querySelector('meta[name="theme-color"]');

function setTheme(theme) {
  const isDark = theme === "dark";
  root.dataset.theme = theme;
  themeToggle.setAttribute("aria-pressed", String(isDark));
  themeToggle.setAttribute("aria-label", `Switch to ${isDark ? "light" : "dark"} mode`);
  themeIcon.textContent = isDark ? "☀" : "☾";
  themeLabel.textContent = isDark ? "Light mode" : "Dark mode";
  themeColor.setAttribute("content", isDark ? "#16392f" : "#f9e9ee");
  localStorage.setItem("cathy-theme", theme);
}

const savedTheme = localStorage.getItem("cathy-theme");
setTheme(savedTheme === "dark" ? "dark" : "light");

themeToggle.addEventListener("click", () => {
  setTheme(root.dataset.theme === "dark" ? "light" : "dark");
});

function setMobileMenu(open) {
  sidebar.classList.toggle("mobile-open", open);
  scrim.classList.toggle("visible", open);
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
}

menuToggle.addEventListener("click", () => {
  setMobileMenu(!sidebar.classList.contains("mobile-open"));
});

scrim.addEventListener("click", () => setMobileMenu(false));

collapseToggle.addEventListener("click", () => {
  const collapsed = document.body.classList.toggle("sidebar-collapsed");
  collapseToggle.setAttribute("aria-expanded", String(!collapsed));
  collapseToggle.setAttribute("aria-label", collapsed ? "Expand navigation" : "Collapse navigation");
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.forEach((item) => {
      item.classList.remove("active");
      item.removeAttribute("aria-current");
    });
    link.classList.add("active");
    link.setAttribute("aria-current", "page");
    setMobileMenu(false);
  });
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 760) setMobileMenu(false);
});
