import { escapeHtml } from "../utils/escape.js";
import { icon } from "./icons.js";
import { createChips, createSectionHeader } from "./sectionHeader.js";

function createBullets(items = []) {
  if (!Array.isArray(items) || !items.length) return "";
  return `<ul class="bullets">${items.map((t) => `<li>${escapeHtml(t)}</li>`).join("")}</ul>`;
}

function createJob(job = {}) {
  return `
    <li class="timeline-item reveal">
      <div class="timeline-head">
        <h3 class="timeline-role">${escapeHtml(job.role ?? "")} <span class="timeline-company">@ ${escapeHtml(job.company ?? "")}</span></h3>
        <span class="timeline-period">${escapeHtml(job.period ?? "")}</span>
      </div>
      ${job.location ? `<p class="timeline-location">${escapeHtml(job.location)}</p>` : ""}
      ${createBullets(job.highlights)}
      ${createChips(job.tech)}
    </li>
  `;
}

function createEducationCard(education) {
  if (!education?.school) return "";
  return `
    <div class="side-card reveal">
      <div class="side-card-icon">${icon("graduation")}</div>
      <h3 class="side-card-title">${escapeHtml(education.school)}</h3>
      <p class="side-card-sub">${[education.degree, education.period].filter(Boolean).map(escapeHtml).join(" · ")}</p>
      ${createBullets(education.highlights)}
    </div>
  `;
}

function createLeadershipCard(leadership) {
  const items = Array.isArray(leadership?.items) ? leadership.items : [];
  if (!items.length) return "";
  return `
    <div class="side-card reveal">
      <div class="side-card-icon">${icon("users")}</div>
      <h3 class="side-card-title">${escapeHtml(leadership.heading ?? "")}</h3>
      <ul class="side-list">
        ${items.map((item) => `
          <li>
            <span class="side-list-role">${escapeHtml(item.role ?? "")}</span>
            <span class="side-list-org">${escapeHtml(item.org ?? "")}</span>
            <span class="side-list-period">${escapeHtml(item.period ?? "")}</span>
          </li>`).join("")}
      </ul>
    </div>
  `;
}

export function renderExperienceSection(container, { experience = {}, education, leadership } = {}) {
  const jobs = Array.isArray(experience.items) ? experience.items : [];

  container.innerHTML = `
    <div class="container">
      ${createSectionHeader(experience.eyebrow, experience.heading)}
      <div class="experience-layout">
        <ol class="timeline">${jobs.map(createJob).join("")}</ol>
        <aside class="experience-side">
          ${createEducationCard(education)}
          ${createLeadershipCard(leadership)}
        </aside>
      </div>
    </div>
  `;
}
