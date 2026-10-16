import { escapeHtml } from "../utils/escape.js";
import { createSectionHeader } from "./sectionHeader.js";

function createStackItem(item = {}) {
  const name   = escapeHtml(item.name ?? "");
  const style  = item.filter ? ` style="filter:${escapeHtml(item.filter)}"` : "";
  const logo   = item.logo
    ? `<img class="stack-logo" src="${escapeHtml(item.logo)}" alt="" loading="lazy"${style} />`
    : "";

  return `<li class="stack-chip">${logo}<span>${name}</span></li>`;
}

export function renderTechStackSection(container, techStackData = {}) {
  const groups = Array.isArray(techStackData.groups)
    ? techStackData.groups
    : [{ name: "", items: techStackData.items ?? [] }];

  container.innerHTML = `
    <div class="container">
      ${createSectionHeader(techStackData.eyebrow, techStackData.heading)}
      <div class="stack-grid">
        ${groups.map((group) => `
          <div class="stack-group reveal">
            ${group.name ? `<h3 class="stack-group-title">${escapeHtml(group.name)}</h3>` : ""}
            <ul class="stack-list">${(group.items ?? []).map(createStackItem).join("")}</ul>
          </div>`).join("")}
      </div>
    </div>
  `;

  // Hide broken CDN logos rather than showing a broken-image glyph.
  container.querySelectorAll(".stack-logo").forEach((img) => {
    img.addEventListener("error", () => img.remove(), { once: true });
  });
}
