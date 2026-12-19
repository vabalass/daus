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
- `src/lib/site.ts`: studio description and contacts for the header and footer (from Site settings)

The Archivo Narrow font comes from `@fontsource/archivo-narrow` and is served
from the site itself (no Google Fonts).

## Content and design references

- `keystatic.config.ts`: content model (Projects, Project order, Site settings);
  the editor runs at http://127.0.0.1:4321/keystatic under `npm run dev` (local
  files, no login); in production it uses Keystatic Cloud login at `/keystatic`.
  One-time Vercel and Keystatic Cloud setup: `docs/setup-vercel-keystatic.md`
- `src/content/`: content files (YAML) written by Keystatic
- `src/assets/projects/<slug>/`: Project images (cover photo, site plan, gallery)
- `src/lib/content.ts`: the only way pages read content; fails the build on invalid content
- `docs/audrius_cv_projects.pdf`: original source document (CV + 27-project index);
  `docs/pdf-pages/`: a render of each project's PDF page
- `docs/implementation-plan.md`, `GLOSSARY.md`, `docs/adr/`: plan, vocabulary, decisions
- Design: Claude design canvas "DAUS portfolio design"
  (https://claude.ai/artifact/WLWQ8yKv55aPPwidBhFvMY)
