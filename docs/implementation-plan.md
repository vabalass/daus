# Implementation plan (agreed 2026-12-19)

Design source: Claude design canvas https://claude.ai/artifact/WLWQ8yKv55aPPwidBhFvMY
Vocabulary: `GLOSSARY.md`. Editor login decision: `docs/adr/0001-keystatic-cloud-for-editor-login.md`.

## Stack and hosting

- Astro + Keystatic, in this repo at the root. `data/` content moves into Keystatic content folders; `docs/` and `ideas/` stay.
- Editing: Keystatic Cloud (email login). Images stored in the repo, optimised by Astro (no Keystatic Cloud images).
- Hosting: Vercel (Astro adapter), free subdomain first; buy a domain later.
- Accounts (GitHub, Vercel, Keystatic Cloud) owned by the developer; the site owner is an editor in Keystatic Cloud only.
- Plain `npm`, no test suite; Vercel build is the check. No analytics in v1.
- Archivo Narrow self-hosted via an npm font package (no Google Fonts).

## Content model

- **Project**: title, short label, category (gyvenamieji | visuomeniniai | komerciniai), location, years (free text), architects, description, cover photo, site plan (optional), gallery (image + caption, ordered), published. All text fields LT + EN.
- **Project order**: one drag-sortable list (singleton); a project's number is its position.
- **Site settings**: studio description, email, phone, address.
- Editor field labels in Lithuanian, with hints on tricky fields (e.g. short label: "Tipas, adresas, miestas, be kablelių").
- v1 uses the photos cropped from the PDF; the owner replaces them later.

## Behaviour

- List: three columns (site plan | cover photo | short label one word per line), centred on the photo's midline. Photos greyscale, colour on hover (desktop).
- Menu (right column): Visi projektai, categories, Kontaktai, LT/EN. Category filter is client-side and reflected in the URL (`/?kategorija=gyvenamieji`). Categories with no published projects are hidden. Projects keep their order number when filtered.
- Empty site plan → empty white space (no placeholder box).
- Project page URL: `/projektai/<slug>/`, EN `/en/projects/<slug>/`; slug fixed at creation.
- Project page: "← Atgal" top-left, "Kitas →" top-right (loops last → first), "← Atgal" again at the bottom. Empty fields (years, architects, location) are omitted.
- i18n: LT at `/`, EN at `/en/`; EN toggle hidden until EN texts exist.
- Footer: white, minimal: "© DAUS <current year>" + contacts.
- Per-page titles ("<Title> — DAUS") and Open Graph image = cover photo. Minimal 404 "Puslapis nerastas".

## Git and build order

1. Commit current uncommitted work to `main`.
2. Build on branch `astro-site`, one commit per step, then a PR (Vercel preview):
   1. Astro skeleton, font, layout grid
   2. Migrate 6 projects (+ short labels, categories)
   3. List page with menu filter
   4. Project page
   5. Phone layout
   6. Keystatic editor
   7. EN routes (toggle hidden)
   8. 404 + link previews
3. Developer connects Vercel and Keystatic Cloud (step-by-step instructions provided at the end).

## Out of scope for v1

AutoCAD cursor, English translations, analytics (see `ideas/backlog.md`).
