// Current year in the footer
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

// Home page: mark the section being read in the navigation
const sections = [...document.querySelectorAll("main > section[data-nav]")];
if (sections.length) {
  const links = [...document.querySelectorAll(".site-nav a[data-nav]")];
  let queued = false;

  const update = () => {
    queued = false;
    const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
    const passed = sections.filter((s) => s.getBoundingClientRect().top <= innerHeight * 0.3);
    const current = scrollY > 0 && atEnd ? sections.at(-1) : passed.at(-1) ?? sections[0];
    for (const link of links) {
      if (link.dataset.nav !== current.dataset.nav) link.removeAttribute("aria-current");
      else link.setAttribute("aria-current", link.dataset.nav === "home" ? "page" : "location");
    }
  };
  addEventListener("scroll", () => {
    if (!queued) { queued = true; requestAnimationFrame(update); }
  }, { passive: true });
  update();
}
