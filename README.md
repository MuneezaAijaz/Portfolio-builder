# PortfolioCraft

**Build Your Professional Portfolio in Minutes.**

A premium, fully static portfolio builder & generator. Fill a form, pick a template, and watch a live portfolio preview update instantly. No frameworks, no backend — just modern web fundamentals.

## Tech Stack (strictly)
- HTML5
- CSS3 (custom design system with glassmorphism, gradients, soft shadows)
- Bootstrap 5.3
- Vanilla JavaScript (ES6)
- GSAP 3 (with ScrollTrigger) for animations

Everything runs 100% on the frontend. Data is stored in `localStorage`.

## Folder Structure
```
portfolio-generator/
├── index.html         # Landing page (hero, features, how, templates, testimonials, FAQ, CTA, footer)
├── builder.html       # Multi-step builder + live preview + customization panel
├── preview.html       # Standalone full-page preview (reads from localStorage)
├── assets/
│   ├── css/
│   │   ├── style.css       # Global design system
│   │   └── preview.css     # Live preview + 4 templates
│   ├── js/
│   │   ├── common.js       # Shared utilities (theme, toast, scroll, loader)
│   │   ├── landing.js      # Landing page GSAP animations
│   │   ├── preview.js      # Preview renderer (shared)
│   │   └── builder.js      # Builder form logic + state
│   ├── images/
│   └── icons/
│       └── favicon.svg
└── README.md
```

## Getting Started
Open `index.html` in any modern browser. That's it — no build step.

For local dev with live-reload you can run:
```bash
npx serve .
```

## Features
- Multi-step form (Personal, Contact, Skills, Education, Experience, Projects, Services, Testimonials)
- Live real-time preview
- 4 professional templates: Modern Dark, Minimal White, Glassmorphism, Gradient
- Full customization: primary/secondary colors, font family, border radius, card style, layout width, section spacing, dark/light preview mode
- Add/remove unlimited skills, education, experience, projects, services, testimonials
- Image uploads (profile, projects, testimonial photos) via FileReader
- Auto-save + restore via LocalStorage
- Copy shareable link (mock), Print portfolio (PDF-ready), Clear all
- Device preview (Desktop, Tablet, Mobile)
- GSAP hero animations, scroll-reveal, animated counters, typewriter, orb parallax
- Scroll progress bar, back-to-top, toast notifications, loading screen
- Dark / Light theme toggle with memory
- Fully responsive & accessible
