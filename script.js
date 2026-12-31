console.log("Portfolio script.js loaded");

/* =========================================
   1. DARK MODE TOGGLE & LOCALSTORAGE
   ========================================= */
const themeToggle = document.querySelector("#theme-toggle");
const THEME_STORAGE_KEY = "portfolio-theme";

function applyTheme(theme) {
  const isDark = theme === "dark";
  document.body.classList.toggle("dark", isDark);

  if (themeToggle) {
    themeToggle.textContent = isDark ? "☀️ Light" : "🌙 Dark";
    themeToggle.setAttribute(
      "aria-label",
      isDark ? "Switch to light mode" : "Switch to dark mode"
    );
  }
}

// Apply saved theme immediately on page load
const savedTheme = localStorage.getItem(THEME_STORAGE_KEY) || "light";
applyTheme(savedTheme);

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const nextTheme = document.body.classList.contains("dark") ? "light" : "dark";
    applyTheme(nextTheme);
    localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
  });
}

/* =========================================
   2. FEATURED PROJECTS (WEEK 2)
   ========================================= */
const projects = [
  {
    title: "Online Food Ordering & Delivery App",
    description:
      "A full-stack web application for browsing menus, managing a cart, and placing orders.",
    tags: ["HTML/CSS", "JavaScript"],
    link: "https://github.com/laksmi2712/food-web-app"
  },
  {
    title: "Personal Developer Portfolio",
    description:
      "A semantic single-page portfolio built from scratch using HTML5 and CSS3.",
    tags: ["HTML/CSS"],
    link: "#home"
  },
  {
    title: "Responsive E-Commerce Storefront",
    description:
      "A multi-page online shopping website featuring product grids, single-product detail views, and a responsive cart layout built with HTML, CSS, and JavaScript.",
    tags: ["HTML/CSS", "JavaScript"],
    link: "https://github.com/laksmi2712/Ecommerce-website-frontend"
  }
];

const projectsGrid =
  document.querySelector("#projects-grid") ||
  document.querySelector(".projects-grid");
const filterButtons = document.querySelectorAll(".filter-btn");
const menuToggle = document.querySelector(".menu-toggle");
const navMenu =
  document.querySelector("#site-nav") ||
  document.querySelector("#nav-links") ||
  document.querySelector(".nav-links");

function renderProjects(selectedTag = "All") {
  if (!projectsGrid) return;

  const filtered =
    selectedTag === "All"
      ? projects
      : projects.filter((project) => project.tags.includes(selectedTag));

  projectsGrid.innerHTML = "";

  if (filtered.length === 0) {
    projectsGrid.innerHTML = "<p>No projects match this filter yet.</p>";
    return;
  }

  projectsGrid.innerHTML = filtered
    .map(
      (project) => `
        <article class="project-card">
          <div>
            <h3>${project.title}</h3>
            <p>${project.description}</p>
          </div>
          <div>
            <div class="project-tags">
              ${project.tags
                .map((tag) => `<span class="tag">${tag}</span>`)
                .join("")}
            </div>
            <a
              href="${project.link}"
              target="_blank"
              rel="noopener noreferrer"
              class="project-link"
            >View Project →</a>
          </div>
        </article>
      `
    )
    .join("");
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedTag = button.dataset.filter || "All";

    filterButtons.forEach((btn) => btn.classList.remove("is-active"));
    button.classList.add("is-active");

    renderProjects(selectedTag);
  });
});

if (menuToggle && navMenu) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

renderProjects("All");

/* =========================================
   3. GITHUB REPOSITORIES API & LANGUAGE FILTER
   ========================================= */
const GITHUB_USERNAME = "laksmi2712";
const GITHUB_API_URL = `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100`;

const reposGrid = document.querySelector("#repos-grid");
const reposStatus = document.querySelector("#repos-status");
const languageFilter = document.querySelector("#language-filter");

let allRepos = [];

function populateLanguageFilter(repos) {
  if (!languageFilter) return;

  const languages = [
    ...new Set(repos.map((repo) => repo.language).filter(Boolean))
  ].sort();

  languageFilter.innerHTML =
    `<option value="All">All Languages (${repos.length})</option>` +
    languages
      .map((lang) => `<option value="${lang}">${lang}</option>`)
      .join("");
}

function renderRepos(selectedLanguage = "All") {
  if (!reposGrid) return;

  const filteredRepos =
    selectedLanguage === "All"
      ? allRepos
      : allRepos.filter((repo) => repo.language === selectedLanguage);

  if (filteredRepos.length === 0) {
    reposGrid.innerHTML = "<p>No public repositories found for this filter.</p>";
    return;
  }

  reposGrid.innerHTML = filteredRepos
    .map((repo) => {
      const description = repo.description || "No description yet";
      const language = repo.language || "Other";
      const stars = repo.stargazers_count ?? 0;

      return `
        <article class="repo-card">
          <div>
            <h3>${repo.name}</h3>
            <p>${description}</p>
          </div>
          <div>
            <div class="repo-meta">
              <span class="tag">💻 ${language}</span>
              <span class="tag">⭐ ${stars}</span>
            </div>
            <a
              href="${repo.html_url}"
              target="_blank"
              rel="noopener noreferrer"
              class="repo-link"
            >View Repository →</a>
          </div>
        </article>
      `;
    })
    .join("");
}

async function loadRepos() {
  if (!reposGrid || !reposStatus) return;

  // Show loading state before fetching
  reposStatus.textContent = "Loading...";
  reposStatus.classList.remove("is-hidden", "is-error");
  reposGrid.innerHTML = "";

  try {
    const response = await fetch(GITHUB_API_URL);

    if (!response.ok) {
      throw new Error(`GitHub API error (Status ${response.status})`);
    }

    const data = await response.json();

    // Sort by stars descending first, then by most recently updated
    allRepos = data.sort((a, b) => {
      if (b.stargazers_count !== a.stargazers_count) {
        return b.stargazers_count - a.stargazers_count;
      }
      return new Date(b.updated_at) - new Date(a.updated_at);
    });

    // Remove loading message once data arrives
    reposStatus.textContent = "";
    reposStatus.classList.add("is-hidden");

    populateLanguageFilter(allRepos);
    renderRepos("All");
  } catch (error) {
    console.error("Failed to fetch GitHub repositories:", error);
    reposStatus.textContent =
      "Unable to load GitHub repositories right now. Please check your connection or try again later.";
    reposStatus.classList.remove("is-hidden");
    reposStatus.classList.add("is-error");
  }
}

if (languageFilter) {
  languageFilter.addEventListener("change", (event) => {
    renderRepos(event.target.value);
  });
}

loadRepos();
