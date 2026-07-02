<p align="right">
  <a href="./README.zh-CN.md">简体中文</a> | <b>English</b>
</p>

# Masining 3D Portfolio

An immersive, scroll-driven **3D interactive portfolio** built with **Three.js** and **GSAP ScrollTrigger**. It presents skills, projects, and contact information through cinematic WebGL scenes and smooth scroll-based animations.

---

## Links

- **Live Demo:** [david-hckh.com](https://david-hckh.com/)
- **Repository:** [coolxiaoma/masining-3d-portfolio](https://github.com/coolxiaoma/masining-3d-portfolio)

---

## Tech Stack

| Category | Technologies |
| -------- | ------------ |
| Core | HTML5, CSS3, JavaScript (ES6+) |
| 3D | Three.js, WebGL |
| Animation | GSAP, ScrollTrigger |
| UI | SVG, Font Awesome, Noto Sans SC |

---

## Features

- **Scroll-based 3D storytelling** — 3D scenes and camera motion sync with page scroll
- **GSAP animation timelines** — landing transitions, section reveals, and micro-interactions
- **About & skills sections** — profile, experience, and skill tags with animated SVG layouts
- **Project showcase** — interactive work cards with live preview links
- **Contact module** — one-click copy for WeChat / QQ / email
- **Site notifications** — themed toast messages on first visit
- **Ambient audio** — optional room ambience with a mute toggle
- **Responsive layout** — adapted for desktop and mobile viewports

---

## Project Structure

```
├── index.html          # Entry page
├── index.js            # Bundled app (Three.js + GSAP + scene logic)
├── index.css           # Global styles
├── addcards.js         # Project card data & rendering
├── notification.js     # Toast notification component
├── head/               # Favicons, manifest, PWA assets
├── images/             # Profile & project images
├── sounds/             # Ambient audio
└── textures/           # 3D material textures
```

---

## Getting Started

This is a static frontend project — no build step required.

### Option 1: Local static server (recommended)

```bash
# Using npx
npx serve .

# Or using Python
python -m http.server 8080
```

Then open `http://localhost:8080` (or the port shown in your terminal).

### Option 2: VS Code Live Server

Install the **Live Server** extension, right-click `index.html`, and choose **Open with Live Server**.

> **Note:** Opening `index.html` directly via `file://` may break module loading and asset paths. Always use a local HTTP server.

---

## Customization

| What to change | Where |
| -------------- | ----- |
| Page title & meta tags | `index.html` |
| Landing copy, about text, contact info | `index.html` |
| Project list | `addcards.js` |
| Welcome / site notifications | `notification.js` |
| Colors & layout | `index.css` |

---

## Asset Disclaimer

The 3D models and textures in this project were **sourced from third-party marketplaces**. This repository focuses on frontend development, animation, and asset integration — not 3D modeling.

---

## Credits

This project is based on the [3D Animated Portfolio](https://github.com/Yashchauhan008/portfolio-3d) by **Yash Chauhan**, customized and extended for personal use.

---

## Author

**Masining (马思宁)** — Frontend Engineer · Hangzhou

- **Email:** [598138645@qq.com](mailto:598138645@qq.com)
- **Blog:** [CSDN](https://blog.csdn.net/m0_46165586)
- **GitHub:** [@coolxiaoma](https://github.com/coolxiaoma)

---

## License

This project is for portfolio and personal use. Please respect third-party asset licenses when reusing or distributing.
