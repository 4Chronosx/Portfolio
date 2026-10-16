import { renderNavbar } from "../components/navbar.js";
import { icon } from "../components/icons.js";
import { createChips } from "../components/sectionHeader.js";
import { createProjectMedia } from "../components/projects.js";
import { escapeHtml } from "../utils/escape.js";
import { findItem, getImages, getNeighbors, loadPortfolioData } from "../utils/data.js";
import { buildCarousel, buildPhoneGallery, initCarousel } from "../utils/carousel.js";

function createActionLink(href, label, iconName, variant, fallback) {
  if (!href) {
    return `<span class="btn btn--ghost is-disabled" aria-disabled="true">${icon(iconName)} ${fallback}</span>`;
  }
  return `<a class="btn ${variant}" href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer">${icon(iconName)} ${label}</a>`;
}

function createPager(items, index) {
  const { prev, next } = getNeighbors(items, index);
  if (!prev || !next) return "";

  const link = (item, dir) => `
    <a class="pager-link pager-link--${dir}" href="project.html?id=${encodeURIComponent(item.slug)}">
      <span class="pager-label">${dir === "prev" ? `${icon("arrowLeft")} Previous` : `Next ${icon("arrowRight")}`}</span>
      <span class="pager-title">${escapeHtml(item.title ?? "")}</span>
    </a>`;

  return `<nav class="pager" aria-label="More projects">${link(prev, "prev")}${link(next, "next")}</nav>`;
}

function renderNotFound(container) {
  container.innerHTML = `
    <div class="container detail-not-found">
      <h1>Project not found</h1>
      <p>It may have been moved or removed.</p>
      <a class="btn btn--primary" href="index.html#work">${icon("arrowLeft")} Back to projects</a>
    </div>`;
}

async function bootstrap() {
  const id   = new URLSearchParams(window.location.search).get("id") ?? "0";
  const data = await loadPortfolioData();

  const navbar = document.querySelector("#navbar");
  if (navbar) renderNavbar(navbar, data.navbar, { brand: data.site?.brand, base: "index.html" });

  const container = document.querySelector("#detail-page");
  if (!container) return;

  const items = data.projects?.items ?? [];
  const found = findItem(items, id);
  if (!found) return renderNotFound(container);

  const { item, index } = found;
  const title  = escapeHtml(item.title ?? "");
  const images = getImages(item);
  // images[0] is the card thumbnail; the gallery shows the rest when there are more.
  const gallery = images.length > 1 ? images.slice(1) : images;
  const media = item.device === "mobile" && images.length
    ? buildPhoneGallery(images, title)
    : gallery.length ? buildCarousel(gallery, title) : `<div class="media-frame">${createProjectMedia(item, title)}</div>`;
  // Extra phone screenshots for projects whose main gallery is desktop.
  const mobileImages = Array.isArray(item.mobileImages) ? item.mobileImages.filter(Boolean) : [];
  const mobileMedia = mobileImages.length
    ? `<section class="detail-mobile">
         <h2 class="detail-heading">Mobile app</h2>
         ${buildPhoneGallery(mobileImages, `${title} mobile`)}
       </section>`
    : "";

  document.title = `${item.title} — ${data.site?.title ?? "Portfolio"}`;

  const highlights = Array.isArray(item.highlights) && item.highlights.length
    ? `<h2 class="detail-heading">What I did</h2>
       <ul class="bullets">${item.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}</ul>`
    : "";

  container.innerHTML = `
    <article class="container detail">
      <a href="index.html#work" class="back-link">${icon("arrowLeft")} All projects</a>
      <header class="detail-header">
        ${item.badge ? `<span class="badge">${escapeHtml(item.badge)}</span>` : ""}
        <h1 class="detail-title">${title}</h1>
        <p class="detail-tagline">${escapeHtml(item.tagline ?? "")}</p>
        <div class="detail-actions">
          ${createActionLink(item.demolink, escapeHtml(item.demoLabel ?? "Live demo"), "external", "btn--primary", "Demo coming soon")}
          ${createActionLink(item.github, "Source code", "github", "btn--ghost", escapeHtml(item.githubNote ?? "Source coming soon"))}
        </div>
      </header>
      ${media}
      ${mobileMedia}
      <div class="detail-grid">
        <div class="detail-main">
          <h2 class="detail-heading">Overview</h2>
          <p class="detail-text">${escapeHtml(item.description ?? "")}</p>
          ${highlights}
        </div>
        <aside class="detail-aside">
          <h2 class="detail-heading">Built with</h2>
          ${createChips(item.tech)}
        </aside>
      </div>
      ${createPager(items, index)}
    </article>
  `;

  const carousel = container.querySelector(".carousel");
  if (carousel) initCarousel(carousel);
}

bootstrap().catch((error) => console.error("Unable to render project.", error));
