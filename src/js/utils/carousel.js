import { escapeHtml } from "./escape.js";
import { icon } from "../components/icons.js";

export function buildCarousel(images, alt) {
  if (!images.length) return "";

  if (images.length === 1) {
    return `<figure class="media-frame"><img src="${escapeHtml(images[0])}" alt="${alt}" class="media-frame-img" /></figure>`;
  }

  const slides = images
    .map((src, i) => `
      <div class="carousel-slide" role="group" aria-roledescription="slide" aria-label="${i + 1} of ${images.length}">
        <img src="${escapeHtml(src)}" alt="${alt} screenshot ${i + 1}" loading="${i === 0 ? "eager" : "lazy"}" />
      </div>`)
    .join("");

  const dots = images
    .map((_, i) => `<button class="carousel-dot${i === 0 ? " active" : ""}" aria-label="Go to slide ${i + 1}"></button>`)
    .join("");

  return `
    <div class="carousel media-frame" tabindex="0" aria-roledescription="carousel" aria-label="${alt} screenshots">
      <div class="carousel-viewport">
        <div class="carousel-track">${slides}</div>
      </div>
      <button class="carousel-btn carousel-prev" aria-label="Previous slide">${icon("chevronLeft")}</button>
      <button class="carousel-btn carousel-next" aria-label="Next slide">${icon("chevronRight")}</button>
      <div class="carousel-dots">${dots}</div>
    </div>`;
}

// Portrait phone screenshots read better side by side than one at a time in a wide frame.
export function buildPhoneGallery(images, alt) {
  if (!images.length) return "";

  return `
    <div class="phone-gallery" tabindex="0" role="region" aria-label="${alt} screenshots — scroll horizontally">
      ${images.map((src, i) => `<img class="phone-shot" src="${escapeHtml(src)}" alt="${alt} screenshot ${i + 1}" loading="${i < 4 ? "eager" : "lazy"}" />`).join("")}
    </div>`;
}

export function initCarousel(root) {
  const track = root.querySelector(".carousel-track");
  const dots  = root.querySelectorAll(".carousel-dot");
  const total = root.querySelectorAll(".carousel-slide").length;
  let current = 0;

  function goTo(index) {
    current = (index + total) % total;
    track.style.transform = `translateX(-${current * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle("active", i === current));
  }

  root.querySelector(".carousel-prev").addEventListener("click", () => goTo(current - 1));
  root.querySelector(".carousel-next").addEventListener("click", () => goTo(current + 1));
  dots.forEach((dot, i) => dot.addEventListener("click", () => goTo(i)));

  root.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") goTo(current - 1);
    if (e.key === "ArrowRight") goTo(current + 1);
  });

  let startX = null;
  root.addEventListener("touchstart", (e) => { startX = e.touches[0].clientX; }, { passive: true });
  root.addEventListener("touchend", (e) => {
    if (startX === null) return;
    const delta = e.changedTouches[0].clientX - startX;
    if (Math.abs(delta) > 40) goTo(current + (delta < 0 ? 1 : -1));
    startX = null;
  });
}
