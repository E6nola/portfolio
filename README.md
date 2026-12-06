# Sultan Herawan — Portfolio

Static portfolio website of **Muhammad Sultan Hafidz Herawan** (`A12.2024.07163`), Information Systems undergraduate at Universitas Dian Nuswantoro (UDINUS) Semarang.

Live URL: `https://e6nola.github.io/portfolio/`

## Structure
- `index.html`, `styles.css`, `script.js` — Bilingual (`EN` / `ID`) editorial horizontal-story portfolio (desktop `>=1024px`) with vertical responsive layout below `1024px` and `prefers-reduced-motion` support.
- `assets/fonts/` — Self-hosted `Anton` and `Manrope` (`.woff2`).
- `assets/vendor/` — Vendored `gsap.min.js`, `ScrollTrigger.min.js`, and `lenis.min.js`.
- `assets/img/` — Background-removed studio portrait (`sultan_cutout_web.webp`).
- `assets/cv/` — Monochrome ATS resume PDFs (English & Indonesian).
- `assets/data/certificates.js` — 64 verified Coursera credentials (8 specializations + 56 courses).
- `docs/reference-study.md` — Clean-room visual & structural design notes.

## Local Preview
Run any static file server from the repository root:

```sh
python -m http.server 8080
```

Then open `http://localhost:8080/`.
