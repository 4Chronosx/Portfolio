import { escapeHtml } from "../utils/escape.js";

function createNavLink(link = {}, base = "") {
  const href = escapeHtml(`${base}${link.href ?? "#"}`);
  const label = escapeHtml(link.label ?? "");

  return `<li><a class="nav-link" href="${href}">${label}</a></li>`;
}

// `base` lets detail pages point section links back at index.html.
export function renderNavbar(container, links = [], { brand = "", base = "" } = {}) {
  container.innerHTML = `
    <nav class="nav-inner" aria-label="Primary">
      <a class="nav-brand" href="${base || "#about"}" aria-label="Home">${escapeHtml(brand)}</a>
      <button class="nav-toggle" aria-expanded="false" aria-controls="nav-links" aria-label="Toggle menu">
        <span></span><span></span>
      </button>
      <ul class="nav-links" id="nav-links">
        ${links.map((link) => createNavLink(link, base)).join("")}
      </ul>
    </nav>
  `;

  const toggle = container.querySelector(".nav-toggle");
  const setOpen = (open) => {
    container.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
  };

  toggle.addEventListener("click", () => setOpen(!container.classList.contains("is-open")));
  container.querySelectorAll(".nav-link").forEach((a) => a.addEventListener("click", () => setOpen(false)));

  const onScroll = () => container.classList.toggle("is-scrolled", window.scrollY > 8);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

export function trackActiveSection(container) {
  if (!("IntersectionObserver" in window)) return;

  const links = [...container.querySelectorAll('.nav-link[href^="#"]')];
  const byId = new Map(links.map((a) => [a.getAttribute("href").slice(1), a]));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((a) => a.classList.remove("active"));
        byId.get(entry.target.id)?.classList.add("active");
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );

  byId.forEach((_, id) => {
    const section = document.getElementById(id);
    if (section) observer.observe(section);
  });
}
