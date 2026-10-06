# 🏏 Chennai Super Kings | Official Fan Hub 2026

<div align="center">

**A modern, lightweight single-page tribute celebrating Chennai Super Kings — the heartbeat of the Yellow Army.**

[![Live Demo](https://img.shields.io/badge/Live_Demo-Netlify-00C7B7?style=for-the-badge&logo=netlify&logoColor=white)](https://chennai-super-kings-fan-hub.netlify.app/)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](LICENSE)

> *"Whistle Podu! The pride of Chennai, the heartbeat of the Yellow Army."*

🌐 **Live Application:** [chennai-super-kings-fan-hub.netlify.app](https://chennai-super-kings-fan-hub.netlify.app/)

</div>

---

## 📌 Overview

**CSK Fan Hub** is a responsive, high-performance web application built to honor the legacy, players, and historic triumphs of the Chennai Super Kings. Built entirely with vanilla web technologies (HTML5, CSS3, ES6+ JavaScript), it delivers a fluid, app-like experience with zero external framework overhead.

---

## ✨ Features

### 🎨 Design & UX
- **Full-viewport Hero**: Cinematic background with team image, badge highlights, and interactive call-to-action buttons.
- **Glassmorphism Theme**: Premium dark theme (`#0d0d0d`) with frosted glass containers and signature CSK gold (`#FFD700`) accents.
- **Typography & Aesthetics**: Styled with the *Arima Madurai* serif typeface for an authentic Tamil Nadu regional character.
- **Scroll-driven Animations**: Staggered fade and slide effects powered by `IntersectionObserver`.
- **Sticky & Adaptive Header**: Auto-compacting navigation bar with dynamic active-section highlighting and mobile hamburger menu.
- **Enhanced Mobile Experience**: Touch-optimized hit targets, responsive grids, and zero horizontal overflow across devices.

### 📖 Content Sections & Highlights

| Section | Feature Highlights |
|---|---|
| **Hero** | High-impact welcome, official chant, and direct navigation links |
| **History & Trophies** | Franchise origin story, 5 IPL trophy victories, Chepauk stadium details, and iconic jersey showcase |
| **Leadership** | Profiles for Head Coach Stephen Fleming & CEO Kasi Viswanathan |
| **Captaincy Eras** | Interactive era breakdown from MS Dhoni to Ruturaj Gaikwad |
| **Top Performers** | Filterable performance cards for Batters, Bowlers, All-rounders, and Wicket-keepers |
| **Squad 2026** | Complete IPL 2026 roster with interactive squad role tabs and search capability |
| **MS Dhoni Tribute** | Special career timeline, statistics, and legend tribute showcase |
| **Photo Gallery** | High-resolution image grid with full-screen lightbox modal preview |
| **Official Anthem** | HTML5 video player for "Whistle Podu" anthem with auto-pause on scroll |
| **Fan Club Registration** | Interactive fan registration form with real-time input validation and feedback |

### ⚙️ Technical Highlights
- **Zero Dependencies**: Pure HTML5, CSS3, and ES6+ JavaScript — no build steps or heavy node modules needed.
- **Form Input Validation**: Robust regex-backed email validation, input sanitization, and visual error feedback.
- **Modular JS Architecture**: Clean `CSKApp` module organizing event listeners, scroll observers, and modal handlers.
- **Accessibility & ARIA**: ARIA landmarks, keyboard accessibility (`Tab`/`Esc` modal controls), and screen-reader readiness.
- **IntersectionObserver API**: Throttled scroll monitoring for active links and video auto-pause.

---

## 🗂️ Project Structure

```
## 🗂️ Project Structure

```
CSK-Fan-Hub/
├── Index.html                  # Main application entry point (HTML, CSS, JS)
├── package.json                # Project metadata & npm dev scripts
├── .gitignore                  # Git exclusion rules
├── .editorconfig               # Code styling & editor specifications
├── README.md                   # Complete project documentation
├── CSK Team Celebration.jpg     # Hero section team banner image
├── CSK Trophy Celebration.jpg   # Trophy celebration image asset
└── Anthem.mp4                  # Whistle Podu official video anthem
```

---

## 🚀 Getting Started & Local Setup

### Prerequisites & Compatibility
- **Browser**: Any modern browser (Chrome 80+, Firefox 75+, Safari 13.1+, Edge 80+)
- **Node.js** *(Optional)*: v14+ for running local dev server via npm scripts

### Option 1: Quick Run via NPM / Node
```bash
# Clone the repository
git clone https://github.com/Aditthan-07/CSK-Fan-Hub.git

# Navigate into project directory
cd CSK-Fan-Hub

# Start local server on port 3000
npm run dev
# Or run default serve command:
npm start
```
Then open `http://localhost:3000` in your browser.

### Option 2: Python Built-in Server
```bash
# Python 3
python -m http.server 8000
```
Then open `http://localhost:8000` in your browser.

### Option 3: VS Code Live Server / Direct Browser
- Open `Index.html` directly in your browser by double-clicking the file in file explorer, OR
- Right-click `Index.html` in VS Code and select **"Open with Live Server"**.

---

## 🌐 Deployment Instructions

Deploying the static application is instant and free across major cloud platforms:

| Target Platform | Deployment Steps |
|---|---|
| **GitHub Pages** | Push to `main` branch → Repository **Settings** → **Pages** → Source: `Deploy from a branch` (`main` / root) |
| **Vercel** | Run `npx vercel` in project directory or import repository on [vercel.com](https://vercel.com) |
| **Netlify** | Drag & drop folder onto [app.netlify.com/drop](https://app.netlify.com/drop) or connect GitHub repo |
| **Render** | Create new **Static Site** → Connect repo → Build Command: *(None)*, Publish Directory: `.` |

---

## 📸 Screenshots & UI Showcase

```
+-------------------------------------------------------------------------+
| [CSK LOGO]  Home  History  Squad 2026  Dhoni  Gallery  [Join Fan Club]  |
+-------------------------------------------------------------------------+
|                                                                         |
|                CHENNAI SUPER KINGS - OFFICIAL FAN HUB 2026              |
|                   "Whistle Podu! The Yellow Army Pride"                 |
|                                                                         |
|      [ Explore Squad Roster ]        [ Watch Official Anthem ]          |
|                                                                         |
+-------------------------------------------------------------------------+
```

| Interface Section | Key Features & Visual Layout | Image Asset |
|---|---|---|
| **Hero Landing** | Cinematic team celebration image, animated gold typography, glassmorphism call-to-action buttons | `CSK Team Celebration.jpg` |
| **Squad Roster 2026** | Grid of glassmorphism player cards with gold border glow on hover, player roles & badges | `Ruturaj Gaikwad.jpg`, `MS Dhoni.jpg` |
| **MS Dhoni Tribute** | Vertical timeline with frosted glass cards detailing career milestones from 2008 to 2026 | `Chinna Thala.jpg`, `MSD.mp4` |
| **Photo Gallery & Lightbox** | Responsive image grid with full-screen lightbox modal viewer on click | `2023-celebration.jpg`, `CSK Trophy Celebration.jpg` |
| **Interactive Fan Club** | Contact & registration card with real-time input validation and feedback toast alerts | Dynamic Form UI |

---

## 🛠️ Tech Stack

| Technology | Usage |
|---|---|
| **HTML5** | Semantic page structure |
| **CSS3** | Custom properties, Grid, Flexbox, Animations, Glassmorphism |
| **Vanilla JavaScript** | IntersectionObserver, scroll events, modals, nav logic |
| **Google Fonts** | Arima Madurai typeface |
| **Font Awesome** | Social and UI icons |

---

## 🙏 Acknowledgements

- All player images sourced from publicly available media
- CSK logo referenced from [iconape.com](https://iconape.com)
- IPL 2026 squad and statistics sourced from public cricket databases
- Inspired by the passion of the **Yellow Army** worldwide

---

## 👤 Author

**Aditthan J K**  
B.E. CSE (AIML) — Sri Krishna College of Technology, Coimbatore

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/aditthan-j-k-238767324/)
[![Instagram](https://img.shields.io/badge/Instagram-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://www.instagram.com/aditthan_jk/)
[![Twitter](https://img.shields.io/badge/Twitter-1DA1F2?style=for-the-badge&logo=twitter&logoColor=white)](https://x.com/AditthanJK)

---

<div align="center">

**💛 Whistle Podu — Forever Yellow! 💛**

*Made with passion for CSK fans everywhere*

</div>
