# Mariosd23.github.io

Static project index for **Marios Ntinoulis**, published at [mariosd23.github.io](https://mariosd23.github.io/).

## Run locally

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000`. There is no build step or runtime dependency.

## Structure

```text
index.html                 Project index, profile and contact routes
src/styles.css             Responsive layout and print styles
src/main.js                Search, filters, accordions and project deep links
assets/favicon.svg         Favicon
assets/fonts/              Self-hosted Open Sans fonts and OFL licence
```

## Behaviour

- Native `details` rows provide keyboard-accessible project case studies.
- Search and category filters work without a backend.
- Each project has a copyable anchor link.
- Printing expands all project entries and restores their previous state afterwards.
- Reduced-motion preferences are respected.

## Deploy

GitHub Pages serves the repository root from the `main` branch.

## Privacy and attribution

- No email address, phone number, portrait, analytics or third-party tracker is included.
- Professional contact routes are LinkedIn and GitHub.
- Open Sans is self-hosted under the SIL Open Font License; see `assets/fonts/OFL.txt`.
- Project entries distinguish public source, documentation-only case studies, live products, local prototypes and reported academic results.
