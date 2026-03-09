# Ramy Al Turkey — Portfolio v5.0

> Personal portfolio for **Ramy Al Turkey**, Full Stack & Flutter Engineer based in Cairo, Egypt.
> Built from scratch — no templates, no frameworks, pure craft.

---

## 🌐 Live Site

**[revolk.github.io/portfolio](https://revolk.github.io/portfolio/)**

---

## 🎨 Design

**Aesthetic:** Dark Tech — Deep space background with cyan/teal accents, inspired by terminal interfaces and sci-fi UX.

| Token | Value |
|---|---|
| Primary accent | `#00e5ff` (Cyan) |
| Background | `#050811` (Deep void) |
| Font — Display | Bebas Neue |
| Font — Body | Cabinet Grotesk |
| Font — Mono | Geist Mono |

---

## 🗂️ Project Structure

```
portfolio/
├── index.html      # Full HTML — all sections
├── style.css       # ~720 lines — design system, layout, animations
├── script.js       # ~530 lines — 24 IIFE modules
└── README.md       # You are here
```

---

## ✨ Sections

| Section | Description |
|---|---|
| Hero | Animated title, particle canvas, floating orbs |
| About | Bio, stats, available badge |
| Skills | 3D floating orbs with tech icons |
| Projects | Interactive showcase cards |
| Services | What I offer |
| Experience | Timeline with reveal animations |
| Testimonials | Client reviews |
| Contact | Contact form + links |

---

## ⚙️ JavaScript Modules (script.js)

All 24 modules are IIFEs inside `DOMContentLoaded`:

```
01 · Preloader          09 · Scroll Progress    17 · Project Cards
02 · Theme Toggle       10 · Parallax           18 · Services
03 · Custom Cursor      11 · About Section      19 · Testimonials
04 · Cursor Trail       12 · Stats Counter      20 · Experience Timeline
05 · Background Canvas  13 · Skills Orbs        21 · Flutter Showcase
06 · Navbar             14 · Orb Animations     22 · Contact Form
07 · Drawer Menu        15 · Skill Tooltips     23 · Easter Egg
08 · Scroll Reveal      16 · Projects Section   24 · Magnetic Buttons
```

---

## ✨ Features

- **Dark / Light theme** — persists in localStorage, defaults to dark
- **Custom cursor** — dot + ring + trail + context label
- **Background canvas** — interactive particle field with mouse parallax
- **Skills orbs** — 9 floating orbs with staggered animations, pause on hover
- **Flutter showcase** — breathing glow + 3D tilt on mousemove + typing cursor
- **Experience timeline** — separate IntersectionObserver using `.tl-in` class
- **Scroll reveal** — smooth entrance animations on all sections
- **Scroll progress bar** — red line at top tracks reading progress
- **Magnetic buttons** — CTA elements attract toward cursor
- **Fully responsive** — mobile drawer menu, stacked layouts

---

## 🛠️ Tech Stack

| Technology | Usage |
|---|---|
| HTML5 | Semantic, accessible markup |
| CSS3 | Custom properties, Grid, Flexbox, Keyframes |
| Vanilla JavaScript | Zero dependencies, 24 organized modules |
| Google Fonts | Bebas Neue · Cabinet Grotesk · Geist Mono |
| GitHub Pages | Free hosting & deployment |

---

## 🚀 Getting Started

```bash
# Clone
git clone https://github.com/revolk/portfolio.git

# Open
cd portfolio
open index.html
```

Or visit the live site at **[revolk.github.io/portfolio](https://revolk.github.io/portfolio/)**

---

## 📋 TODO — Pending Updates

- [ ] Replace placeholder email with real one
- [ ] Replace placeholder WhatsApp with real number
- [ ] Upload real CV as `cv-ramy-alturkey.pdf`
- [ ] Add real profile photo
- [ ] Add real project screenshots and GitHub links
- [ ] Update stats to real numbers

---

## 📬 Contact

- **Email** — finalrevolk@gmail.com
- **LinkedIn** — [linkedin.com/in/ramy-mohamed2023](https://www.linkedin.com/in/ramy-mohamed2023/)
- **GitHub** — [github.com/revolk](https://github.com/revolk)

---

<div align="center">
  Built by <strong>Ramy Al Turkey</strong> · Cairo, Egypt 🇪🇬<br/>
  <em>ALX Software Engineering Program</em>
</div>
