/**
 * ==========================================================================
 * Swagata Debnath — Personal Developer Portfolio
 * JavaScript Module: Animations & Reveal (animations.js)
 * ==========================================================================
 */

export function initAnimations() {
  // Check if user prefers reduced motion
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  const revealElements = document.querySelectorAll(".reveal");

  if (prefersReducedMotion) {
    revealElements.forEach((el) => {
      el.classList.add("reveal-active");
    });
    return;
  }

  const observerOptions = {
    root: null,
    threshold: 0.12,
    rootMargin: "0px 0px -40px 0px",
  };

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("reveal-active");

          // Once revealed, unobserve to keep things lightweight
          observer.unobserve(entry.target);
        }
      });
    },
    observerOptions
  );

  // Observe all existing reveal elements
  revealElements.forEach((el) => revealObserver.observe(el));

  // Watch for dynamically-rendered project cards
  const projectsGrid = document.getElementById("projects-grid");

  if (projectsGrid) {
    const mutationObserver = new MutationObserver(() => {
      const newRevealElements =
        projectsGrid.querySelectorAll(".reveal:not(.reveal-active)");

      newRevealElements.forEach((el) => {
        revealObserver.observe(el);
      });
    });

    mutationObserver.observe(projectsGrid, {
      childList: true,
      subtree: true,
    });
  }
}

/**
 * Global toast notification system.
 * Contact interactions import this function, so it must remain exported from
 * this module even when the reveal implementation changes.
 */
export function showToast(message, type = "info", duration = 3500) {
  let container = document.getElementById("toast-container");

  if (!container) {
    container = document.createElement("div");
    container.id = "toast-container";
    container.className = "toast-container";
    container.setAttribute("aria-live", "polite");
    document.body.appendChild(container);
  }

  const toast = document.createElement("div");
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `
    <span class="toast-icon">
      ${type === "success" ? "✓" : type === "error" ? "✕" : "ℹ"}
    </span>
    <span class="toast-message"></span>
  `;
  toast.querySelector(".toast-message").textContent = message;
  container.appendChild(toast);

  requestAnimationFrame(() => toast.classList.add("toast-show"));

  setTimeout(() => {
    toast.classList.remove("toast-show");
    setTimeout(() => {
      if (container.contains(toast)) container.removeChild(toast);
    }, 300);
  }, duration);
}
