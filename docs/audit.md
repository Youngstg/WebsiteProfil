# Interactive Mode audit — continuous-sky rebuild, December 2026

Baseline: production build served locally at `http://localhost:3000`. Captured with
Playwright at **1440×900**, **1024×800 / 768×1024**, and **390×844 / 360×800** from boot
through every chapter and the final scroll position.

## What the rebuild changed

- A new **opening splash** precedes the journey: flat cyan sky, red
  "Interactive Resume of" ribbon, chunky **LUCKY IMMANUEL** title, original trees,
  mountain, chevron soil, and Lucky waiting on the same ground line. It is drawn with
  CSS and inline SVG only and hands over on scroll, the down arrow, or tap.
- One **600vw sky** paints a single morning-to-night gradient with no chapter seams,
  horizon lines, scene SVGs, or per-chapter backgrounds.
- Scroll pans the sky **500vw** (`--world-x: 0 → -83.3333%`) while the character, copy,
  and HUD stay fixed. The walker faces right and only idles or walks.
- Six landmarks (Jam Gadang, fish tank, desk, tower, telescope, mailbox) sit on the same
  `--ij-ground` baseline as the walker. The active landmark cross-fades per chapter.
- Content is plain text, lists, tabs, and one form directly on the sky. There are no
  panels, cards, scene props, device frames, portfolio photos, or galleries.
- Projects are summaries only. Detail pages are a single cream column with
  Problem → Solution → Technology → Results and no screenshots or iframes.
- Copy switches from ink to cream through `data-theme`; the sun, moon, and stars are
  anchored in the same sky and travel with it.

## Evidence in this folder

- `shots/desktop-*.png`, `shots/tablet-*.png`, `shots/mobile-*.png` — the opening
  splash, every chapter, end-of-scroll state, and project detail.
- `smoke-latest.txt` — functional suite result.
- `layout-latest.txt` / `layout-probe.json` — seven viewports × six chapters.
- `camera-latest.txt` / `camera-probe.json` — world travel, sun/moon, walker drift, and
  baselines through the journey.
- Files at the folder root such as `desktop-intro.png`, `*-journey.webm`,
  `measurements.json`, and `lighthouse-*.json` document the **previous** illustrated
  scene iteration and are kept as history, not as current evidence.

## Results

| Check | Result |
| --- | --- |
| Opening splash | Flat cyan sky with ribbon, **LUCKY IMMANUEL** title, six trees, mountain, chevron ground, and a front-facing Lucky; walker/ground baseline within **2 px**; title clears the walker by **16 px** at 1440×900; no horizontal overflow at 1440×900, 1366×768, 1024×1024, 844×390, 390×844, 360×800, or 320×568 |
| Journey length | 8,145 px at 1440×900 = **9.05 screen heights** |
| Sky | One continuous `600vw` gradient; stage measures exactly **6.00×** the viewport, no gaps or horizontal overflow |
| Camera | 13 samples; `--world-x` travels **83.23%** of the sky (**500vw**); walker drift **0 px** |
| Sun and moon | Sun in view at Hello; moon in view at the end; both world-anchored |
| Landmark baselines | Character/landmark bottom delta **0 px** at every probe; no landmark ever overlaps the content column |
| Layout | **42/42** viewport × chapter rows: content fits, no character or landmark overlap, **0** clipped tabs, **0** horizontal overflow |
| Mobile | Bottom bar with six items; tabs wrap; all six chapters fit 390×844 and 360×800 without nested scrolling |
| Smoke suite | **22/22** checks pass |
| Text-only stage | **0** scenes, **0** panels, **0** images inside the interactive stage |
| Project detail | Ordered four-section story; **0** device frames, galleries, or images; **0** iframes; one **Offline** badge for dead demos |
| Journey return | World row opens the matching page; “Kembali ke perjalanan” restores progress **0.509 → 0.509** with no boot screen |
| Accessibility modes | No-JS and `prefers-reduced-motion` visitors get the server-rendered Classic Mode; interactive mode starts only from the opening splash prompt |
| Console | No page or console errors during the QA capture, visual capture, or layout probe |

## Resolved symptoms from the first audit

The header slab, duplicate navigation, overlapping badge, clipped project cards, mixed
type treatments, board-shaped data blocks, empty upper half, and vertical camera moves
are gone. Interactive Mode is now one uninterrupted sky, one fixed walker, one active
landmark, and text that always sits clear of both.
