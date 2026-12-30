const pages = [...document.querySelectorAll(".page")];
const navLinks = [...document.querySelectorAll(".main-nav a")];
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");

function showPage() {
  const id = (location.hash || "#home").slice(1);
  const target = pages.find(page => page.id === id) || document.getElementById("home");
  pages.forEach(page => page.classList.toggle("active", page === target));
  navLinks.forEach(link => link.classList.toggle("active", link.getAttribute("href") === `#${target.id}`));
  document.title = `${target.dataset.title || "홈"} | 명지대학교`;
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  window.scrollTo({top: 0, behavior: "smooth"});
}

window.addEventListener("hashchange", showPage);
menuToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", event => {
    const id = link.getAttribute("href").slice(1);
    if (document.getElementById(id)) {
      if (location.hash === `#${id}`) showPage();
      else if (!location.hash) setTimeout(showPage, 0);
    }
  });
});
showPage();
