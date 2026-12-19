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

Content is edited in Keystatic (`keystatic.config.ts`; admin at `/keystatic`).
Storage follows the build: local files under `npm run dev`, Keystatic Cloud
in any production build (ADR-0001; setup in `docs/setup-vercel-keystatic.md`).
Vocabulary: `GLOSSARY.md`.

- `src/content/projects/<slug>.yaml`: one **Project** per file; the slug is
  the file name and the page address, fixed at creation. Text fields have
  `_lt`/`_en` variants; English is mostly empty.
- `src/content/project-order.yaml`: **Project order** (list of slugs).
  `src/content/site-settings.yaml`: **Site settings**.
- `src/assets/projects/<slug>/`: `cover_photo.*`, `site_plan.*` (optional;
  missing for Maudyklos and SBA, leave the space empty), `gallery/<n>/image.*`.
  The current images are crops of the PDF pages; the owner will supply proper
  photos.
- Pages read content only through `src/lib/content.ts` (`getProjects`,
  `getSiteSettings`, `getCategories`), never the YAML or the Reader directly.
  It checks content but never fails the build on content mistakes (the owner
  cannot see build logs): an incomplete Published Project, a missing or
  unsupported image file, or a Project order entry naming a missing slug is
  left out with a Lithuanian `[Turinys]` warning in the build log.
- `docs/audrius_cv_projects.pdf`: original source, `docs/pdf-pages/`: a render
  of each project's PDF page. The PDF uses a broken subset font; metadata was
  transcribed by hand. Don't attempt OCR/auto-cropping unless asked.

## Design

The agreed design lives in the Claude design canvas "DAUS portfolio design"
(https://claude.ai/artifact/WLWQ8yKv55aPPwidBhFvMY): project list
(numbered rows, photo + drawing), project detail (images stacked vertically,
not clickable / no lightbox), phone view, LT default with EN toggle,
Archivo Narrow, black & white.

Motion: only the scroll reveal in `src/components/ScrollReveal.astro` (rows and
images rise and fade in, and sink away again when scrolled back up). Other
motion styles were tried and set aside on branch `prototype/motion`.

## Ideas

`ideas/` holds one Markdown file per idea (see `ideas/README.md`), plus
`ideas/backlog.md` for open content, design and build tasks. Add new ideas
there; check it before implementing a feature.

## Workflow: pull requests merge themselves

The site owner cannot review or merge pull requests, and a change that is not
merged never reaches the live site. So for every change:

1. Work on a new branch from `main` and open a pull request (`gh pr create`).
2. Wait for the checks to finish: `gh pr checks <n> --watch` (Vercel preview
   build, GitGuardian). There is no other test suite; `npm run build` locally
   first.
3. If every check passes, merge it yourself straight away:
   `gh pr merge <n> --squash --delete-branch`. Vercel then deploys `main` to the
   live site in about a minute.
4. If a check fails, fix it on the same branch and repeat. Never merge a red PR.

Do not leave a PR open waiting for review unless the person you are working with
explicitly asks for that.

## Agent skills

### Issue tracker

GitHub Issues in vabalass/daus, via the `gh` CLI. See `docs/agents/issue-tracker.md`.

### Triage labels

Default five-role vocabulary (needs-triage, needs-info, ready-for-agent, ready-for-human, wontfix). See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: root `GLOSSARY.md` + `docs/adr/`. See `docs/agents/domain.md`.
