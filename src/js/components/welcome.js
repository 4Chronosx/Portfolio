import { escapeHtml } from "../utils/escape.js";
import { icon } from "./icons.js";

function createCta(cta = {}) {
  const variant = cta.variant === "primary" ? "btn--primary" : "btn--ghost";
  return `<a class="btn ${variant}" href="${escapeHtml(cta.href ?? "#")}">${escapeHtml(cta.label ?? "")}</a>`;
}

function createStat(stat = {}) {
  return `
    <div class="stat">
      <span class="stat-value">${escapeHtml(stat.value ?? "")}</span>
      <span class="stat-label">${escapeHtml(stat.label ?? "")}</span>
    </div>
  `;
}

export function renderWelcomeSection(container, welcomeData = {}) {
  const ctas  = Array.isArray(welcomeData.ctas) ? welcomeData.ctas : [];
  const stats = Array.isArray(welcomeData.stats) ? welcomeData.stats : [];
  const resume = welcomeData.resume
    ? `<a class="btn btn--ghost" href="${escapeHtml(welcomeData.resume)}" target="_blank" rel="noopener noreferrer">${icon("download")} Resume</a>`
    : "";

  container.innerHTML = `
    <div class="hero-glow" aria-hidden="true"></div>
    <div class="container hero-inner">
      ${welcomeData.status ? `<p class="status-pill reveal"><span class="pulse-dot" aria-hidden="true"></span>${escapeHtml(welcomeData.status)}</p>` : ""}
      <h1 class="hero-title reveal">
        <span class="hero-eyebrow">${escapeHtml(welcomeData.eyebrow ?? "")}</span>
        <span class="gradient-text">${escapeHtml(welcomeData.heading ?? "")}</span>
      </h1>
      <p class="hero-role reveal">${escapeHtml(welcomeData.role ?? "")}</p>
      <p class="hero-pitch reveal">${escapeHtml(welcomeData.pitch ?? "")}</p>
      <div class="hero-actions reveal">
        ${ctas.map(createCta).join("")}
        ${resume}
      </div>
      ${stats.length ? `<div class="hero-stats reveal">${stats.map(createStat).join("")}</div>` : ""}
    </div>
  `;
}
