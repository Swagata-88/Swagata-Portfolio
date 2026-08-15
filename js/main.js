/**
 * ==========================================================================
 * Swagata Debnath — Personal Developer Portfolio
 * JavaScript Module: Main Entry Point (main.js)
 * ==========================================================================
 */

import { initNavigation } from "./navigation.js";
import { initTheme } from "./theme.js";
import { initAnimations } from "./animations.js";
import { initProjects } from "./projects.js";
import { initContact } from "./contact.js";

document.addEventListener("DOMContentLoaded", () => {
  // Initialize all modular subsystems
  initNavigation();
  initTheme();
  initAnimations();
  initProjects();
  initContact();
});
