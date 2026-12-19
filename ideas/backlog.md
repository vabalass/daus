# Backlog

Smaller ideas and open decisions collected while reviewing the design
(https://claude.ai/artifact/WLWQ8yKv55aPPwidBhFvMY).

## Content

- [ ] Get site plans (situacijos schemos) for **Maudyklos g. 5c** and
      **SBA degalinės**. The PDF has none.
- [ ] Year for **Bernardo šiltnamis**.
- [ ] Image captions (LT/EN).
- [ ] English translations of titles, locations and descriptions.
- [ ] Proper individual photos to replace the crops from the PDF pages.

## Design

- [x] Phone view: follow the new desktop list layout (site plan above the
      text, bottom-aligned text, lighter numbers).
- [x] Project detail page: carry over the latest list styling (spacing, grey
      14px text, no dividing lines).
- [ ] "Apie" (about) section with bio and education?
- [ ] The other 21 projects from the PDF index as a text-only list below the 6
      projects with images?
- [x] AutoCAD crosshair pointer (full-screen hairlines + pickbox), see
      `ideas/autocad-cursor.md`.
- [ ] DAUS wordmark or his full name in the header?

## Build

- [ ] The end year in "Vilnius · 1996–2026" should update to the current year
      automatically.
- [x] Use the site plans (not floor plans) in the list: done in the Keystatic
      migration (`site_plan` field).
