# Haribabu S — Portfolio

A modern, dark-themed, single-page developer portfolio built with HTML5, CSS3, Bootstrap 5, and vanilla JavaScript. Content is populated from the uploaded resume.

## File structure

```
portfolio/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   └── profile-placeholder.svg   ← generated monogram avatar (no photo was in the resume upload)
├── assets/
│   └── resume.pdf                ← copy of the uploaded resume, used by the "Download Resume" button
└── README.md
```

## Design

- **Theme:** dark navy (`#070b14`) with a blue → cyan gradient accent (`#2f6fed → #22d3ee`).
- **Typography:** Space Grotesk (headings), Inter (body), JetBrains Mono (terminal/code/data labels).
- **Signature motif:** a developer-console aesthetic — a typed terminal card in the hero, CLI-style `~/section` eyebrows, and a git-log-style experience timeline — since the resume centers on backend/API work.
- **Effects:** glassmorphism cards, animated skill bars, animated counters, scroll-reveal via `IntersectionObserver`, a lightweight canvas particle background, and a typewriter effect in the hero.
- All animation respects `prefers-reduced-motion`.

## Swapping in a real photo

No profile photo was included with the resume, so the hero and about sections currently use a generated "HS" monogram (`images/profile-placeholder.svg`). To use a real photo:

1. Add your photo to `images/` (e.g. `images/profile.jpg`).
2. In `index.html`, update the `src` on the `<img class="avatar-img">` element to point to it.

## Contact form

The contact form validates on the client and shows a success state, but **no backend is wired up** — submissions aren't actually sent anywhere yet. To make it live, either:

- Point the form at a form-backend service (e.g. Formspree, Getform), or
- Wire `js/script.js`'s submit handler to your own API endpoint.

## Running locally

No build step is required — open `index.html` directly in a browser, or serve the folder with any static server, e.g.:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Third-party assets (via CDN)

- Bootstrap 5.3.3
- Devicon 2.16.0 (tech logos)
- Font Awesome 6.5.2 (UI/social icons)
- Google Fonts: Space Grotesk, Inter, JetBrains Mono

An internet connection is required for these CDN assets to load.
