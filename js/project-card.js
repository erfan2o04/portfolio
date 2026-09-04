// project-card.js — reusable pixel project card using local Pixelarticons
function createProjectCard(p) {
  const art = document.createElement("article");
  art.className = "project-card reveal visible";

  const top = document.createElement("div");
  top.className = "card-top";
  const img = document.createElement("img");
  const iconName = (p && p.icon) || "code";
  img.src = "./assets/icons/" + iconName + ".svg";
  img.alt = "";
  img.width = 72;
  img.height = 72;
  img.loading = "lazy";
  top.appendChild(img);

  const body = document.createElement("div");
  body.className = "card-body";
  const h = document.createElement("h3");
  h.className = "card-title";
  h.textContent = (p && p.title) || "Untitled";
  const sub = document.createElement("p");
  sub.className = "card-sub";
  sub.textContent = (p && p.subtitle) || "";
  const a = document.createElement("a");
  a.className = "card-link";
  a.textContent = "> view-project";
  a.href = (p && p.link) || "#";
  if (/^https?:/.test(a.getAttribute("href"))) {
    a.target = "_blank";
    a.rel = "noopener";
  }

  body.append(h, sub, a);
  art.append(top, body);
  return art;
}

function renderProjects() {
  const grid = document.getElementById("projects-grid");
  if (!grid || typeof projects === "undefined" || !Array.isArray(projects)) return;
  grid.innerHTML = "";
  projects.forEach((p) => grid.appendChild(createProjectCard(p)));
  if (typeof initIcons === "function") initIcons();
}
