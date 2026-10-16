import { renderNavbar } from "../components/navbar.js";
import { icon } from "../components/icons.js";
import { escapeHtml } from "../utils/escape.js";
import { findItem, getImages, loadPortfolioData } from "../utils/data.js";
import { buildCarousel, initCarousel } from "../utils/carousel.js";

function renderNotFound(container) {
  container.innerHTML = `
    <div class="container detail-not-found">
      <h1>Achievement not found</h1>
      <p>It may have been moved or removed.</p>
      <a class="btn btn--primary" href="index.html#wins">${icon("arrowLeft")} Back to wins</a>
    </div>`;
}

function createFacts(facts = []) {
  if (!Array.isArray(facts) || !facts.length) return "";
  return `
    <dl class="fact-grid">
      ${facts.map((f) => `<div class="fact-cell"><dt>${escapeHtml(f.label ?? "")}</dt><dd>${escapeHtml(f.value ?? "")}</dd></div>`).join("")}
    </dl>`;
}

function createStory(item) {
  const paragraphs = Array.isArray(item.story) && item.story.length
    ? item.story
    : [item.details ?? item.description ?? ""];
  return paragraphs.map((p) => `<p class="detail-text">${escapeHtml(p)}</p>`).join("");
}

function createHighlights(highlights = []) {
  if (!Array.isArray(highlights) || !highlights.length) return "";
  return `
    <h2 class="detail-heading">What I did</h2>
    <ul class="bullets">${highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}</ul>`;
}

function createAside(item, projects = []) {
  const project = item.project ? projects.find((p) => p.slug === item.project) : null;
  const links = Array.isArray(item.links) ? item.links : [];
  if (!project && !links.length) return "";

  return `
    <aside class="detail-aside">
      ${project ? `
        <h2 class="detail-heading">The project</h2>
        <a class="text-link" href="project.html?id=${encodeURIComponent(project.slug)}">${escapeHtml(project.title ?? "")} case study ${icon("arrowRight")}</a>` : ""}
      ${links.length ? `
        <h2 class="detail-heading">Coverage</h2>
        <ul class="source-list">
          ${links.map((l) => `<li><a class="source-link" href="${escapeHtml(l.href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(l.label ?? "")} ${icon("external")}</a></li>`).join("")}
        </ul>` : ""}
    </aside>`;
}

async function bootstrap() {
  const id   = new URLSearchParams(window.location.search).get("id") ?? "0";
  const data = await loadPortfolioData();

  const navbar = document.querySelector("#navbar");
  if (navbar) renderNavbar(navbar, data.navbar, { brand: data.site?.brand, base: "index.html" });

  const container = document.querySelector("#detail-page");
  if (!container) return;

  const found = findItem(data.achievements?.items, id);
  if (!found) return renderNotFound(container);

  const { item } = found;
  const title  = escapeHtml(item.title ?? "");
  const event  = escapeHtml(item.event ?? "");
  const images = getImages(item);

  document.title = `${item.title} · ${item.event} — ${data.site?.title ?? "Portfolio"}`;

  container.innerHTML = `
    <article class="container detail">
      <a href="index.html#wins" class="back-link">${icon("arrowLeft")} All wins</a>
      <header class="detail-header">
        <span class="badge">${title}</span>
        <h1 class="detail-title">${event}</h1>
        <p class="detail-tagline">${escapeHtml(item.description ?? item.date ?? "")}</p>
      </header>
      ${createFacts(item.facts)}
      ${buildCarousel(images, `${title}, ${event}`)}
      <div class="detail-grid">
        <div class="detail-main">
          <h2 class="detail-heading">The story</h2>
          ${createStory(item)}
          ${createHighlights(item.highlights)}
        </div>
        ${createAside(item, data.projects?.items)}
      </div>
    </article>
  `;

  const carousel = container.querySelector(".carousel");
  if (carousel) initCarousel(carousel);
}

bootstrap().catch((error) => console.error("Unable to render achievement.", error));
