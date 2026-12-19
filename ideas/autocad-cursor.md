# AutoCAD crosshair cursor

**Status:** done: option 2 (full-screen crosshair), `src/components/Crosshair.astro`

## What

Replace the normal mouse pointer on the site with a cursor that looks like the
AutoCAD drawing crosshair: two thin black lines crossing at the pointer, with
a small square "pickbox" in the middle.

## Why

The site belongs to an architect. A crosshair is the cursor architects work
with every day in CAD, so it ties the site to his craft without adding colour
or decoration. It suits the black & white, minimal design.

## Options

1. **Small crosshair cursor (CSS only).** An SVG cursor about 32×32px: a
   crosshair with a pickbox. It's one line of CSS, needs no JavaScript and
   works everywhere a mouse is used.
   `cursor: url('/cursor-crosshair.svg') 16 16, crosshair;`
2. **Full-screen crosshair (like AutoCAD with the crosshair size at 100%).**
   Two hairlines run across the whole window, following the mouse, with the
   pickbox at the centre. This makes more of a statement and needs a little
   JavaScript, with `pointer-events: none` so it never blocks clicks.
3. **A mix:** a small crosshair everywhere, and on project photos the
   lines stretch to the edges of the image.

## Notes for implementation

- Use thin 1px black lines. Mix them against the background with
  `mix-blend-mode: difference` so the cursor stays visible on dark photos.
- Keep a normal pointer (or the crosshair with a small hand) on links and
  buttons, so it is clear what can be clicked.
- Touch screens have no cursor: show nothing extra on phones and tablets
  (`@media (hover: none)`).
- Respect "Reduce motion" (`prefers-reduced-motion`): no easing or trailing
  for option 2, just move the lines with the pointer.
- Hide the custom cursor when the mouse leaves the window.

## Decision

A large plus that follows the mouse: 1px arms 40px long on each side (finite, not
across the whole window) and a 7px pickbox in the centre, near-black at 35%
opacity. The pickbox fills in over links and buttons. Script overlay
(`requestAnimationFrame` + `transform`, no easing), `pointer-events: none`, only
on `(hover: hover) and (pointer: fine)`, never under `/keystatic`; I-beam kept in
inputs.

History: full-window hairlines were too much; a small 25px CSS cursor plus was
too small. CSS cursors can't reliably be this large (browsers cap/block cursors
over 32–128px), hence the overlay.

Later (Dec 2026) shrunk by a third on request: arms 60px → 40px, pickbox 9px → 7px
(odd size so it stays centred on the 1px lines).
