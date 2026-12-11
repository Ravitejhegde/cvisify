# CVisify on GitHub Pages

The project page for **CVisify**, a tool that tailors a Word resume to one job description while keeping its layout.

- Live page: https://ravitejhegde.github.io/cvisify/
- The product: https://www.cvisify.com/
- The code of the product: https://github.com/Ravitejhegde/ResumeOptimizer_version_2

## What is here

| File | What it is |
|---|---|
| `index.html` | The page |
| `assets/styles.css` | Styles (light and dark follow the visitor's system setting) |
| `assets/app.js` | The small example in the hero: tap a skill, the resume line and the job match update |
| `assets/img/` | Screenshots of the real app, made with a made-up person (Asha Kumar) and made-up companies |
| `assets/fonts/` | Bricolage Grotesque and Source Serif 4, self-hosted (SIL Open Font License, see the `OFL-*.txt` files) |
| `.nojekyll` | Tells GitHub Pages to serve the files as they are |

No trackers, no cookies, no external requests: fonts and images are served from this repository.

## Publish

Settings > Pages > Build and deployment > Source: **Deploy from a branch**, Branch: **main**, folder **/ (root)**, Save.
The page appears at https://ravitejhegde.github.io/cvisify/ within a few minutes.

## Change it

Edit `index.html` and push. To preview on your computer: `python -m http.server 8000` in this folder, then open
http://localhost:8000/.
