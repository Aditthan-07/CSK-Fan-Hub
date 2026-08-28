<!-- BANNER -->
<div align="center">

```
██████╗███████╗██╗  ██╗    ███████╗ █████╗ ███╗   ██╗    ██╗  ██╗██╗   ██╗██████╗ 
██╔════╝██╔════╝██║ ██╔╝    ██╔════╝██╔══██╗████╗  ██║    ██║  ██║██║   ██║██╔══██╗
██║     ███████╗█████╔╝     █████╗  ███████║██╔██╗ ██║    ███████║██║   ██║██████╔╝
██║     ╚════██║██╔═██╗     ██╔══╝  ██╔══██║██║╚██╗██║    ██╔══██║██║   ██║██╔══██╗
╚██████╗███████║██║  ██╗    ██║     ██║  ██║██║ ╚████║    ██║  ██║╚██████╔╝██████╔╝
 ╚═════╝╚══════╝╚═╝  ╚═╝    ╚═╝     ╚═╝  ╚═╝╚═╝  ╚═══╝    ╚═╝  ╚═╝ ╚═════╝ ╚═════╝ 
```

# 🏏 Chennai Super Kings | Official Fan Hub 2026

**A premium, high-performance, single-page fan tribute application celebrating the Chennai Super Kings — the most successful and beloved franchise in IPL history.**

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Responsive](https://img.shields.io/badge/Responsive-Design-FFD700?style=for-the-badge)
![Vanilla JS](https://img.shields.io/badge/Vanilla-JS-yellow?style=for-the-badge)
![Status](https://img.shields.io/badge/Status-Active-brightgreen?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)

> *"Whistle Podu! The pride of Chennai, the heartbeat of the Yellow Army."*

</div>

---

## 📌 Overview

The **CSK Fan Hub** is an immersive, high-performance web experience crafted with deep affection for the Chennai Super Kings cricket team. Engineered using pure modern HTML5, CSS3, and ES6+ JavaScript, it delivers a slick, app-like responsive experience without relying on external heavy frameworks or bundlers.

### 🌟 Why CSK Fan Hub?
- **Complete Digital Tribute**: Covers the club's glorious history, iconic trophies, captaincy eras, detailed 2026 squad roster, and match scorecards.
- **Dedicated Legend Tribute**: Features a specialized interactive career timeline for **MS Dhoni** and key franchise leaders.
- **Interactive Multimedia**: Embedded Whistle Podu anthem player, interactive photo gallery with full-screen lightbox modal, and interactive fan feedback.
- **Lightning Fast Performance**: Zero external JavaScript frameworks, native scroll observers, optimized CSS glassmorphism, and minimal memory footprint.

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
csk-fan-hub/
│
├── Index.html              # Main (and only) file — all HTML, CSS & JS
├── CSK Team Celebration.jpg  # Hero section team image
└── Anthem.mp4              # Whistle Podu anthem video
```

> **Self-contained build:** All styles and scripts are inlined within `Index.html`. External resources (Google Fonts, Font Awesome icons, player images) are loaded via CDN.

---

## 🚀 Getting Started

No installation required. This is a pure static site.

### Run Locally

```bash
# Clone the repository
git clone https://github.com/your-username/csk-fan-hub.git

# Navigate into the project folder
cd csk-fan-hub

# Open in browser
open Index.html
# OR simply double-click Index.html in your file explorer
```

### Deploy

Since it's a single HTML file, it can be deployed to any static host:

| Platform | Steps |
|---|---|
| **GitHub Pages** | Push to repo → Settings → Pages → Deploy from branch |
| **Netlify** | Drag & drop the project folder onto netlify.com/drop |
| **Vercel** | `vercel --prod` from project root |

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
