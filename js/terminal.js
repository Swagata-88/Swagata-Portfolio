/**
 * ==========================================================================
 * Swagata Debnath — Personal Developer Portfolio
 * JavaScript Module: Interactive Hero CLI Terminal (terminal.js)
 * ==========================================================================
 */

const COMMANDS = {
  help: `Available commands:
  • <span class="cmd-highlight">skills</span>    : View technical toolkit overview
  • <span class="cmd-highlight">projects</span>  : List verified machine learning & web projects
  • <span class="cmd-highlight">education</span> : View degree and academic qualifications
  • <span class="cmd-highlight">journey</span>   : View timeline progression
  • <span class="cmd-highlight">resume</span>    : Download current resume PDF
  • <span class="cmd-highlight">contact</span>   : View email, phone & social links
  • <span class="cmd-highlight">clear</span>     : Clear the terminal screen`,

  skills: `Technical Toolkit Summary:
  [Languages]   Python, C++, C
  [Web Dev]     HTML5, CSS3, JavaScript (ES6+ Modules)
  [Data & ML]   NumPy, Pandas, Scikit-learn, Matplotlib
  [Platforms]   Git, GitHub, VS Code
  → Explore the interactive 3D Skill Sphere below!`,

  projects: `Verified Projects:
1. <strong>AQI Prediction</strong> [Python, ML, Scikit-learn]
   • Air Quality Index forecasting using Kolkata & Bangalore datasets.
2. <strong>HelpLink AI - Hack2Skill</strong> [AI Prototype, Hackathon]
   • Intelligent digital assistance prototype developed during Hack2Skill.
3. <strong>Tic-Tac-Toe Game</strong> [HTML5, CSS3, JavaScript, Vercel]
   • Modern browser-based game featuring two-player and CPU modes, score tracking, win and draw detection, animations, and sound effects.
4. <strong>Personal Portfolio Website</strong> [HTML5, CSS3, ES Modules]
   • High-performance interactive developer showcase.`,

  education: `Academic Credentials:
  • 2025–2029 : B.Tech in Information Technology — Techno Main Salt Lake
  • 2024      : Higher Secondary (WBHSE) — 84.8% (PCM + Computer Science)
  • 2022      : Secondary Education (WBBSE) — 93.8%`,

  journey: `Milestones Timeline:
  • 2022: Secondary completed with academic distinction (93.8%)
  • 2024: Higher Secondary completed with PCM + CS (84.8%)
  • 2025: Commenced B.Tech in IT at Techno Main Salt Lake
  • 2026: Actively building AI/ML & full-stack projects`,

  resume: `Resume PDF:
  • File: Swagata_Debnath_Resume.pdf
  • <a href="./assets/resume/Swagata_Debnath_Resume.pdf" download="Swagata_Debnath_Resume.pdf" class="term-link">Click here to Download PDF</a>`,

  contact: `Direct Contact Information:
  • Email: <a href="mailto:itzofficial2025@gmail.com" class="term-link">itzofficial2025@gmail.com</a>
  • Phone: <a href="tel:+919883116560" class="term-link">+91 9883116560</a>
  • GitHub: <a href="https://github.com/Swagata-88" target="_blank" class="term-link">github.com/Swagata-88</a>
  • LinkedIn: <a href="https://www.linkedin.com/in/swagata-debnath-1316b7363" target="_blank" class="term-link">linkedin.com/in/swagata-debnath-1316b7363</a>`,

  about: `Swagata Debnath — B.Tech IT Student at Techno Main Salt Lake (2025–2029). Passionate about software engineering, AI/ML, and web applications.`,
};

export function initTerminal() {
  const termBody = document.getElementById("terminal-output");
  const termInput = document.getElementById("terminal-input");
  const termContainer = document.getElementById("hero-terminal");
  const quickPills = document.querySelectorAll(".term-quick-btn");

  if (!termBody || !termInput) return;

  let history = [];
  let historyIndex = -1;

  // Initial welcome message
  termBody.innerHTML = `
    <div class="term-line welcome-line">
      <span>Swagata Portfolio OS [Version 2.6.0]</span><br/>
      <span>Type <span class="cmd-highlight">'help'</span> or click the quick commands below to explore:</span>
    </div>
  `;

  // Focus input when clicking anywhere on terminal
  if (termContainer) {
    termContainer.addEventListener("click", () => {
      termInput.focus();
    });
  }

  // Handle command execution
  termInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      const rawCommand = termInput.value.trim();
      const command = rawCommand.toLowerCase();
      
      if (rawCommand) {
        history.push(rawCommand);
        historyIndex = history.length;
      }

      executeCommand(command, rawCommand);
      termInput.value = "";
    } else if (e.key === "ArrowUp") {
      if (history.length > 0 && historyIndex > 0) {
        historyIndex--;
        termInput.value = history[historyIndex];
      }
      e.preventDefault();
    } else if (e.key === "ArrowDown") {
      if (history.length > 0 && historyIndex < history.length - 1) {
        historyIndex++;
        termInput.value = history[historyIndex];
      } else {
        historyIndex = history.length;
        termInput.value = "";
      }
      e.preventDefault();
    }
  });

  // Quick Action Buttons
  quickPills.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const cmd = btn.getAttribute("data-cmd");
      if (cmd) {
        executeCommand(cmd, cmd);
      }
    });
  });

  function executeCommand(cmd, displayCmd) {
    if (cmd === "clear") {
      termBody.innerHTML = "";
      return;
    }

    const commandEntry = document.createElement("div");
    commandEntry.className = "term-entry";

    const promptLine = document.createElement("div");
    promptLine.className = "term-line term-prompt-line";
    promptLine.innerHTML = `<span class="term-user">swagata@portfolio</span>:<span class="term-tilde">~</span>$ <span class="term-cmd-text">${escapeHtml(
      displayCmd
    )}</span>`;

    const responseLine = document.createElement("div");
    responseLine.className = "term-line term-response-line";

    if (COMMANDS[cmd]) {
      responseLine.innerHTML = COMMANDS[cmd];
    } else if (cmd === "") {
      responseLine.innerHTML = "";
    } else {
      responseLine.innerHTML = `command not found: <span class="term-error">${escapeHtml(
        cmd
      )}</span>. Type <span class="cmd-highlight">'help'</span> for list of commands.`;
    }

    commandEntry.appendChild(promptLine);
    commandEntry.appendChild(responseLine);
    termBody.appendChild(commandEntry);

    // Scroll to bottom
    termBody.scrollTop = termBody.scrollHeight;
  }
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}
