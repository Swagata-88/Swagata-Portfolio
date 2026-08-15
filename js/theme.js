/**
 * ==========================================================================
 * Swagata Debnath — Personal Developer Portfolio
 * JavaScript Module: Theme Management (theme.js)
 * ==========================================================================
 */

const THEME_STORAGE_KEY = "swagata_portfolio_theme";
const THEME_DARK = "dark";
const THEME_LIGHT = "light";

export function initTheme() {
  const themeToggleBtn = document.getElementById("theme-toggle");
  
  // 1. Determine Initial Theme (Stored > System Preference > Default Dark)
  const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
  
  if (savedTheme) {
    applyTheme(savedTheme);
  } else {
    // Check system preference
    const prefersLight = window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches;
    // Dark mode is default per requirements unless user system explicitly prefers light
    applyTheme(prefersLight ? THEME_LIGHT : THEME_DARK);
  }

  // 2. Add Event Listener to Theme Toggle Button
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
      const currentTheme = document.documentElement.getAttribute("data-theme") || THEME_DARK;
      const newTheme = currentTheme === THEME_DARK ? THEME_LIGHT : THEME_DARK;
      
      applyTheme(newTheme);
      localStorage.setItem(THEME_STORAGE_KEY, newTheme);
    });
  }

  // 3. Listen for OS theme changes if user hasn't explicitly set preference
  if (window.matchMedia) {
    window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (e) => {
      if (!localStorage.getItem(THEME_STORAGE_KEY)) {
        applyTheme(e.matches ? THEME_DARK : THEME_LIGHT);
      }
    });
  }
}

/**
 * Applies the given theme to the document root element
 * @param {string} theme - "dark" | "light"
 */
function applyTheme(theme) {
  const root = document.documentElement;
  const themeToggleBtn = document.getElementById("theme-toggle");

  if (theme === THEME_LIGHT) {
    root.setAttribute("data-theme", THEME_LIGHT);
    if (themeToggleBtn) {
      themeToggleBtn.setAttribute("aria-label", "Switch to dark theme");
      themeToggleBtn.setAttribute("title", "Switch to dark theme");
    }
  } else {
    root.setAttribute("data-theme", THEME_DARK);
    if (themeToggleBtn) {
      themeToggleBtn.setAttribute("aria-label", "Switch to light theme");
      themeToggleBtn.setAttribute("title", "Switch to light theme");
    }
  }
}
