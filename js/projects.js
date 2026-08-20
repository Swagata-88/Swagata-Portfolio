/**
 * ==========================================================================
 * Swagata Debnath — Personal Developer Portfolio
 * JavaScript Module: Projects Data & Rendering (projects.js)
 * ==========================================================================
 */

/**
 * Verified Projects Data Source
 * Easily add, edit, or remove projects by modifying this array.
 * Note: If github or demo is empty (""), the button will not be displayed.
 */
export const projectsData = [
  {
    id: "aqi-prediction",
    title: "AQI Prediction",
    category: "ml",
    categoryLabel: "Machine Learning",
    description:
      "A machine-learning project focused on Air Quality Index prediction using historical air-quality data from Kolkata and Bangalore. Includes comprehensive data preprocessing, exploratory data analysis (EDA), visualization, and predictive model development.",
    technologies: ["Python", "Pandas", "NumPy", "Matplotlib", "Scikit-learn"],
    github: "https://github.com/Swagata-88/AQI-Prediction-ML",
    demo: "",
    featured: true,
  },
  {
    id: "helplink-ai",
    title: "HelpLink AI — Hack2Skill",
    category: "hackathon",
    categoryLabel: "Hackathon Prototype",
    description:
      "An AI-based prototype developed during the Hack2Skill hackathon to address a real-world problem through technology. Focuses on intelligent assistance and practical digital workflows.",
    technologies: ["Artificial Intelligence", "Python", "Problem Solving"],
    github: "https://github.com/Swagata-88/helplink-ai",
    demo: "",
    featured: true,
  },
  {
  id: "tic-tac-toe",
  title: "Tic-Tac-Toe Game",
  category: "web",
  categoryLabel: "Web Development",
  description:
    "A modern browser-based Tic-Tac-Toe game featuring two-player and CPU modes, score tracking, win and draw detection, animations, and sound effects.",
  technologies: ["HTML5", "CSS3", "JavaScript (ES6+)", "Vercel"],
  image: "assets/images/tic-tac-toe.gif",
  github: "https://github.com/Swagata-88/TIC-TAC-TOE",
  demo: "https://tic-tac-toe-gamma-woad.vercel.app/",
  featured: false,
  },
];

/**
 * Initializes project rendering and category filter listeners
 */
export function initProjects() {
  const projectsGrid = document.getElementById("projects-grid");
  const filterButtons = document.querySelectorAll(".filter-btn");

  if (!projectsGrid) return;

  // Initial render with all projects
  renderProjects(projectsData, projectsGrid);

  // Setup category filter click events
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      filterButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");

      const selectedCategory = button.getAttribute("data-filter");
      if (selectedCategory === "all") {
        renderProjects(projectsData, projectsGrid);
      } else {
        const filtered = projectsData.filter(
          (project) => project.category === selectedCategory
        );
        renderProjects(filtered, projectsGrid);
      }
    });
  });
}

/**
 * Renders the project cards inside the target container
 * @param {Array} projects - List of project objects
 * @param {HTMLElement} container - DOM container element
 */
function renderProjects(projects, container) {
  if (projects.length === 0) {
    container.innerHTML = `
      <div class="no-projects-msg">
        <p>No projects found in this category yet. Check back soon!</p>
      </div>
    `;
    return;
  }

  container.innerHTML = projects
    .map((project) => {
      // Conditionally render action buttons
      const githubBtn = project.github
        ? `<a href="${escapeHtml(project.github)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm" aria-label="View ${escapeHtml(project.title)} source on GitHub">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
            </svg>
            GitHub
          </a>`
        : "";

      const demoBtn = project.demo
        ? `<a href="${escapeHtml(project.demo)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm" aria-label="View ${escapeHtml(project.title)} live demo">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
              <polyline points="15 3 21 3 21 9"></polyline>
              <line x1="10" y1="14" x2="21" y2="3"></line>
            </svg>
            Live Demo
          </a>`
        : "";

      const techBadges = project.technologies
        .map((tech) => `<span class="tech-tag">${escapeHtml(tech)}</span>`)
        .join("");

      return `
        <article class="project-card" data-category="${project.category}">
      ${
        project.image
        ? `<div class="project-image">
            <img src="${escapeHtml(project.image)}" alt="${escapeHtml(project.title)} preview" loading="lazy">
          </div>`
        : ""
      }

          <div>
            <div class="project-header">
              <span class="project-type-tag">${escapeHtml(project.categoryLabel)}</span>
            </div>
            <h3 class="project-title">${escapeHtml(project.title)}</h3>
            <p class="project-description">${escapeHtml(project.description)}</p>
          </div>
          <div>
            <div class="project-tech-stack">
              ${techBadges}
            </div>
            ${githubBtn || demoBtn ? `<div class="project-actions">${githubBtn} ${demoBtn}</div>` : ""}
          </div>
        </article>
      `;
    })
    .join("");
}

/**
 * Escapes HTML characters for security
 */
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
