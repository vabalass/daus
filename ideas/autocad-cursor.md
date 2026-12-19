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

Option 1: a small CSS cursor. A 25px plus with short, finite 1px arms in near-black
at 55% opacity, hotspot in the centre; fully black over links and buttons; I-beam
in inputs. Only on `(hover: hover) and (pointer: fine)`. No script, so no lag and
nothing to block clicks.

Full-window hairlines (option 2) were built first and rejected by the owner's
family: lines across the whole screen are too much. The cursor must stay a plus.

## Open questions

- Should the pickbox show the coordinates as AutoCAD does, for example a
  tiny `X 1204 Y 386` label next to the cursor? This is fun, but it may be too much.
