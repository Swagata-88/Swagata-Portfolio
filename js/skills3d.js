/**
 * ==========================================================================
 * Swagata Debnath — Personal Developer Portfolio
 * JavaScript Module: Interactive 3D Quantum Skill Sphere (skills3d.js)
 * ==========================================================================
 */

// Skill nodes data with detailed verified applications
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
  const hudCard = document.getElementById("skill-hud-card");
  const filterBtns = document.querySelectorAll(".skill-3d-filter-btn");
  const viewToggleBtn = document.getElementById("toggle-skill-view-btn");
  const canvasContainer = document.getElementById("skills-3d-wrapper");
  const gridContainer = document.getElementById("skills-grid-wrapper");

  if (!canvas || !canvasContainer) return;

  const ctx = canvas.getContext("2d");
  let width = (canvas.width = canvasContainer.clientWidth);
  let height = (canvas.height = canvasContainer.clientHeight);

  // 3D Nodes generation using Fibonacci Sphere distribution
  const SPHERE_RADIUS = Math.min(width, height) * 0.38;
  const numNodes = skills3DData.length;

  let nodes = skills3DData.map((data, i) => {
    const phi = Math.acos(-1 + (2 * i) / numNodes);
    const theta = Math.sqrt(numNodes * Math.PI) * phi;
    return {
      ...data,
      x: SPHERE_RADIUS * Math.cos(theta) * Math.sin(phi),
      y: SPHERE_RADIUS * Math.sin(theta) * Math.sin(phi),
      z: SPHERE_RADIUS * Math.cos(phi),
      projX: 0,
      projY: 0,
      projScale: 1,
      alpha: 1,
      hovered: false,
      pulse: 0,
    };
  });

  // Rotation State
  let rotX = 0.002;
  let rotY = 0.004;
  let angleX = 0;
  let angleY = 0;
  let isDragging = false;
  let lastMouseX = 0;
  let lastMouseY = 0;
  let activeFilter = "all";
  let hoveredNode = null;
  let selectedNode = nodes[0]; // Default to Python

  // Auto HUD update with first node
  updateHUD(selectedNode);

  // Resize handler
  function resize() {
    if (!canvasContainer) return;
    const dpr = window.devicePixelRatio || 1;
    width = canvasContainer.clientWidth;
    height = canvasContainer.clientHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);
  }

  window.addEventListener("resize", resize);
  resize();

  // Mouse & Drag Interaction
  canvas.addEventListener("mousedown", (e) => {
    isDragging = true;
    lastMouseX = e.clientX;
    lastMouseY = e.clientY;
  });

  window.addEventListener("mouseup", () => {
    isDragging = false;
  });

  window.addEventListener("mousemove", (e) => {
    const rect = canvas.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    if (isDragging) {
      const deltaX = e.clientX - lastMouseX;
      const deltaY = e.clientY - lastMouseY;
      rotY = deltaX * 0.005;
      rotX = -deltaY * 0.005;
      lastMouseX = e.clientX;
      lastMouseY = e.clientY;
    } else {
      // Check node hover
      let found = null;
      // Reverse check from closest to camera
      const sorted = [...nodes].sort((a, b) => b.z - a.z);
      for (const node of sorted) {
        const dist = Math.hypot(node.projX - mouseX, node.projY - mouseY);
        if (dist < 28 * node.projScale) {
          found = node;
          break;
        }
      }

      if (found !== hoveredNode) {
        hoveredNode = found;
        if (hoveredNode) {
          updateHUD(hoveredNode);
          canvas.style.cursor = "pointer";
        } else {
          canvas.style.cursor = "grab";
        }
      }
    }
  });

  // Touch Support for Mobile
  canvas.addEventListener(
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

  canvas.addEventListener(
    "touchmove",
    (e) => {
      if (isDragging && e.touches.length === 1) {
        const deltaX = e.touches[0].clientX - lastMouseX;
        const deltaY = e.touches[0].clientY - lastMouseY;
        rotY = deltaX * 0.007;
        rotX = -deltaY * 0.007;
        lastMouseX = e.touches[0].clientX;
        lastMouseY = e.touches[0].clientY;
      }
    },
    { passive: true }
  );

  canvas.addEventListener("touchend", () => {
    isDragging = false;
  });

  // Click on Canvas to focus/select node
  canvas.addEventListener("click", () => {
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

      // Rotate sphere to face first matching node
      const matching = nodes.find(
        (n) => activeFilter === "all" || n.category === activeFilter
      );
      if (matching) {
        updateHUD(matching);
        rotY = 0.04; // Smooth spin kick
      }
    });
  });

  // View Mode Switcher (3D Orbit vs Matrix Grid)
  if (viewToggleBtn && gridContainer && canvasContainer) {
    viewToggleBtn.addEventListener("click", () => {
      const isGrid = gridContainer.classList.contains("active");
      if (isGrid) {
        gridContainer.classList.remove("active");
        canvasContainer.style.display = "block";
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

  // Helper to update Holographic HUD
  function updateHUD(node) {
    if (!hudCard || !node) return;
    hudCard.style.borderColor = node.color;
    hudCard.innerHTML = `
      <div class="hud-header">
        <div class="hud-icon-badge" style="background: ${node.color}22; color: ${node.color}; border: 1px solid ${node.color}66;">
          ${node.icon}
        </div>
        <div>
          <div class="hud-category">${node.categoryLabel}</div>
          <h4 class="hud-title" style="color: ${node.color};">${node.name}</h4>
        </div>
      </div>
      <p class="hud-desc">${node.desc}</p>
      <div class="hud-footer">
        <span class="hud-stats-chip" style="background: ${node.color}15; color: ${node.color}; border: 1px solid ${node.color}33;">
          ${node.stats}
        </span>
        <span class="hud-status">● Live Node</span>
      </div>
    `;
  }

  // 3D Render Loop
  function render() {
    ctx.clearRect(0, 0, width, height);

    // Friction / Damping
    if (!isDragging) {
      rotX *= 0.96;
      rotY *= 0.96;
      // Maintain subtle continuous gentle rotation
      if (Math.abs(rotY) < 0.002) rotY = 0.0025;
      if (Math.abs(rotX) < 0.001) rotX = 0.0008;
    }

    angleX += rotX;
    angleY += rotY;

    const cosX = Math.cos(rotX);
    const sinX = Math.sin(rotX);
    const cosY = Math.cos(rotY);
    const sinY = Math.sin(rotY);

    const fov = 400;
    const centerX = width / 2;
    const centerY = height / 2;

    // Transform 3D Coordinates
    nodes.forEach((node) => {
      // Y-axis rotation
      let x1 = node.x * cosY - node.z * sinY;
      let z1 = node.z * cosY + node.x * sinY;

      // X-axis rotation
      let y1 = node.y * cosX - z1 * sinX;
      let z2 = z1 * cosX + node.y * sinX;

      node.x = x1;
      node.y = y1;
      node.z = z2;

      // Perspective Projection
      const scale = fov / (fov + node.z + SPHERE_RADIUS * 0.6);
      node.projScale = scale;
      node.projX = centerX + node.x * scale;
      node.projY = centerY + node.y * scale;

      // Depth-based alpha
      node.alpha = Math.max(0.15, (node.z + SPHERE_RADIUS) / (SPHERE_RADIUS * 2));
    });

    // 1. Draw Synaptic Constellation Lines between nearby nodes
    ctx.lineWidth = 1;
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const n1 = nodes[i];
        const n2 = nodes[j];
        const dist3D = Math.hypot(n1.x - n2.x, n1.y - n2.y, n1.z - n2.z);

        if (dist3D < SPHERE_RADIUS * 1.05) {
          const avgAlpha = (n1.alpha + n2.alpha) * 0.15;
          const isFilterActive =
            activeFilter === "all" ||
            (n1.category === activeFilter && n2.category === activeFilter);
          
          ctx.beginPath();
          ctx.moveTo(n1.projX, n1.projY);
          ctx.lineTo(n2.projX, n2.projY);
          ctx.strokeStyle = isFilterActive
            ? `rgba(56, 189, 248, ${avgAlpha * 1.5})`
            : `rgba(148, 163, 184, ${avgAlpha * 0.4})`;
          ctx.stroke();
        }
      }
    }

    // 2. Sort nodes by Z-depth (back-to-front rendering)
    const sortedNodes = [...nodes].sort((a, b) => a.z - b.z);

    // 3. Render 3D Nodes
    sortedNodes.forEach((node) => {
      const isHovered = hoveredNode === node;
      const isMatching = activeFilter === "all" || node.category === activeFilter;
      const baseAlpha = isMatching ? node.alpha : node.alpha * 0.25;

      const nodeRadius = (isHovered ? 24 : 18) * node.projScale;

      ctx.save();
      ctx.translate(node.projX, node.projY);

      // Node Glow Ring
      if (node.z > 0 || isHovered) {
        ctx.beginPath();
        ctx.arc(0, 0, nodeRadius + (isHovered ? 12 : 6), 0, Math.PI * 2);
        ctx.fillStyle = isHovered
          ? `${node.color}44`
          : `${node.color}${Math.floor(baseAlpha * 40).toString(16).padStart(2, "0")}`;
        ctx.fill();
      }

      // Outer border circle
      ctx.beginPath();
      ctx.arc(0, 0, nodeRadius, 0, Math.PI * 2);
      ctx.fillStyle = isHovered ? "#090d16" : "#111827";
      ctx.fill();
      ctx.lineWidth = isHovered ? 2.5 : 1.5;
      ctx.strokeStyle = isHovered ? node.color : `rgba(255, 255, 255, ${baseAlpha * 0.8})`;
      ctx.stroke();

      // Skill Label Text
      ctx.font = `${isHovered ? "bold " : ""}${Math.max(10, Math.floor(12 * node.projScale))}px 'JetBrains Mono', monospace`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = isHovered ? node.color : isMatching ? "#f8fafc" : "#64748b";
      ctx.fillText(node.name, 0, 0);

      ctx.restore();
    });

    requestAnimationFrame(render);
  }

  requestAnimationFrame(render);
}
