/**
 * ==========================================================================
 * Swagata Debnath — Personal Developer Portfolio
 * JavaScript Module: Interactive 3D Quantum Skill Sphere (skills3d.js)
 * ==========================================================================
 */

// Verified Skill Nodes Data
export const skills3DData = [
  // Programming Languages
  {
    name: "Python",
    category: "languages",
    categoryLabel: "Programming Language",
    color: "#38bdf8", // Sky Blue
    icon: "PY",
    desc: "Primary language for Data Science & ML. Used for dataset preprocessing, model training, and analytical computation in AQI prediction.",
    stats: "Data Science • ML Core • Scripting",
  },
  {
    name: "C++",
    category: "languages",
    categoryLabel: "Programming Language",
    color: "#60a5fa", // Blue
    icon: "C++",
    desc: "Utilized for core algorithmic problem solving, Object-Oriented Programming (OOP), and computational efficiency.",
    stats: "Algorithms • OOP • Performance",
  },
  {
    name: "C",
    category: "languages",
    categoryLabel: "Programming Language",
    color: "#93c5fd", // Light Blue
    icon: "C",
    desc: "Foundational low-level systems programming, pointers, memory allocation, and data structures.",
    stats: "Memory Management • Foundations",
  },

  // Web Development
  {
    name: "HTML5",
    category: "web",
    categoryLabel: "Web Development",
    color: "#fb923c", // Orange
    icon: "H5",
    desc: "Semantic structure, web accessibility standards (ARIA), SEO meta optimization, and clean DOM architecture.",
    stats: "Semantic Markup • Accessibility",
  },
  {
    name: "CSS3",
    category: "web",
    categoryLabel: "Web Development",
    color: "#38bdf8", // Sky
    icon: "CS",
    desc: "Modern responsive layouts (Flexbox, Grid), CSS custom properties, GPU-accelerated keyframe animations, and design tokens.",
    stats: "Responsive Design • Modern UI",
  },
  {
    name: "JavaScript",
    category: "web",
    categoryLabel: "Web Development",
    color: "#facc15", // Yellow
    icon: "JS",
    desc: "Modern ES6+ Modules, asynchronous event handling, interactive DOM manipulation, and dynamic client-side architecture.",
    stats: "ES6+ Modules • Asynchronous Logic",
  },

  // Data & Machine Learning
  {
    name: "NumPy",
    category: "ml",
    categoryLabel: "Data & ML",
    color: "#818cf8", // Indigo
    icon: "NP",
    desc: "High-performance multidimensional array computing, linear algebra, vectorization, and mathematical modeling.",
    stats: "Matrix Math • Vectorization",
  },
  {
    name: "Pandas",
    category: "ml",
    categoryLabel: "Data & ML",
    color: "#a78bfa", // Purple
    icon: "PD",
    desc: "Data wrangling, dataset cleaning, feature engineering, and time-series analysis on Kolkata & Bangalore AQI datasets.",
    stats: "Data Wrangling • EDA",
  },
  {
    name: "Scikit-learn",
    category: "ml",
    categoryLabel: "Data & ML",
    color: "#c084fc", // Violet
    icon: "SK",
    desc: "Machine learning model pipelines, predictive regression, classification, cross-validation, and evaluation metrics.",
    stats: "Model Pipelines • Regression",
  },
  {
    name: "Matplotlib",
    category: "ml",
    categoryLabel: "Data & ML",
    color: "#f472b6", // Pink
    icon: "MP",
    desc: "Exploratory data visualization, correlation heatmaps, pollutant trend charts, and distribution plots.",
    stats: "Visual Analytics • Charts",
  },

  // Tools & Platforms
  {
    name: "Git",
    category: "tools",
    categoryLabel: "DevOps & Tools",
    color: "#f87171", // Red
    icon: "GT",
    desc: "Distributed version control, branch management, commit histories, merge workflows, and collaborative codebase tracking.",
    stats: "Version Control • Workflows",
  },
  {
    name: "GitHub",
    category: "tools",
    categoryLabel: "DevOps & Tools",
    color: "#34d399", // Emerald
    icon: "GH",
    desc: "Repository management, open-source project collaboration, issue tracking, and automated CI/CD static deployments.",
    stats: "Remote Repos • CI/CD",
  },
  {
    name: "VS Code",
    category: "tools",
    categoryLabel: "DevOps & Tools",
    color: "#22d3ee", // Cyan
    icon: "VS",
    desc: "Primary integrated development environment configured with linters, debugging tools, extensions, and live servers.",
    stats: "Development Environment",
  },
];

export function initSkills3D() {
  const canvas = document.getElementById("skills-3d-canvas");
  const viewport = document.querySelector(".skills-3d-viewport");
  const hudCard = document.getElementById("skill-hud-card");
  const filterBtns = document.querySelectorAll(".skill-3d-filter-btn");
  const viewToggleBtn = document.getElementById("toggle-skill-view-btn");
  const canvasContainer = document.getElementById("skills-3d-wrapper");
  const gridContainer = document.getElementById("skills-grid-wrapper");

  if (!canvas || !viewport) return;

  const ctx = canvas.getContext("2d");

  // Fixed unit vectors for all nodes (Fibonacci sphere distribution)
  const numNodes = skills3DData.length;
  const nodes = skills3DData.map((data, i) => {
    const phi = Math.acos(-1 + (2 * i) / numNodes);
    const theta = Math.sqrt(numNodes * Math.PI) * phi;
    return {
      ...data,
      // Unit Sphere coordinates (length = 1)
      ux: Math.cos(theta) * Math.sin(phi),
      uy: Math.sin(theta) * Math.sin(phi),
      uz: Math.cos(phi),
      // Computed world coordinates in frame
      x: 0,
      y: 0,
      z: 0,
      projX: 0,
      projY: 0,
      projScale: 1,
      alpha: 1,
    };
  });

  let width = 600;
  let height = 480;
  let sphereRadius = 180;

  // Rotation angles and velocities
  let angleX = 0.2;
  let angleY = 0.4;
  let velX = 0.0015;
  let velY = 0.0035;

  let isDragging = false;
  let lastMouseX = 0;
  let lastMouseY = 0;
  let activeFilter = "all";
  let hoveredNode = null;
  let selectedNode = nodes[0]; // Python default

  // Display initial HUD
  updateHUD(selectedNode);

  // Resize handler using exact viewport bounding box
  function handleResize() {
    if (!viewport) return;
    const dpr = window.devicePixelRatio || 1;
    const rect = viewport.getBoundingClientRect();
    
    // Ensure healthy dimensions
    width = rect.width || viewport.clientWidth || 600;
    height = rect.height || viewport.clientHeight || 480;

    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    // Reset matrix transform before applying DPR scale
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.scale(dpr, dpr);

    // Calculate optimal sphere radius (prominent & immersive)
    sphereRadius = Math.max(140, Math.min(width * 0.38, height * 0.38, 200));
  }

  // Observe viewport element resize
  const resizeObserver = new ResizeObserver(() => {
    handleResize();
  });
  resizeObserver.observe(viewport);

  // Window resize fallback
  window.addEventListener("resize", handleResize);
  // Immediate execution + deferred frame execution for initial render
  handleResize();
  requestAnimationFrame(handleResize);
  setTimeout(handleResize, 150);

  // Drag & Rotate Interactions
  viewport.addEventListener("mousedown", (e) => {
    isDragging = true;
    lastMouseX = e.clientX;
    lastMouseY = e.clientY;
    viewport.style.cursor = "grabbing";
  });

  window.addEventListener("mouseup", () => {
    if (isDragging) {
      isDragging = false;
      viewport.style.cursor = hoveredNode ? "pointer" : "grab";
    }
  });

  viewport.addEventListener("mousemove", (e) => {
    const rect = canvas.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    if (isDragging) {
      const deltaX = e.clientX - lastMouseX;
      const deltaY = e.clientY - lastMouseY;
      velY = deltaX * 0.006;
      velX = -deltaY * 0.006;
      lastMouseX = e.clientX;
      lastMouseY = e.clientY;
    } else {
      // Raycasting: Find hovered node
      let found = null;
      const sorted = [...nodes].sort((a, b) => b.z - a.z);

      for (const node of sorted) {
        const hitRadius = Math.max(28, 36 * node.projScale);
        const dist = Math.hypot(node.projX - mouseX, node.projY - mouseY);
        if (dist < hitRadius) {
          found = node;
          break;
        }
      }

      if (found !== hoveredNode) {
        hoveredNode = found;
        if (hoveredNode) {
          updateHUD(hoveredNode);
          viewport.style.cursor = "pointer";
        } else {
          viewport.style.cursor = "grab";
        }
      }
    }
  });

  // Touch Interactions for Mobile
  viewport.addEventListener(
    "touchstart",
    (e) => {
      if (e.touches.length === 1) {
        isDragging = true;
        lastMouseX = e.touches[0].clientX;
        lastMouseY = e.touches[0].clientY;
      }
    },
    { passive: true }
  );

  viewport.addEventListener(
    "touchmove",
    (e) => {
      if (isDragging && e.touches.length === 1) {
        const deltaX = e.touches[0].clientX - lastMouseX;
        const deltaY = e.touches[0].clientY - lastMouseY;
        velY = deltaX * 0.007;
        velX = -deltaY * 0.007;
        lastMouseX = e.touches[0].clientX;
        lastMouseY = e.touches[0].clientY;
      }
    },
    { passive: true }
  );

  viewport.addEventListener("touchend", () => {
    isDragging = false;
  });

  // Click on Viewport to lock selected node
  viewport.addEventListener("click", () => {
    if (hoveredNode) {
      selectedNode = hoveredNode;
      updateHUD(selectedNode);
    }
  });

  // Category Filter Buttons
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeFilter = btn.getAttribute("data-filter");

      // Rotate sphere to spotlight first matching node
      const matching = nodes.find(
        (n) => activeFilter === "all" || n.category === activeFilter
      );
      if (matching) {
        updateHUD(matching);
        velY = 0.04; // Smooth spin kick
      }
    });
  });

  // View Mode Switcher (3D Orbit vs Matrix Grid)
  if (viewToggleBtn && gridContainer && canvasContainer) {
    viewToggleBtn.addEventListener("click", () => {
      const isGrid = gridContainer.classList.contains("active");
      if (isGrid) {
        gridContainer.classList.remove("active");
        canvasContainer.style.display = "grid";
        handleResize();
        viewToggleBtn.innerHTML = `
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="3" y="3" width="7" height="7"></rect>
            <rect x="14" y="3" width="7" height="7"></rect>
            <rect x="14" y="14" width="7" height="7"></rect>
            <rect x="3" y="14" width="7" height="7"></rect>
          </svg>
          <span>Switch to Grid View</span>
        `;
      } else {
        gridContainer.classList.add("active");
        canvasContainer.style.display = "none";
        viewToggleBtn.innerHTML = `
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="10"></circle>
            <line x1="2" y1="12" x2="22" y2="12"></line>
            <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
          </svg>
          <span>Switch to 3D Orbit</span>
        `;
      }
    });
  }

  // Update HUD helper
  function updateHUD(node) {
    if (!hudCard || !node) return;
    hudCard.style.borderColor = node.color;
    hudCard.innerHTML = `
      <div class="hud-header">
        <div class="hud-icon-badge" style="background: ${node.color}25; color: ${node.color}; border: 1px solid ${node.color}77;">
          ${node.icon}
        </div>
        <div>
          <div class="hud-category">${node.categoryLabel}</div>
          <h4 class="hud-title" style="color: ${node.color};">${node.name}</h4>
        </div>
      </div>
      <p class="hud-desc">${node.desc}</p>
      <div class="hud-footer">
        <span class="hud-stats-chip" style="background: ${node.color}18; color: ${node.color}; border: 1px solid ${node.color}44;">
          ${node.stats}
        </span>
        <span class="hud-status">● Live Node</span>
      </div>
    `;
  }

  // Render Loop
  function render() {
    ctx.clearRect(0, 0, width, height);

    // Apply inertia and friction
    if (!isDragging) {
      velX *= 0.95;
      velY *= 0.95;
      // Gentle continuous ambient orbit
      if (Math.abs(velY) < 0.002) velY = 0.0025;
      if (Math.abs(velX) < 0.0008) velX = 0.0008;
    }

    angleX += velX;
    angleY += velY;

    const cosY = Math.cos(angleY);
    const sinY = Math.sin(angleY);
    const cosX = Math.cos(angleX);
    const sinX = Math.sin(angleX);

    const fov = 450;
    const centerX = width / 2;
    const centerY = height / 2;

    // 1. Calculate 3D World Positions & 2D Projection for all nodes
    nodes.forEach((node) => {
      // Apply Y rotation
      const x1 = node.ux * cosY - node.uz * sinY;
      const z1 = node.uz * cosY + node.ux * sinY;

      // Apply X rotation
      const y1 = node.uy * cosX - z1 * sinX;
      const z2 = z1 * cosX + node.uy * sinX;

      // Scale unit vector by dynamic sphere radius
      node.x = x1 * sphereRadius;
      node.y = y1 * sphereRadius;
      node.z = z2 * sphereRadius;

      // Perspective Projection
      const scale = fov / (fov + node.z + sphereRadius * 0.5);
      node.projScale = scale;
      node.projX = centerX + node.x * scale;
      node.projY = centerY + node.y * scale;

      // Depth Alpha
      node.alpha = Math.max(0.2, (node.z + sphereRadius) / (sphereRadius * 2));
    });

    // 2. Render Synaptic Constellation Lines between nearby nodes
    ctx.lineWidth = 1;
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const n1 = nodes[i];
        const n2 = nodes[j];
        const dist3D = Math.hypot(n1.x - n2.x, n1.y - n2.y, n1.z - n2.z);

        if (dist3D < sphereRadius * 1.15) {
          const avgAlpha = (n1.alpha + n2.alpha) * 0.15;
          const isFilterActive =
            activeFilter === "all" ||
            (n1.category === activeFilter && n2.category === activeFilter);

          ctx.beginPath();
          ctx.moveTo(n1.projX, n1.projY);
          ctx.lineTo(n2.projX, n2.projY);
          ctx.strokeStyle = isFilterActive
            ? `rgba(0, 210, 255, ${avgAlpha * 1.8})`
            : `rgba(148, 163, 184, ${avgAlpha * 0.35})`;
          ctx.stroke();
        }
      }
    }

    // 3. Sort nodes by Z depth (back-to-front rendering)
    const sortedNodes = [...nodes].sort((a, b) => a.z - b.z);

    // 4. Render 3D Skill Nodes & Badges
    sortedNodes.forEach((node) => {
      const isHovered = hoveredNode === node;
      const isMatching = activeFilter === "all" || node.category === activeFilter;
      const baseAlpha = isMatching ? node.alpha : node.alpha * 0.2;

      ctx.save();
      ctx.translate(node.projX, node.projY);

      const fontSize = Math.max(10, Math.floor((isHovered ? 14 : 12) * node.projScale));
      ctx.font = `${isHovered ? "bold " : "600 "}${fontSize}px 'JetBrains Mono', monospace`;

      const textWidth = ctx.measureText(node.name).width;
      const badgeWidth = textWidth + (isHovered ? 20 : 16);
      const badgeHeight = isHovered ? 28 : 22;
      const radius = 6;

      // Glow Aura when node is in front or hovered
      if (node.z > 0 || isHovered) {
        ctx.beginPath();
        ctx.arc(0, 0, badgeWidth * 0.55, 0, Math.PI * 2);
        ctx.fillStyle = isHovered
          ? `${node.color}44`
          : `${node.color}${Math.floor(baseAlpha * 35).toString(16).padStart(2, "0")}`;
        ctx.fill();
      }

      // Frosted Capsule Badge Background
      ctx.beginPath();
      ctx.roundRect(-badgeWidth / 2, -badgeHeight / 2, badgeWidth, badgeHeight, radius);
      ctx.fillStyle = isHovered ? "#090d16" : "rgba(14, 20, 34, 0.88)";
      ctx.fill();

      // Border Outline
      ctx.lineWidth = isHovered ? 2 : 1;
      ctx.strokeStyle = isHovered
        ? node.color
        : isMatching
        ? `rgba(255, 255, 255, ${baseAlpha * 0.6})`
        : `rgba(100, 116, 139, ${baseAlpha * 0.3})`;
      ctx.stroke();

      // Skill Text Label
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = isHovered
        ? node.color
        : isMatching
        ? `rgba(248, 250, 252, ${Math.max(0.6, baseAlpha)})`
        : `rgba(100, 116, 139, ${baseAlpha})`;
      ctx.fillText(node.name, 0, 1);

      ctx.restore();
    });

    requestAnimationFrame(render);
  }

  requestAnimationFrame(render);
}
