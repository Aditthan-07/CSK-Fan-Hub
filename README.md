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
- **Full-viewport hero** with a cinematic background, 3D-tilting team image, and animated headline
- **Glassmorphism cards** throughout — frosted-glass UI components with gold border accents
- **CSK color palette** — gold (`#FFD700`) over deep dark backgrounds, channeling the Yellow Army identity
- **Arima Madurai** serif typeface for an elegant, regional character
- **Scroll-driven animations** — cards and sections fade/slide in via `IntersectionObserver`
- **Sticky navigation** that compacts on scroll with active-section highlighting
- **Smooth scroll** to all anchor sections
- **Back-to-top button** that hides near the footer
- Fully **responsive layout** — optimized for mobile, tablet, and desktop

### 📖 Content Sections

| Section | Description |
|---|---|
| **Hero** | Full-screen landing with team image and CTA buttons |
| **History** | Club origins, trophies, home ground (Chepauk), and iconic jersey |
| **Leadership** | Cards for Head Coach Stephen Fleming and CEO Kasi Viswanathan |
| **Captains** | Visual showcase of all CSK captains across seasons |
| **Top Performers** | Tabs for Top Batters, Bowlers, All-rounders, and Wicket-keepers |
| **Highest Scores** | Scorecards of memorable CSK innings with match context |
| **Squad 2026** | Full IPL 2026 roster — batters, bowlers, all-rounders, WKs — with animated player cards |
| **Season Review** | IPL 2026 season stats, match-by-match results, and key performers |
| **MS Dhoni Tribute** | Dedicated tribute page with career timeline |
| **Image Gallery** | Clickable photo gallery with lightbox modal viewer |
| **Anthem** | Embedded "Whistle Podu" anthem video player |

### ⚙️ Technical Highlights
- **Zero dependencies** — pure HTML/CSS/JS, no npm, no bundler
- **CSS custom properties** for consistent theming across the entire stylesheet
- **`IntersectionObserver` API** for scroll-based stagger animations
- **`requestAnimationFrame`-throttled scroll handler** for silky performance
- **Dropdown navigation** with mobile hamburger menu and touch-friendly toggle
- **Lightbox modal** for full-screen image viewing
- **Sanju Samson stats modal** with detailed wicket-keeping data
- **Video player** with auto-pause on scroll via `IntersectionObserver`
- **Active nav link** tracking mapped across all sections
- **Dynamic copyright year** via JavaScript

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

## 📸 Screenshots

| Section | Preview |
|---|---|
| Hero | Full-viewport CSK team celebration image with animated headline |
| Squad | Glassmorphism player cards with hover animation |
| Gallery | Photo grid with lightbox viewer |
| Timeline | MSD career tribute with vertical scrolling timeline |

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
