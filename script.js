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
   2. FEATURED PROJECTS & MOBILE MENU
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

  reposStatus.textContent = "Loading...";
  reposStatus.classList.remove("is-hidden", "is-error");
  reposGrid.innerHTML = "";

  try {
    const response = await fetch(GITHUB_API_URL);

    if (!response.ok) {
      throw new Error(`GitHub API error (Status ${response.status})`);
    }

    const data = await response.json();

    allRepos = data.sort((a, b) => {
      if (b.stargazers_count !== a.stargazers_count) {
        return b.stargazers_count - a.stargazers_count;
      }
      return new Date(b.updated_at) - new Date(a.updated_at);
    });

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

/* =========================================
   4. WEEK 4: CLIENT-SIDE CONTACT FORM VALIDATION
   ========================================= */
const contactForm = document.querySelector("#contact-form");
const nameInput = document.querySelector("#contact-name");
const emailInput = document.querySelector("#contact-email");
const messageInput = document.querySelector("#contact-message");

const nameError = document.querySelector("#name-error");
const emailError = document.querySelector("#email-error");
const messageError = document.querySelector("#message-error");
const formStatus = document.querySelector("#form-status");

function setFieldError(inputEl, errorEl, message) {
  if (!inputEl || !errorEl) return;
  errorEl.textContent = message;
  if (message) {
    inputEl.classList.add("has-error");
    inputEl.setAttribute("aria-invalid", "true");
  } else {
    inputEl.classList.remove("has-error");
    inputEl.removeAttribute("aria-invalid");
  }
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validateContactForm() {
  let isValid = true;

  const nameValue = nameInput.value.trim();
  const emailValue = emailInput.value.trim();
  const messageValue = messageInput.value.trim();

  if (!nameValue) {
    setFieldError(nameInput, nameError, "Please enter your full name.");
    isValid = false;
  } else {
    setFieldError(nameInput, nameError, "");
  }

  if (!emailValue) {
    setFieldError(emailInput, emailError, "Please enter your email address.");
    isValid = false;
  } else if (!isValidEmail(emailValue)) {
    setFieldError(emailInput, emailError, "Please enter a valid email address (e.g., name@example.com).");
    isValid = false;
  } else {
    setFieldError(emailInput, emailError, "");
  }

  if (!messageValue) {
    setFieldError(messageInput, messageError, "Please enter a message.");
    isValid = false;
  } else if (messageValue.length < 20) {
    setFieldError(
      messageInput,
      messageError,
      `Message must be at least 20 characters (currently ${messageValue.length}/20).`
    );
    isValid = false;
  } else {
    setFieldError(messageInput, messageError, "");
  }

  return isValid;
}

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    formStatus.textContent = "";
    formStatus.className = "form-status";

    const isFormValid = validateContactForm();

    if (!isFormValid) {
      formStatus.textContent = "Please fix the highlighted errors above before submitting.";
      formStatus.classList.add("is-error");

      const firstInvalid = contactForm.querySelector(".has-error");
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    const senderName = nameInput.value.trim();
    formStatus.textContent = `Thank you, ${senderName}! Your message has been validated and sent successfully.`;
    formStatus.classList.add("is-success");
    contactForm.reset();
  });

  // Clear field errors live as the user corrects their input
  [nameInput, emailInput, messageInput].forEach((field) => {
    field.addEventListener("input", () => {
      if (field.classList.contains("has-error")) {
        validateContactForm();
      }
    });
  });
}
