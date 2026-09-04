// main.js — entry point, wires all modules together
(function () {
  "use strict";
  document.addEventListener("DOMContentLoaded", function () {
    if (typeof initTyping === "function") initTyping();
    if (typeof initNavigation === "function") initNavigation();
    if (typeof initAnimations === "function") initAnimations();
    if (typeof renderProjects === "function") renderProjects();
    if (typeof initTerminal === "function") initTerminal();
    if (typeof initIcons === "function") initIcons();
  });
})();
