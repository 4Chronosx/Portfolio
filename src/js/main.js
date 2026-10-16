import { renderNavbar, trackActiveSection } from "./components/navbar.js";
import { renderWelcomeSection } from "./components/welcome.js";
import { renderProjectsSection } from "./components/projects.js";
import { renderExperienceSection } from "./components/experience.js";
import { renderAchievementsSection } from "./components/achievements.js";
import { renderTechStackSection } from "./components/techStack.js";
import { renderContactSection, renderFooter } from "./components/contact.js";
import { loadPortfolioData } from "./utils/data.js";
import { initReveal } from "./utils/reveal.js";

function getRequiredElement(selector) {
  const element = document.querySelector(selector);

  if (!element) {
    throw new Error(`Missing required element: ${selector}`);
  }

  return element;
}

function renderPortfolio(data) {
  if (data.site?.title) {
    document.title = data.site.title;
  }

  const navbar = getRequiredElement("#navbar");

  renderNavbar(navbar, data.navbar, { brand: data.site?.brand });
  renderWelcomeSection(getRequiredElement("#about"), data.welcome);
  renderProjectsSection(getRequiredElement("#work"), data.projects);
  renderExperienceSection(getRequiredElement("#experience"), data);
  renderAchievementsSection(getRequiredElement("#wins"), data.achievements);
  renderTechStackSection(getRequiredElement("#stack"), data.techStack);
  renderContactSection(getRequiredElement("#contact"), data.contact);
  renderFooter(getRequiredElement("#footer"), data.site);

  trackActiveSection(navbar);
  initReveal();
}

async function bootstrap() {
  try {
    const portfolioData = await loadPortfolioData();
    renderPortfolio(portfolioData);

    // Content renders after load, so re-apply any #hash from the URL.
    if (location.hash) {
      document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView();
    }
  } catch (error) {
    console.error("Unable to render portfolio from JSON data.", error);
  }
}

bootstrap();
