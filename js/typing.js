// typing.js — retro terminal typing: Lutalica_ <-> Erfan_
function initTyping() {
  const el = document.getElementById("typed-name");
  if (!el) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const names = ["Lutalica", "Erfan"];
  let ni = 0;
  let ci = names[0].length;
  let deleting = true;

  function tick() {
    const word = names[ni];
    if (deleting) {
      ci -= 1;
      if (ci <= 0) {
        ci = 0;
        deleting = false;
        ni = (ni + 1) % names.length;
      }
      el.textContent = word.slice(0, ci);
      setTimeout(tick, 70);
    } else {
      ci += 1;
      const target = names[ni];
      el.textContent = target.slice(0, ci);
      if (ci >= target.length) {
        setTimeout(() => { deleting = true; tick(); }, 1600);
        return;
      }
      setTimeout(tick, 130);
    }
  }
  setTimeout(tick, 1600);
}
