# Yabets — Portfolio Website

An ultra-premium personal portfolio for **Yabets**, a Full Stack Web Developer from Ethiopia. Built with pure **HTML5, CSS3, and vanilla JavaScript (ES6)** — no frameworks, no build step.

## ✨ Highlights

- Dark, futuristic theme with purple → blue neon gradients and glassmorphism
- Signature hero visual: a rotating **orbit system** of tech glyphs around the profile photo, with floating glass cards
- Canvas particle background with a subtle connective network
- Cursor glow, magnetic buttons, scroll progress bar, and navbar hide/show on scroll
- Typing animation, animated number counters, and animated skill bars — all triggered on scroll via `IntersectionObserver`
- Fully responsive: desktop, laptop, tablet, and mobile, with a slide-out mobile menu
- Respects `prefers-reduced-motion`
- Semantic, accessible HTML with visible focus states

## 📁 Project structure

```
portfolio/
│
├── index.html      Markup for every section
├── style.css       Design tokens + all styling (sectioned, commented)
├── script.js       All interactivity & animations (sectioned, commented)
│
├── images/
│     profile.jpg    Hero & About portrait
│
├── assets/          Place a downloadable CV here as Yabets-CV.pdf
│
└── README.md
```

## 🧩 Sections

Home (hero) · About · Skills · Services · Featured Projects · Experience · Testimonials · Contact · Footer

## 🛠️ Customizing content

Most dynamic content (skills, services, projects, timeline, testimonials) lives as simple JavaScript arrays near the top of `script.js` — edit the objects there and the page re-renders automatically. Static copy (hero text, about paragraphs, contact details) lives directly in `index.html`.

To enable a real "Download CV" button, add a PDF at `assets/Yabets-CV.pdf`.

To wire up the contact form to a live backend (e.g. **Supabase**, Formspree, or a serverless function), replace the `submit` handler in `script.js` (`initContactForm`) with your API call.

## 🚀 Running locally

No build tools required — just open `index.html` in a browser, or serve the folder with any static server, e.g.:

```bash
npx serve .
```

## 🎨 Design tokens

All colors, fonts, radii, and easing curves are defined as CSS custom properties at the top of `style.css` under `:root`, so the entire palette can be restyled from one place.

---
Designed & developed by **Yabets**.
