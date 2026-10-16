import { escapeHtml } from "../utils/escape.js";

export function createSectionHeader(eyebrow = "", heading = "") {
  return `
    <header class="section-header reveal">
      ${eyebrow ? `<p class="eyebrow">${escapeHtml(eyebrow)}</p>` : ""}
      <h2 class="section-title">${escapeHtml(heading)}</h2>
    </header>
  `;
}

export function createChips(items = []) {
  if (!Array.isArray(items) || !items.length) return "";
  return `<ul class="chips">${items.map((t) => `<li class="chip">${escapeHtml(t)}</li>`).join("")}</ul>`;
}
