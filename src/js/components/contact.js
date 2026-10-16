import { escapeHtml } from "../utils/escape.js";
import { icon } from "./icons.js";

function createSocialLink(link = {}) {
  const href     = escapeHtml(link.href ?? "#");
  const label    = escapeHtml(link.label ?? "");
  const external = /^https?:/.test(link.href ?? "") ? ' target="_blank" rel="noopener noreferrer"' : "";

  return `<li><a class="social-link" href="${href}"${external}>${icon(link.icon)}<span>${label}</span></a></li>`;
}

function initCopyButton(button, email) {
  const label = button.querySelector("span");

  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(email);
      label.textContent = "Copied!";
    } catch (error) {
      console.error("Unable to copy email.", error);
      label.textContent = "Copy failed";
    }
    setTimeout(() => { label.textContent = "Copy email"; }, 2000);
  });
}

export function renderContactSection(container, contactData = {}) {
  const email = contactData.email ?? "";
  const links = Array.isArray(contactData.links) ? contactData.links : [];

  container.innerHTML = `
    <div class="container">
      <div class="contact-card reveal">
        <p class="eyebrow">${escapeHtml(contactData.eyebrow ?? "")}</p>
        <h2 class="contact-title">${escapeHtml(contactData.heading ?? "")}</h2>
        <p class="contact-sub">${escapeHtml(contactData.subheading ?? "")}</p>
        ${email ? `
          <div class="contact-actions">
            <a class="btn btn--primary btn--lg" href="mailto:${escapeHtml(email)}">${icon("mail")} Say hello</a>
            <button class="btn btn--ghost btn--lg copy-email" type="button">${icon("copy")} <span>Copy email</span></button>
          </div>` : ""}
        <ul class="social-links">${links.map(createSocialLink).join("")}</ul>
      </div>
    </div>
  `;

  const copyButton = container.querySelector(".copy-email");
  if (copyButton) initCopyButton(copyButton, email);
}

export function renderFooter(container, site = {}) {
  container.innerHTML = `
    <div class="container footer-inner">
      <p>© ${new Date().getFullYear()} · ${escapeHtml(site.footer ?? "")}</p>
      <a class="text-link" href="#about">Back to top ${icon("arrowUp")}</a>
    </div>
  `;
}
