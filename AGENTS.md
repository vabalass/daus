# AGENTS.md

Guidance for AI coding agents working in this repository.

## Current state

A black & white architecture portfolio for Audrius Žalneravičius, being
built with Astro (Vercel adapter, static output) per
`docs/implementation-plan.md`. The earlier Django prototype was deliberately
removed (it is in git history; do not restore it unless asked).

- No test suite: `npm run build` is the check; inspect `dist/` for output.
- Every page uses `src/layouts/BaseLayout.astro` (header, `<main class="container">`,
  footer). Lay out columns with the `.grid` class from `src/styles/global.css`.
- Never load fonts from Google; Archivo Narrow comes from `@fontsource/archivo-narrow`.

## Content

- `data/projects.json`: array of projects in display order. Fields:
  `slug`, `order`, `is_published`, `title_lt/en`, `year`, `location_lt/en`,
  `architects_lt/en`, `description_lt/en`, `images[]` (`file`, `type`
  photo|drawing, `caption_lt/en`, `order`), `cover_photo`, `cover_drawing`
  (null if none), `missing` (e.g. `["drawing"]`). English fields are mostly empty.
- Every project in the list must show a photo AND a drawing. Where
  `cover_drawing` is null, the design shows a "Brėžinys — trūksta" box until
  the owner supplies one (currently Maudyklos and SBA).
- `data/images/<slug>/<slug>-page.png`: full render of the project's PDF page
  (composite). `crops/p*.jpg` = individual photos, `crops/d*.jpg` = drawings,
  cropped by hand from those pages for the design mockups.
- `docs/audrius_cv_projects.pdf`: original source. It uses a broken subset
  font; metadata was transcribed by hand. Don't attempt OCR/auto-cropping
  unless asked.
- The site owner will later supply proper individual photos.

## Design

The agreed design lives in the Claude design canvas "DAUS portfolio design"
(https://claude.ai/artifact/WLWQ8yKv55aPPwidBhFvMY): project list
(numbered rows, photo + drawing), project detail (images stacked vertically,
not clickable / no lightbox), phone view, LT default with EN toggle,
Archivo Narrow, black & white.

## Ideas

`ideas/` holds one Markdown file per idea (see `ideas/README.md`), plus
`ideas/backlog.md` for open content, design and build tasks. Add new ideas
there; check it before implementing a feature.

## Agent skills

### Issue tracker

GitHub Issues in vabalass/daus, via the `gh` CLI. See `docs/agents/issue-tracker.md`.

### Triage labels

Default five-role vocabulary (needs-triage, needs-info, ready-for-agent, ready-for-human, wontfix). See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: root `GLOSSARY.md` + `docs/adr/`. See `docs/agents/domain.md`.
