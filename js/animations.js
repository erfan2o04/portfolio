// animations.js — reveal on scroll, skill dots, subtle bg drift
function initAnimations() {
  // Section reveal
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const ro = new IntersectionObserver((es) => {
      es.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("visible"); ro.unobserve(e.target); }
      });
    }, { threshold: 0.15 });
    reveals.forEach((r) => ro.observe(r));
  } else {
    reveals.forEach((r) => r.classList.add("visible"));
  }

  // Skill dots: 8 squares each, levels from data-level
  document.querySelectorAll(".skill").forEach((row) => {
    const level = Math.max(0, Math.min(8, Number(row.dataset.level || 0)));
    const box = row.querySelector(".dots");
    if (!box) return;
    box.innerHTML = "";
    for (let i = 0; i < 8; i++) {
      const d = document.createElement("span");
      d.className = "dot" + (i < level ? " on" : "");
      if (i < level) d.style.animationDelay = (i * 70) + "ms";
      box.appendChild(d);
    }
  });
  const panel = document.querySelector(".skills-panel");
  if (panel && "IntersectionObserver" in window) {
    new IntersectionObserver((es, o) => {
      es.forEach((e) => {
        if (e.isIntersecting) { panel.classList.add("in-view"); o.disconnect(); }
      });
    }, { threshold: 0.3 }).observe(panel);
  } else if (panel) {
    panel.classList.add("in-view");
  }

  // Quiet black-hole drift: CSS-only dots, skipped for reduced motion
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const drift = document.getElementById("bg-drift");
  if (!drift || drift.childElementCount) return;
  const spots = [
    [8, 18], [22, 72], [38, 28], [55, 12], [71, 32],
    [84, 62], [12, 84], [46, 88], [64, 78], [90, 22],
    [30, 48], [76, 88], [58, 55], [18, 42]
  ];
  spots.forEach(([x, y], i) => {
    const s = document.createElement("span");
    s.style.left = x + "%";
    s.style.top = y + "%";
    s.style.animationDelay = (i * 1.7) + "s";
    s.style.animationDuration = (24 + (i % 5) * 4) + "s";
    drift.appendChild(s);
  });
}
