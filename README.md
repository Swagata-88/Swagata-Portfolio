# Swagata Debnath — Personal Developer Portfolio

A modern, fast, accessible, and production-ready personal developer portfolio website for **Swagata Debnath** (B.Tech Information Technology student at Techno Main Salt Lake, 2025–2029).

Built using **pure HTML5, CSS3, and Vanilla JavaScript ES Modules** with zero backend or framework dependencies.

---

## 🌟 Key Features

- **Semantic & Accessible**: Built with HTML5 semantic elements, ARIA labels, skip-to-content links, and keyboard navigation.
- **Dark / Light Mode**: Dark theme default with smooth toggle and `localStorage` persistence.
- **Dynamic Projects Showcase**: Project data is cleanly separated in `js/projects.js` with category filtering (`All`, `Machine Learning`, `Hackathons`, `Web Development`).
- **Downloadable Resume**: Direct PDF download (`assets/resume/Swagata_Debnath_Resume.pdf`) and browser preview support.
- **Interactive Contact**: Direct contact cards with 1-click clipboard copying, validated form, and clean mailto/Formspree integration points.
- **Zero Heavy Dependencies**: Pure vanilla code that runs instantly with VS Code Live Server and deploys statically to GitHub & Vercel.

---

## 📁 Folder Structure

```text
swagata-portfolio/
│
├── index.html                  # Main semantic HTML structure (9 sections)
├── vercel.json                 # Vercel static deployment configuration
├── README.md                   # Documentation & setup guide
│
├── css/
│   ├── style.css               # Design system, CSS variables, typography, layout
│   ├── responsive.css          # Breakpoints (mobile drawer, tablet, desktop)
│   └── animations.css          # Keyframes, scroll reveal, reduced-motion rules
│
├── js/
│   ├── main.js                 # App entry point (initializes all modules)
│   ├── navigation.js           # Navbar scroll state, hamburger drawer, active spy
│   ├── theme.js                # Dark/light theme management & persistence
│   ├── animations.js           # IntersectionObserver scroll reveal & toasts
│   ├── projects.js             # Project data object & dynamic card rendering
│   └── contact.js              # Form validation, copy-to-clipboard, mailto/Formspree
│
└── assets/
    ├── images/
    │   ├── favicon.svg         # Monogram brand icon
    │   ├── profile-placeholder.svg # Modern developer avatar illustration
    │   └── (profile.jpg)       # Optional: your real photograph
    └── resume/
        └── Swagata_Debnath_Resume.pdf # Printable & downloadable PDF resume
```

---

## 🚀 How to Run Locally in VS Code

1. **Open Folder in VS Code**:
   - Launch Visual Studio Code.
   - Click `File` > `Open Folder...` and select the `swagata-portfolio` folder.

2. **Install Live Server Extension**:
   - In VS Code, go to the Extensions panel (`Ctrl + Shift + X`).
   - Search for **Live Server** (by Ritwick Dey) and click **Install**.

3. **Launch the Website**:
   - Right-click `index.html` in the file explorer and select **"Open with Live Server"** (or click "Go Live" at the bottom right corner of VS Code).
   - Your default browser will open the portfolio at `http://127.0.0.1:5500/index.html`.

> **Note:** Because the project uses standard ES Modules (`type="module"` in `<script>`), running through a local server like Live Server ensures that modules load cleanly without browser CORS restrictions.

---

## ✏️ How to Customize Your Portfolio

### 1. Adding or Editing Projects
Open [`js/projects.js`](file:///C:/Users/Swagata/.gemini/antigravity/scratch/swagata-portfolio/js/projects.js) and add a new object to the `projectsData` array:

```javascript
{
  id: "my-new-project",
  title: "AI Smart Assistant",
  category: "ml", // "ml", "web", or "hackathon"
  categoryLabel: "Machine Learning",
  description: "Description of what the project does...",
  technologies: ["Python", "TensorFlow", "FastAPI"],
  github: "https://github.com/Swagata-88/project-repo", // Leave empty ("") if not available yet
  demo: "https://my-demo-link.com",                   // Leave empty ("") if not available yet
  featured: true
}
```
*If `github` or `demo` is an empty string `""`, the respective button is hidden automatically.*

### 2. Updating Your Profile Photo
1. Save your photograph as `profile.jpg` inside the `assets/images/` directory.
2. In `index.html` (inside `<div class="profile-card-image">`), change:
   ```html
   <img src="./assets/images/profile-placeholder.svg" alt="Swagata Debnath" ... />
   ```
   to:
   ```html
   <img src="./assets/images/profile.jpg" alt="Swagata Debnath" ... />
   ```

### 3. Updating Your Resume PDF
Replace the file located at `assets/resume/Swagata_Debnath_Resume.pdf` with your updated resume PDF keeping the same filename.

### 4. Configuring the Contact Form (Formspree or EmailJS)
All contact logic is isolated in [`js/contact.js`](file:///C:/Users/Swagata/.gemini/antigravity/scratch/swagata-portfolio/js/contact.js):
- By default, submitting the form opens a prefilled `mailto:` draft.
- To use **Formspree**:
  1. Create a free form at [formspree.io](https://formspree.io) to get an endpoint URL.
  2. In `js/contact.js`, set `USE_FORMSPREE: true` and replace `FORMSPREE_ENDPOINT` with your URL.

---

## 🚢 GitHub + Vercel Deployment Guide

Follow this step-by-step workflow to deploy your portfolio for free with continuous deployment:

### Step 1: Initialize Git and Push to GitHub
Open the VS Code integrated terminal (`Ctrl + ~`) in your project folder:

```bash
# 1. Initialize git repository
git init

# 2. Add all files and commit
git add .
git commit -m "Initial commit: Swagata Debnath personal developer portfolio"

# 3. Create a new repository on GitHub (e.g. "portfolio" or "swagata-portfolio")
# 4. Link your remote repository and push (replace with your GitHub repo URL):
git branch -M main
git remote add origin https://github.com/Swagata-88/swagata-portfolio.git
git push -u origin main
```

### Step 2: Deploy to Vercel
1. Go to [vercel.com](https://vercel.com) and log in with your GitHub account.
2. Click **"Add New..."** > **"Project"**.
3. Import your `swagata-portfolio` GitHub repository.
4. Keep the default settings (Framework Preset: *Other*, Root Directory: `./`).
5. Click **"Deploy"**.
6. Within seconds, your live personal portfolio website will be live at `https://swagata-portfolio.vercel.app`!
