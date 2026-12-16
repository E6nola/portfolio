# Sultan Herawan — Portfolio

Static portfolio website of **Muhammad Sultan Hafidz Herawan** (`A12.2024.07163`), Information Systems undergraduate at Universitas Dian Nuswantoro (UDINUS) Semarang.

Live URL: `https://e6nola.github.io/portfolio/`

## Structure
- `index.html`, `styles.css`, `script.js` — Bilingual (`EN` / `ID`) editorial horizontal-story portfolio (desktop `>=1024px`) with vertical responsive layout below `1024px`.
- `assets/fonts/` — Self-hosted variable OFL fonts: `Fraunces` (display, Title Case) and `Outfit` (body/UI) on a `1.333` Perfect Fourth scale.
- `assets/vendor/` — Vendored `gsap.min.js`, `ScrollTrigger.min.js`, and `lenis.min.js`.
- `assets/img/` — Background-removed studio bust portrait (`sultan_bust_web.webp`).
- `assets/cv/` — Monochrome ATS resume PDFs (English & Indonesian).
- `assets/data/certificates.js` — 64 verified Coursera credentials (8 specializations + 56 courses).
- `docs/reference-study.md` — Clean-room visual & structural design notes.

## Design & Motion system (v4)
- **Color Palette (60-30-10 Ratio)**: Dominant **Merino** (`#F5EEDD` / `#EBE1CB`), Structural **Venice Blue** (`#16587B`) + **Deep Venice** (`#0D354A`, `11.17:1` AAA on Merino), and Accent **Rock Blue** (`#84B3CE`, `5.73:1` AA with Deep Venice).
- **Desktop Multi-Axis Stage (`>=1024px`)**: Runs in `assets/js/stage.js` regardless of OS `prefers-reduced-motion` settings so Windows users with OS animations turned off still experience vertical rise, curved Y+X corner turns (`sine.out` / `sine.in`), wide horizontal tracks with `-9.2deg` skew curtains, flat illustration gallery (`#tunnel`), hero mousemove parallax, and the `#stage-hud` direction HUD.
- **Chapter entrances** use native Web Animations in assets/js/entrance.js. Headings and cards settle in sequence on the first forward visit. Returning to an earlier chapter shows the content immediately. Reduced motion uses a short fade.
- **Visual gallery** uses flat SVG illustrations with localized detail diagrams in `assets/visuals/`. Navigation supports horizontal dragging or arrow keys. Vertical wheel input continues the chapter route.
- Hero features a bust portrait crop (`assets/img/sultan_bust_web.webp`), clean `SH` corner monogram, and a `<=1.2s` session preloader.
- Tablet & mobile (`<1024px`) use standard vertical scrolling with Lenis smooth wheel and a viewport observer that reveals each row on its first forward entry.
- Previous static v1 site is preserved on branch `v1-lama`.

## Local Preview
Run any static file server from the repository root:

```sh
python -m http.server 8080
```

Then open `http://localhost:8080/`.
