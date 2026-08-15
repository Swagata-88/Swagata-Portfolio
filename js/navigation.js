/**
 * ==========================================================================
 * Swagata Debnath — Personal Developer Portfolio
 * JavaScript Module: Navigation (navigation.js)
 * ==========================================================================
 */

export function initNavigation() {
  const navbar = document.getElementById("navbar");
  const hamburger = document.getElementById("hamburger");
  const navMenu = document.getElementById("nav-menu");
  const navOverlay = document.getElementById("mobile-nav-overlay");
  const navLinks = document.querySelectorAll(".nav-link");
  const backToTopBtn = document.getElementById("back-to-top");
  const sections = document.querySelectorAll("section[id]");

  if (!navbar || !hamburger || !navMenu) return;

  // 1. Toggle Mobile Menu
  function toggleMenu(forceClose = false) {
    const isActive = forceClose ? false : !hamburger.classList.contains("active");
    
    hamburger.classList.toggle("active", isActive);
    navMenu.classList.toggle("active", isActive);
    if (navOverlay) {
      navOverlay.classList.toggle("active", isActive);
    }

    hamburger.setAttribute("aria-expanded", String(isActive));
    document.body.style.overflow = isActive ? "hidden" : "";
  }

  hamburger.addEventListener("click", () => toggleMenu());

  if (navOverlay) {
    navOverlay.addEventListener("click", () => toggleMenu(true));
  }

  // 2. Close mobile menu on nav link click
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (hamburger.classList.contains("active")) {
        toggleMenu(true);
      }
    });
  });

  // 3. Navbar scroll effect
  function handleScroll() {
    if (window.scrollY > 40) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }

    // Back to top button visibility
    if (backToTopBtn) {
      if (window.scrollY > 400) {
        backToTopBtn.style.display = "flex";
      } else {
        backToTopBtn.style.display = "none";
      }
    }
  }

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  // 4. Back to top action
  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    });
  }

  // 5. Active section indicator on scroll (IntersectionObserver)
  const observerOptions = {
    root: null,
    rootMargin: "-20% 0px -70% 0px",
    threshold: 0,
  };

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute("id");
        navLinks.forEach((link) => {
          const href = link.getAttribute("href");
          if (href === `#${id}`) {
            link.classList.add("active");
          } else {
            link.classList.remove("active");
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach((section) => sectionObserver.observe(section));
}
