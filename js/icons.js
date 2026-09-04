// icons.js — inline local Pixelarticons so currentColor inherits purple/white
// <img> SVGs render isolated (default black). Inlining fixes it. No CDN.
const ICON_CACHE = new Map();

function initIcons() {
  const imgs = Array.from(document.querySelectorAll('img[src*="assets/icons/"]'));
  if (!imgs.length) return;

  // Fallback recolor if fetch fails (e.g. file://): never leave black icons
  const paintFallback = (img) => {
    img.style.filter = "brightness(0) invert(82%) sepia(28%) saturate(900%) hue-rotate(225deg)";
  };

  const apply = (img, text) => {
    const tpl = document.createElement("template");
    tpl.innerHTML = text.trim();
    const svg = tpl.content.querySelector("svg");
    if (!svg) throw new Error("no svg");
    // preserve size + classes + hidden state for pixel styling
    ["class", "width", "height", "hidden"].forEach((a) => {
      const v = img.getAttribute(a);
      if (v !== null && a !== "src") {
        if (a === "class") svg.setAttribute("class", (svg.getAttribute("class") || "") + " " + v);
        else svg.setAttribute(a, v);
      }
    });
    if (img.hidden) svg.setAttribute("hidden", "");
    svg.setAttribute("aria-hidden", "true");
    svg.removeAttribute("xmlns");
    img.replaceWith(svg);
  };

  imgs.forEach((img) => {
    const src = img.getAttribute("src");
    if (!src) return;
    if (ICON_CACHE.has(src)) {
      apply(img, ICON_CACHE.get(src));
      return;
    }
    fetch(src)
      .then((r) => {
        if (!r.ok) throw new Error("miss " + src);
        return r.text();
      })
      .then((text) => {
        ICON_CACHE.set(src, text);
        apply(img, text);
      })
      .catch(() => paintFallback(img));
  });
}
