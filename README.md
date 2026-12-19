# DAUS — Audrius Žalneravičius portfolio

Architecture portfolio site built with Astro, deployed to Vercel.

## Run locally

Requires Node.js 22.23.4 or newer (see `engines` in `package.json`).

```bash
npm install
npm run dev      # dev server at http://localhost:4321
npm run build    # production build into dist/ (this is the check; there is no test suite)
```

Astro 7 runs `npm run dev` as a background server: stop it with
`npx astro dev stop`.

## Layout

- `src/pages/`: routes (`index.astro` is the home page)
- `src/layouts/BaseLayout.astro`: page shell with header, `<main>` and footer
- `src/components/`: `Header.astro`, `Footer.astro`
- `src/styles/global.css`: colours, font, and the shared `.container` / `.grid` classes
- `src/lib/site.ts`: studio description and contacts (placeholders until Site settings exist)

The Archivo Narrow font comes from `@fontsource/archivo-narrow` and is served
from the site itself (no Google Fonts).

## Content and design references

- `data/projects.json`: project data (LT/EN fields, ordered as on the site)
- `data/images/<slug>/`: the original full-page images from the PDF and
  `crops/` with individual photos (`p*.jpg`) and drawings (`d*.jpg`)
- `docs/audrius_cv_projects.pdf`: original source document (CV + 27-project index)
- `docs/implementation-plan.md`, `GLOSSARY.md`, `docs/adr/`: plan, vocabulary, decisions
- Design: Claude design canvas "DAUS portfolio design"
  (https://claude.ai/artifact/WLWQ8yKv55aPPwidBhFvMY)
