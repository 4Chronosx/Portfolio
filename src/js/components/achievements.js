import { escapeHtml } from "../utils/escape.js";
import { getImages } from "../utils/data.js";
import { icon } from "./icons.js";
import { createSectionHeader } from "./sectionHeader.js";

function createWinCard(item) {
  const title = escapeHtml(item.title ?? "");
  const event = escapeHtml(item.event ?? "");
  const image = getImages(item)[0];

  const media = image
    ? `<img src="${escapeHtml(image)}" alt="${title}, ${event}" loading="lazy" />`
    : `<div class="win-media-icon" aria-hidden="true">${icon("award")}</div>`;

  return `
    <a class="win-card reveal" href="achievement.html?id=${encodeURIComponent(item.slug ?? "")}">
      <div class="win-media">${media}</div>
      <div class="win-body">
        <div class="win-meta">
          <span class="badge">${title}</span>
          <span class="win-date">${escapeHtml(item.date ?? "")}</span>
        </div>
        <h3 class="win-event">${event}</h3>
        <p class="win-description">${escapeHtml(item.description ?? "")}</p>
        <span class="text-link">Read more ${icon("arrowRight")}</span>
      </div>
    </a>
  `;
}

export function renderAchievementsSection(container, achievementsData = {}) {
  const items = Array.isArray(achievementsData.items) ? achievementsData.items : [];

  container.innerHTML = `
    <div class="container">
      ${createSectionHeader(achievementsData.eyebrow, achievementsData.heading)}
      <div class="win-grid">${items.map(createWinCard).join("")}</div>
    </div>
  `;
}
