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


6. Within seconds, your live personal portfolio website will be live at `https://swagata-portfolio.vercel.app`!
