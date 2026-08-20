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
import { initSkills3D } from "./skills3d.js";
import { initTerminal } from "./terminal.js";
import { initTilt } from "./tilt.js";

document.addEventListener("DOMContentLoaded", () => {
  // Initialize all modular subsystems
  initNavigation();
  initTheme();
  initSkills3D();
  initTerminal();
  initProjects();
  initContact();
  initAnimations();
  
  // Re-run tilt on dynamically rendered project cards
  setTimeout(() => {
    initTilt();
  }, 100);
});
