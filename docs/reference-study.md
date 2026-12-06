# Reference Study: Charles Leclerc Official Website (Clean-Room)

Captured on 2026-12-06 via **Craft Anything v0.6.1** (`craft-anything-cli` clean-room mode: `web_site_open`, `web_site_capture` at 1440px, 1024px, 390px with `noise_pass: true`, and `web_page_states_capture`) plus Playwright scroll-frame inspection (`https://charlesleclerc.com/en/` and `https://charlesleclerc.com/en/the-man/`).

No proprietary source code, fonts, or images from the reference are copied.

---

## 1. Colour Palette (Measured from `capture.json`)

| Role | Hex | Usage in Reference |
|---|---|---|
| Deep Ink / Dark Surface | `#000016` | Primary text on light, dark interstitials, 4-card containers, footer background |
| Primary Paper Surface | `#f1f1f1` | Main light canvas, text on dark surfaces |
| Secondary Light Surface | `#e3e3e3` | Subtle panels, dividers, alternating light containers |
| Slate Card / Surface | `#1a1a26` | Secondary dark blocks & hover surfaces |
| Muted Label / Eyebrow | `#6f6f6f` | Small uppercase eyebrows (`12px`), secondary captions |
| Accent Blue (CTA) | `#95c4eb` | Fixed/hero bottom-right CTA pill (`button--blue`), interactive accents |
| Accent Red (Reference Motorsport) | `#e4032e` | Reference F1 team badges (not used as primary in Sultan's site; replaced by UDINUS-jacket royal/sky blue `#1d4ed8` / `#95c4eb` to harmonize with the portrait) |
| Translucent Overlay | `#00000033` | Image scrims & subtle backdrop tint |

## 2. Typography & Scale (Measured from `capture.json`)

- **Display Font (Condensed Bold):** Reference uses commercial `coign-87-bold`. Self-hosted OFL stand-in for Sultan's site: **Anton** (`Regular 400`, condensed uppercase, tight tracking `-0.01em` to `0.01em`).
- **Body / UI Font:** **Manrope** (`400`, `500`, `600`, `700`), self-hosted as `.woff2` (OFL).
- **Measured Type Sizes:**
  - Giant horizontal quote / backdrop text: `220px` – `448px` (`clamp(120px, 24vw, 380px)`)
  - Hero display headline: `clamp(72px, 14vw, 220px)`
  - Section condensed headings: `52px` (`clamp(36px, 4.2vw, 68px)`)
  - Lead / editorial prose: `24px` (`clamp(18px, 1.8vw, 24px)`) and `20px`
  - Standard body: `15px`
  - UI buttons / eyebrows / metadata: `10px`, `11px`, `12px`, `13px` (uppercase, tracked)

## 3. Spacing, Radii & Visual Motifs

- **Header padding:** `0 32px` at `>=1024px` (gap `40px`), `0 16px` at `390px` (gap `24px`).
- **Radii:** `5px` and `8px` on cards/buttons, `32px` on pills, plus characteristic chamfered corner cuts (`clip-path` diagonal notch on the top-left logo tab and bottom-right CTA button).
- **Editorial Dividers:** `1px` horizontal hairline rule above section blocks with a tiny `4px × 4px` square marker (`▪`) + uppercase eyebrow label (`12px`).
- **Subtle Background Pattern:** Fine slanted/tilted grid lines (`~1px`, very low opacity) on the `#f1f1f1` light canvas.

## 4. Layout Architecture & Section Order

- **Desktop (`>=1024px`):** Horizontal-scroll narrative track driven smoothly via GSAP + ScrollTrigger horizontal pin + Lenis smooth scroll, with a `CHAPTERS` dropdown/nav and 2-line menu drawer, plus a persistent bottom-right chamfered blue CTA.
- **Tablet & Mobile (`<1024px`):** Clean vertical stack, zero horizontal overflow (`scrollWidth <= clientWidth`).
- **Reduced Motion (`prefers-reduced-motion: reduce`):** Disables GSAP pin and Lenis smooth scroll; renders clean accessible vertical/static flow.

### Section Mapping (Reference -> Sultan Herawan)

1. **Hero:** Full-viewport framed canvas, top-left notched monogram (`SH`), top-right `CHAPTERS` + `EN / ID` toggle + menu drawer, giant condensed `SULTAN HERAWAN`, portrait cutout (`sultan_cutout_web.webp`), role subtitle (`Information Systems Student · Data & AI Workflow Automation`), bottom-right `#95c4eb` CTA (`Download CV`).
2. **About ("The Man"):** Split narrative + academic/technical summary (UDINUS Semarang, S1 Information Systems, Sem 5, IPK 3.52).
3. **Quote Interstitial 1:** Giant condensed sweeping statement on `#000016` dark canvas (`SYSTEMS FIRST. TOOLS SECOND.`).
4. **Numbers ("Standings"):** Hairline-divided stat rows (`3.52` GPA, `85` Credits Passed / `108` Projected Jan 2027, `8` Specializations / `64` Coursera Certs, `541,909` Retail Rows Analysed, `23` Public GitHub Repos).
5. **4 Competency Cards (Interactive Overlay):** 4 dark `#000016` staggered cards (`Systems Analysis & Design`, `Web & Databases`, `IS Governance, Security & Data`, `AI Workflow Automation`) with diagram previews and click-to-open detail overlays.
6. **Quote Interstitial 2:** Giant condensed sweeping statement (`MEASURE EVERYTHING. SHIP CLEAN.`).
7. **Timeline ("Calendar"):** Structured milestone track (`2024–Present` UDINUS S1 SI, `Oct 2026` 8 Coursera Specializations, `Jan–Feb 2027` Internship Target, `Jan 2028` Sem 7 Graduation Target).
8. **Projects ("News"):** Curated interactive showcase of Sultan's key academic, data mining, automation, desktop, and web projects with direct GitHub / GitHub Pages links and diagram gallery modal.
9. **Credentials ("Partners"):** Clean text wordmark wall (`IBM`, `Google`, `University of Illinois`, `Packt`, `Infosec`, `SkillUp`) + expandable searchable repository of all 64 verified Coursera certificates.
10. **Contacts & Footer:** `#000016` full footer with monogram/wordmark, emails (`sultan.hafidz@gmail.com`, `112202407163@mhs.dinus.ac.id`), GitHub link, CV PDF download links, `EN / ID` switch, and navigation columns.
