console.log("Portfolio script.js loaded");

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
          <h3>${project.title}</h3>
          <p>${project.description}</p>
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
