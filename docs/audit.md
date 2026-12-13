# Interactive Mode audit — December 2026

Baseline: production build served locally at `http://localhost:3000`, commit `b31ce17`.
Captured with Playwright at **1440×900** and **390×844** (desktop + mobile), from boot
to the final contact chapter, including a full scroll pass.

Evidence in this folder:

- `desktop-{intro,skills,experience,projects,achievements,finish}.png`
- `mobile-{intro,skills,experience,projects,achievements,finish}.png`
- `desktop-journey.webm`, `mobile-journey.webm`
- `measurements.json` (bounding boxes, overlaps, overflow, scroll ranges)

## What the capture confirms

| Symptom | Evidence |
| --- | --- |
| Header is a dark, thick slab over a pastel world | 72 px tall bar at 1440 px; dark ink background; present on every chapter |
| Two navigation systems compete | Six top pills + right-hand altitude meter; both float above content |
| Character and title bubble cover data | Character `z-index: 42` sits above cards (`z-index: 40`); tag is attached to the character |
| Category tag covers screenshots | "CASE STUDY" badge is positioned inside the thumbnail frame |
| Project cards are clipped and misaligned | 23–25 board/card rectangles extend past the viewport at every stop; preview row uses mixed, fixed-size slots |
| Journey is effectively one long rightward pan | 15,552 px of scroll at 1440 px = **10.8 screen widths** of horizontal travel (target: ≤ 3) |
| Too many type treatments | Inter and Fraunces mixed with pixel labels; sizes from 8 px to 64 px; heavy uppercase letterspacing on labels |
| Upper half of the screen is empty | Chapter headers occupy the top, but decorative scenes and the character sit in the lower third |
| Data always arrives as the same card | Skills, experience, achievements, and contact all reuse the same bordered “board” container and entrance |
| Mobile has no dedicated navigation | Top bar is compressed; altitude rail is absent; no level list |

## Issue list to resolve

### 1. Shell and navigation
- The header consumes layout and shifts the world; it must become an auto-hiding
  overlay with no layout space.
- Six top pills duplicate the right meter. Replace both with **one** right rail.
- The old altitude meter is decorative and unlabeled. Replace with depth/altitude for
  the active chapter and the six level icons.
- Mobile needs a single 44 px menu button plus a bottom level bar.

### 2. Composition and overlap
- The character is layered above cards; nothing may sit in front of text or thumbnails.
  Character and title bubbles belong in the sky zone.
- Project tags must hang outside the artwork, never over it.
- Content must start high enough that the upper half carries title, mascot, and world
  detail instead of empty sky.
- Last stop must leave the active card fully inside the viewport with breathing room.

### 3. Visual language
- Flat vector illustration only. Remove pixel-art sprites, thick outlines, dark
  glass panels, and serif/handwritten display type from Interactive Mode.
- Two families: rounded display (Baloo 2) for titles/labels/buttons, Inter for body.
  Sentence case; no wide-tracked uppercase labels.
- One cream/ink/yellow core palette, one dominant hue per chapter.
- Soft shadows only under objects; gradients only for sky and water.

### 4. Information architecture
- Current mode is a horizontal strip of boards. Rebuild as a path: Hello (flat) →
  Skills (dive) → Work (climb) → Projects (tower) → Honors (sky) → Contact (parachute).
- Skills must become five depth zones with a fish per skill and a size legend.
- Work must become altitude = chronology, with posts and a summit.
- Projects must become a dollhouse tower with a lift, categories as floors, and all
  28 projects present as rooms/tiles.
- Honors must become constellations with connected stars and count-up figures.
- Contact must become a night plaza with a mailbox form and a success animation.

### 5. Motion and feedback
- The old scene has one uniform parallax and sprite swaps. New motion separates
  scrubbed camera/character movement from one-shot object entrances and ambient loops.
- Add proximity reactions, dwell zones, anticipation/overshoot, secondary motion, and
  state blending.
- Add an explicit transition moment between chapters (dive, bubbles, lift, balloon,
  parachute) rather than a continuous pan.

## Baseline metrics

```text
Desktop 1440×900   scroll range 15,552 px (~10.8 screen widths)
Mobile  390×844    scroll range  5,109 px
Horizontal overflow 0 px (old horizontal world)
Clipped cards per stop: 23–25
Header height: 72 px desktop / 53 px mobile
Fonts in game layer: Inter + Fraunces (+ pixel utility classes)
Console/page errors: none
```

The rebuild targets: horizontal camera travel ≤ 3 screen widths, no clipped active
content, one navigation rail, one display family, and a scene-specific composition at
every stop.

## Rebuild verification — illustrated world

Measured against the rebuilt production build at 1440×900 and 390×844. Evidence is
saved beside this file (`layout-probe.json`, `camera-probe.json`,
`lighthouse-*.json`); screenshots from `npm run qa` go to the OS temp folder.

| Check | Result |
| --- | --- |
| Journey length | 8,145 px of scroll at 1440×900 (9.05 screen heights); the old build travelled 15,552 px horizontally (10.8 widths) |
| Horizontal camera travel | 58 viewport units across the full path (< 1 viewport width); at most 36 units inside Hello |
| Camera behaviour | `--cam-x/--cam-y` sampled from keyframes on every frame; sky/far/mid/main/fg transforms move at 0.1 / 0.3 / 0.6 / 1 / 1.4 ratios |
| Artwork coverage | 12 camera samples across six levels; 0 viewport gaps at the top, bottom, left, or right |
| Scene budget | 2 scenes mounted at rest and during transitions; six layered SVGs lazy-loaded |
| Layout probe | 42/42 viewport × level rows with 0 character/panel overlaps, 0 text overlaps, 0 horizontal overflow |
| Mobile content fit | Projects and Honors panels sit inside 390×844 and 360×800 without nested scrolling |
| Character clearance | No text or thumbnail overlap from 1024 px up; 768 px path shifted to x ≥ 88 vw |
| Project hand-off | World room opens the matching detail page, starts one native view transition, and “Kembali ke perjalanan” restores the exact progress (0.506 → 0.506) with no boot screen |
| Smoke suite | 23/23 checks pass (Classic fallback, reduced motion, camera scrub, fish legend, archive, detail, mobile HUD, Link return, browser Back) |
| QA capture | 23 desktop/mobile screenshots; 0 console or page errors |
| Lighthouse (mobile) | Game boot 99 / 100 / 100 / 100 · Classic 99 / 100 / 100 / 100 · Archive 100 / 100 / 100 / 100 · Project detail 85 / 100 / 100 / 100 (performance / accessibility / best practices / SEO) |

The first audit symptoms are resolved: one auto-hiding HUD rail replaces the header and
duplicate tabs; content starts in the upper half; project tags sit outside artwork; the
active panel is never clipped; two rounded families replace mixed serif/pixel type; and
the journey is a path with dives, climbs, a lift, a balloon, and a parachute instead of
one uniform rightward strip.
