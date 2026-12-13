# Lucky Immanuel Sitanggang — Interactive Resume

An original illustrated interactive resume for **Lucky Immanuel Sitanggang**, a software engineer working on AI, full-stack, and accessible products. The site turns the portfolio into a six-chapter illustrated walkthrough while keeping a fully server-rendered **Classic Mode** for search engines, reduced-motion visitors, low-end devices, and anyone who prefers a conventional page.

- **Interactive mode:** a six-level illustrated journey with a keyframed camera path, layered SVG scenes, an original mascot with twelve animated states, proximity reactions, an auto-hiding HUD, and scroll-driven parallax with a reduced-motion Classic Mode fallback.
- **Chapters:** Hello (morning at Jam Gadang), Skills (five ocean depths), Work (a mountain where altitude is chronology), Projects (a seven-floor project tower), Honors (night-sky constellations), Contact (parachute descent to the lit plaza).
- **All 28 projects:** six featured rooms plus 22 small world markers, a complete filterable archive at `/projects`, and a cream-toned detail page for every project with problem, solution, results, and gallery sections.
- **Classic Mode:** server-rendered fallback with the same content and contact form. Default for `prefers-reduced-motion`, weak devices, and no-JS visitors.

## Tech stack

- Next.js 16 App Router + React 19.3 + TypeScript (strict)
- Tailwind CSS 4.2
- GSAP for character poses, scene timeline accents, and scroll-scrubbed motion
- React `<ViewTransition>` for the project-thumbnail-to-hero morph, with a 300 ms fade fallback
- Zod for project/profile validation
- Playwright + Sharp for thumbnail capture and QA screenshots
- Resend or Formspree through a Next.js Route Handler for contact messages

## Getting started

Requirements: Node.js 20.9+ and npm.

```bash
npm install
npm run dev
```

Open <http://localhost:3000>. Use `?mode=classic` to force Classic Mode and `?mode=game` to force the interactive world. The choice is remembered in `localStorage`; reduced-motion and weak-device checks default to Classic.

## The journey

Scroll position is the camera. [`src/lib/levels.ts`](src/lib/levels.ts) defines keyframed `(x, y)` camera paths in viewport units; the world samples them every animation frame and writes CSS variables, so each scene pans along its own path while its five SVG layers trail at different ratios (sky 0.1 · far 0.3 · mid 0.6 · main 1 · foreground 1.4). The path descends into Skills, climbs through Work, Projects, and Honors, then descends again for Contact. Total horizontal travel stays under three viewport widths.

Each level owns one layered scene in `public/scenes/{id}.svg`, inlined from `src/scenes/{id}.ts` for animation and grouped as `sky | far | mid | near | fg`. Only the active scene and one neighbor are mounted; scenes lazy-load and are SVGO-optimized by `npm run scenes`.

| Level | Scene | Camera & interactions | Mascot |
| --- | --- | --- | --- |
| Hello | Jam Gadang plaza at morning | panned plaza, birds/clouds, name board, dive/jump controls | walks, waves, jumps |
| Skills | Five ocean depth zones | reef → cave → mid-sea school → AI deep → wreck; fish sized by skill level, legend stays visible | swims, dives |
| Work | Career mountain | altitude is chronology: lab, automata, KM ITERA, Karla, network lab, Cum Laude summit; education base camp | climbs with a stick |
| Projects | Seven-floor dollhouse tower | lift to Showcase, Web, Mobile, AI & Vision, Data Science, Game & Tools, Archive; all 28 projects are rooms | rides the lift |
| Honors | Night sky | six achievement constellations connect when approached, shooting stars, count-up numbers | flies by balloon |
| Contact | Lit Jam Gadang at night | parachute descent to the plaza, mailbox form, envelope flight, CV/social links | parachutes, celebrates |

Every duration and easing lives in [`src/motion/tokens.ts`](src/motion/tokens.ts). Scroll-scrubbed values (camera, layer parallax, character steps) are separate from triggered sequences (panel entrances, fish proximity, constellation links, count-ups), and triggered sequences settle into offset idle loops. Dwell zones slow the journey to roughly 35% near content stops; `?debug=1` opens a live overlay of the camera, progress, and scene roles.

## Project detail pages

Project pages keep the world's cream `#FBF0DD`, ink, yellow, and coral palette in Inter with rounded display headings. The page opens with a device-framed hero, then renders **Problem → Solution → Technology → Results** and up to four gallery images; empty sections are hidden. Live Demo is a real button when the project is online, and a disabled control with an **Offline** badge otherwise. Source and “Kembali ke perjalanan” sit alongside it.

The thumbnail morphs into the hero through React `<ViewTransition>`; browsers without the View Transitions API get the 300 ms page fade instead. “Kembali ke perjalanan” returns to `/?mode=game&return=1`; the world restores the exact camera progress from `sessionStorage` (`ij-return-progress`), including browser Back, and clears the return parameter. Previous/Next links walk the project set without leaving the cream layout. The project archive and Classic Mode intentionally stay dark.

## Scripts

| Script | What it does |
| --- | --- |
| `npm run dev` | Start the development server. |
| `npm run build` | Validate project data, then build the production site. `prebuild` runs `check:projects`. |
| `npm start` | Serve the production build. |
| `npm run lint` | Run ESLint. |
| `npm run check:projects` | Render the project grid on the server and assert that every data entry produces a card. Fails if data and rendered output disagree, ids are duplicated, or a thumbnail is missing. |
| `npm run thumbs` | Capture live screenshots for online projects into `public/thumbs/{id}.webp`; generate branded placeholders for projects without a public demo or when capture fails. Existing files are kept unless `--force` is passed. |
| `npm run thumbs -- --only karla-aac --placeholders-only` | Regenerate selected thumbnails without opening a browser. |
| `npm run qa` | With the production server running, capture Playwright screenshots of desktop/mobile Classic Mode, all six levels, the project archive, and a project detail page. Screenshots go to the OS temp folder. |
| `npm run smoke` | With the server running, verify no-JS Classic Mode, reduced-motion default, keyboard navigation and poses, camera movement, project search, offline badges, detail sections, mobile HUD, and the journey return flow. |
| `npm run assets` | Regenerate the original character sprites, Classic Mode world layers, icon, and OG image from `scripts/make-assets.mjs`. |
| `npm run scenes` | Regenerate the six layered Interactive Mode scenes and twelve featured-project gallery artworks from `scripts/make-scenes.mjs`, then optimize the SVGs with SVGO. |

Two maintenance probes are kept alongside the smoke suite. `node scripts/layout-probe.mjs` checks panel fit, horizontal overflow, and character/text overlap at seven desktop and mobile viewports and writes `docs/audit/layout-probe.json`. `node scripts/camera-probe.mjs` samples camera variables, layer transforms, artwork coverage, and horizontal travel across the journey.

The thumbnail script uses the Playwright Chromium browser. Install it once with:

```bash
npx playwright install chromium
```

## Project data — how to add a project

All projects live in [`src/data/projects.ts`](src/data/projects.ts) and are validated by the Zod schema in [`src/data/schema.ts`](src/data/schema.ts). The raw array is parsed at module load, so a typo fails the build immediately.

1. Add a new object to `rawProjects` (copy an existing entry).
2. Use a unique, lowercase kebab-case `id`, for example `"my-new-project"`.
3. Put the preview at `public/thumbs/my-new-project.webp`. Run `npm run thumbs -- --only my-new-project --force` to capture the live site, or `--placeholders-only` to generate a placeholder. The schema only accepts `/thumbs/<kebab-id>.webp`.
4. Choose the correct `status`:
   - `"online"` — has a working public demo in `liveUrl`.
   - `"offline"` — the demo is dead or intentionally removed. The UI shows an **Offline** badge and only the thumbnail; no iframe is created.
   - `"no-demo"` — repository or case-study only; no public demo exists.
5. `embeddable` is kept for legacy data compatibility but is no longer used by the interface; project pages always link out or show the Offline badge instead of embedding a live site.
6. Set `featured: true` only for the six featured projects. `check:projects` reports the count so the featured set stays intentional.
7. Use `archive: true` for small coursework/learning builds that should appear in the full inventory without being promoted.
8. Run `npm run build`. The prebuild checker verifies data/render parity and thumbnails before Next.js compiles.

Optional fields:

- `problem`, `solution`, and `results` fill the ordered story sections on the detail page. `challenge`/`impact` remain supported as fallbacks for older entries.
- `gallery` accepts up to four images under `/case-art/` or `/thumbs/`; featured projects use the original illustrated case art in `/case-art/{id}-1.svg` and `{id}-2.svg`.
- `links` accepts extra `{ label, url }` entries (thesis, notebook, demo, etc.).
- `thumbnail` is always required and must follow the webp path convention above.
- `year` must be between 2022 and 2035; `category` must be one of the values in `PROJECT_CATEGORIES`.

Profile content, skills, experience, education, achievements, and social links live in [`src/data/profile.ts`](src/data/profile.ts).

### Featured projects

The six featured builds in the Projects chapter are driven by `featured: true`:

Karla AAC, SIBI Recognition, KosMatch, CareCircle, CuteSnaps, and KM ITERA.

The other 22 entries, including the `coursework-archive` aggregate, remain reachable from the **All projects** card and `/projects`.

## Contact form

Copy `.env.example` to `.env.local` and configure **one** provider:

```bash
# Resend
RESEND_API_KEY=re_...
CONTACT_TO_EMAIL=immanuelsgt@gmail.com
CONTACT_FROM_EMAIL=Lucky Portfolio <onboarding@resend.dev>

# …or Formspree
FORMSPREE_FORM_ID=xxxxxxxx
```

`NEXT_PUBLIC_SITE_URL` controls canonical URLs, Open Graph URLs, the sitemap, and robots output. Set it to the production domain before deploying.

The route handler validates with Zod, silently accepts honeypot submissions, applies an in-memory rate limit (5 requests per 10 minutes per IP), and returns a clear `503` when no provider is configured. Without a provider, visitors are told to email directly.

## Accessibility and performance

- Classic Mode is the server-rendered HTML source. The game is a client-only enhancement and only loads after the visitor presses **Enter the studio**.
- The pre-paint script selects Classic Mode for `prefers-reduced-motion: reduce` and low-memory / low-core devices. A visible toggle switches modes at any time.
- Keyboard: arrow keys move one chapter; number keys jump to a chapter; the HUD rail and mobile bar jump between levels; all links, forms, project rooms, fish, and scene props are reachable by Tab. Scene props expose labelled buttons and the reactions are announced through a polite live region.
- Project pages never embed third-party sites; live demos open in a new tab and dead demos show an **Offline** label.
- Images are WebP; Interactive Mode scenes are original layered SVGs inlined for animation and optimized with SVGO. `og-image.png` stays PNG for broad social-card support.
- Lighthouse mobile targets (production build, local `next start`): Performance ≥ 85, Accessibility ≥ 95, SEO ≥ 95. Re-run Lighthouse after changing scene artwork or fonts; the 3D-free flat SVG style keeps paint costs low.
- Run `npm run qa` with the server running to capture every level and page at 1440×900 and 390×844, then `npm run smoke` for the functional checks. `scripts/layout-probe.mjs` and `scripts/camera-probe.mjs` cover layout fit and camera travel.

## Deploying to Vercel

The site uses a Route Handler for contact email, so it is a normal Next.js server build — **do not** add `output: "export"`.

1. Push the repository to GitHub.
2. Import it in Vercel (framework preset: Next.js; build command: `npm run build`; output: default `.next`).
3. Add `NEXT_PUBLIC_SITE_URL` and the contact provider variables in **Project → Settings → Environment Variables**.
4. Deploy. Use a preview deployment for review, then promote it to production.
5. After the domain is final, update `NEXT_PUBLIC_SITE_URL` and redeploy so canonical/OG URLs and `sitemap.xml` point to the right host.

With the Vercel CLI:

```bash
npx vercel          # preview deployment
npx vercel --prod   # production deployment
```

## Project structure

```
src/app/                 App Router pages, metadata, sitemap, robots, contact API, interactive CSS
src/components/game/     Boot screen, world engine, HUD, six chapters, Lucky mascot, scenes
src/components/classic/  Server-rendered Classic Mode
src/components/projects/ Filterable archive and shared project cards
src/components/sections/ Contact form and shared sections
src/data/                Validated profile and project content
src/lib/                 Site config, chapter/camera keyframes, world models
src/motion/              Motion tokens and proximity hook
src/scenes/              Generated inline scene modules (SVG strings)
scripts/                 Scene/asset generators, project checker, thumbnails, QA, probes
public/                  Thumbnails, scene SVGs, case art, certificates, CV, notebooks
docs/                    Audit evidence and archived content references
```

## Remaining content TODOs

- [ ] Add the Karla Bionic demo video link when the Google Drive upload is ready (add it to `links`).
- [ ] Re-capture live thumbnails with `npm run thumbs -- --force` after the live demos change; some older previews are kept intentionally.
- [ ] Set the final production domain in `NEXT_PUBLIC_SITE_URL` and redeploy.
- [ ] Configure Resend or Formspree in production; the form currently returns a direct-email fallback until then.
- [ ] Optional: replace generated placeholder thumbnails for repos with no public demo with real device screenshots.

## Credits

See [`CREDITS.md`](CREDITS.md) for fonts, libraries, asset provenance, and licensing notes. The design, illustrations, and copy are original; rleonardi.com was only an interaction reference, and no assets from it are used.
