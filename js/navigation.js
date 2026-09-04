// navigation.js — mobile menu + reliable single-active state (up/down)
function initNavigation() {
  const toggle = document.querySelector(".nav-toggle");
  const menu = document.getElementById("nav-menu");
  const iconMenu = document.querySelector(".nav-toggle-icon.icon-menu");
  const iconClose = document.querySelector(".nav-toggle-icon.icon-close");

  if (toggle && menu) {
    const setIcon = (open) => {
      if (iconMenu) iconMenu.hidden = open;
      if (iconClose) iconClose.hidden = !open;
    };
    toggle.addEventListener("click", () => {
      const open = menu.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      setIcon(open);
    });
    menu.addEventListener("click", (e) => {
      if (e.target.closest("a")) {
        menu.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        setIcon(false);
      }
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && menu.classList.contains("open")) {
        menu.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        setIcon(false);
      }
    });
  }

  const links = Array.from(document.querySelectorAll(".nav-link"));
  if (!links.length) return;

  // Order matters: skills sits between about and projects visually
  const order = ["about", "skills", "projects", "contact"];
  const toNav = { about: "about", skills: "projects", projects: "projects", contact: "contact" };
  // Skills has no nav item: attribute it to the nearest real section
  // so scrolling up Contact -> Projects -> About never jumps.
  // We resolve active by viewport center, checking all sections every time.

  const setActive = (key) => {
    links.forEach((l) => l.classList.toggle("active", l.dataset.section === key));
  };

  const sectionEl = (id) => document.getElementById(id);

  function pickByCenter() {
    const center = window.innerHeight / 2;
    let bestId = "about";
    let bestDist = Infinity;
    order.forEach((id) => {
      const el = sectionEl(id);
      if (!el) return;
      const r = el.getBoundingClientRect();
      // skip sections entirely above/below is wrong; measure center distance
      const mid = r.top + r.height / 2;
      const d = Math.abs(mid - center);
      if (d < bestDist) {
        bestDist = d;
        bestId = id;
      }
    });
    // If contact is substantially visible at page bottom, prefer it
    const contact = sectionEl("contact");
    if (contact) {
      const r = contact.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.7 && r.bottom > window.innerHeight * 0.5) bestId = "contact";
    }
    return toNav[bestId] || bestId;
  }

  let ticking = false;
  function update() {
    ticking = false;
    setActive(pickByCenter());
  }
  function requestUpdate() {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  }

  // Click sets immediately for snappy feedback, scroll corrects in order
  links.forEach((l) => l.addEventListener("click", () => setActive(l.dataset.section)));

  window.addEventListener("scroll", requestUpdate, { passive: true });
  window.addEventListener("resize", requestUpdate);
  update();
}
