# Khush Patel — Portfolio

A modern, responsive React portfolio built with Vite + CSS Modules.

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open in browser
http://localhost:5173
```

## 📦 Build for Production

```bash
npm run build
npm run preview
```

## 🗂️ Project Structure

```
khush-portfolio/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Fixed navbar + mobile drawer
│   │   ├── Navbar.module.css
│   │   ├── CodeCanvas.jsx      # Animated canvas (About section)
│   │   ├── CodeCanvas.module.css
│   │   ├── Footer.jsx
│   │   └── Footer.module.css
│   ├── pages/
│   │   ├── Hero.jsx            # Landing / hero section
│   │   ├── Hero.module.css
│   │   ├── About.jsx           # Code-style bio + canvas
│   │   ├── About.module.css
│   │   ├── Skills.jsx          # Skill cards + animated bars
│   │   ├── Skills.module.css
│   │   ├── Projects.jsx        # Project cards with hover overlay
│   │   ├── Projects.module.css
│   │   ├── Contact.jsx         # Contact form with validation
│   │   └── Contact.module.css
│   ├── hooks/
│   │   ├── useIntersection.js  # Scroll-triggered reveal hook
│   │   └── useScrolled.js      # Navbar shrink on scroll hook
│   ├── data/
│   │   └── index.js            # All portfolio data (skills, projects, links)
│   ├── styles/
│   │   └── global.css          # CSS variables, reset, utilities
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── vite.config.js
└── package.json
```

## ✏️ Customisation

All your data lives in **`src/data/index.js`** — just edit:
- `SKILLS` — your tech stack
- `PROJECTS` — your projects (name, description, links, stack)
- `CONTACT_LINKS` — your social links
- `HERO_STATS` — the numbers shown on the hero

## 🌐 Deploy to Vercel

```bash
npm i -g vercel
vercel
```

Or drag the project folder into [vercel.com](https://vercel.com) — it auto-detects Vite.
