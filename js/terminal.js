// terminal.js — real Linux window: close/reopen, minimize tab, maximize popup
function initTerminal() {
  const term = document.getElementById("terminal");
  const title = document.getElementById("term-title");
  const overlay = document.getElementById("term-overlay");
  const reopen = document.getElementById("term-reopen");
  if (!term || !overlay || !reopen) return;

  const placeholder = document.createComment("terminal-home");
  term.parentNode.insertBefore(placeholder, term);
  let isPopup = false;

  function syncTitle() {
    if (!title) return;
    title.textContent = term.classList.contains("is-minimized") ? "> terminal — minimized" : "> lutalica.sh";
  }

  function openPopup() {
    if (isPopup) return;
    isPopup = true;
    term.classList.remove("is-minimized");
    term.classList.add("is-popup");
    overlay.hidden = false;
    overlay.appendChild(term);
    document.body.style.overflow = "hidden";
    syncTitle();
  }

  function closePopup(restoreFocus) {
    if (!isPopup) return;
    isPopup = false;
    term.classList.remove("is-popup");
    placeholder.parentNode.insertBefore(term, placeholder.nextSibling);
    overlay.hidden = true;
    document.body.style.overflow = "";
    if (restoreFocus) term.querySelector(".term-btn")?.focus?.();
    syncTitle();
  }

  function minimize() {
    closePopup(false);
    term.hidden = false;
    reopen.hidden = true;
    term.classList.add("is-minimized");
    syncTitle();
  }

  function restore() {
    term.hidden = false;
    reopen.hidden = true;
    term.classList.remove("is-minimized");
    syncTitle();
  }

  function close() {
    closePopup(false);
    term.hidden = true;
    reopen.hidden = false;
    if (typeof initIcons === "function") initIcons();
    reopen.focus?.();
  }

  term.querySelectorAll(".term-btn").forEach((b) => {
    b.addEventListener("click", () => {
      const act = b.dataset.act;
      if (act === "close") close();
      else if (act === "min") {
        if (term.classList.contains("is-minimized")) restore();
        else minimize();
      } else if (act === "max") {
        if (isPopup) closePopup(true);
        else openPopup();
      }
    });
  });

  reopen.addEventListener("click", restore);
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) closePopup(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && isPopup) closePopup(false);
  });

  syncTitle();
}
