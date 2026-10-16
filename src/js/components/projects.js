import { escapeHtml } from "../utils/escape.js";
import { getImages } from "../utils/data.js";
import { icon } from "./icons.js";
import { createChips, createSectionHeader } from "./sectionHeader.js";

export function createProjectMedia(project, title) {
  const images = getImages(project);
  const image  = images[0];

  // Portrait phone screenshots: show three app screens (skipping the splash) as phones.
  if (project.device === "mobile" && images.length) {
    const shots = images.length > 3 ? images.slice(1, 4) : images.slice(0, 3);
    return `
      <div class="phone-stack">
        ${shots.map((src) => `<img class="phone-shot" src="${escapeHtml(src)}" alt="" loading="lazy" />`).join("")}
      </div>
    `;
  }

  if (image) {
    return `<img class="project-img" src="${escapeHtml(image)}" alt="${title} preview" loading="lazy" />`;
  }

  return `
    <div class="media-placeholder" aria-hidden="true">
      <span class="media-placeholder-mark">${title.charAt(0)}</span>
      <span class="media-placeholder-label">Screenshots coming soon</span>
    </div>
  `;
}

function createIconLink(href, label, iconName) {
  if (!href) return "";
  return `<a class="icon-btn" href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer" aria-label="${label}" title="${label}">${icon(iconName)}</a>`;
}

function createProjectCard(project) {
  const title    = escapeHtml(project.title ?? "");
  const detail   = `project.html?id=${encodeURIComponent(project.slug ?? "")}`;
  const badge    = project.badge ? `<span class="badge">${escapeHtml(project.badge)}</span>` : "";
  const demo     = escapeHtml(project.demoLabel ?? "Live demo");

  return `
    <article class="project-card reveal">
      <a class="project-media" href="${detail}" tabindex="-1" aria-hidden="true">
        ${createProjectMedia(project, title)}
      </a>
      <div class="project-body">
        ${badge}
        <h3 class="project-title"><a href="${detail}">${title}</a></h3>
        <p class="project-tagline">${escapeHtml(project.tagline ?? "")}</p>
        ${createChips(project.tech)}
        <div class="project-footer">
          <a class="text-link" href="${detail}">Case study ${icon("arrowRight")}</a>
          <div class="project-icons">
            ${createIconLink(project.github, `${title} source on GitHub`, "github")}
            ${createIconLink(project.demolink, `${title} ${demo.toLowerCase()}`, "external")}
          </div>
        </div>
      </div>
    </article>
  `;
}

export function renderProjectsSection(container, projectsData = {}) {
  const items = Array.isArray(projectsData.items) ? projectsData.items : [];

  container.innerHTML = `
    <div class="container">
      ${createSectionHeader(projectsData.eyebrow, projectsData.heading)}
      <div class="project-grid">
        ${items.map(createProjectCard).join("")}
      </div>
    </div>
  `;
}
