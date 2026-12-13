# Lucky Immanuel Sitanggang — Interactive Resume

An original illustrated interactive resume for **Lucky Immanuel Sitanggang**, a software engineer working on AI, full-stack, and accessible products. The site turns the portfolio into a six-chapter illustrated walkthrough while keeping a fully server-rendered **Classic Mode** for search engines, reduced-motion visitors, low-end devices, and anyone who prefers a conventional page.

- **Interactive mode:** loading screen, pinned illustrated journey, six staged scenes, four parallax layers, day → dusk → night sky, keyboard navigation, and an original illustrated developer character who walks, climbs, jumps, falls, and flies.
- **Chapters:** Intro (garden path), Skills (treehouse), Experience + Education (studio floors), Projects (gallery alley), Achievements (night hill and balloon flight), Contact (lookout cabin).
- **All 28 projects:** six featured previews plus a complete, filterable project archive at `/projects` and a static detail page for every project.
- **Classic Mode:** server-rendered fallback with the same content and contact form. Default for `prefers-reduced-motion`, weak devices, and no-JS visitors.

## Tech stack

- Next.js 16 App Router + React 19 + TypeScript (strict)
- Tailwind CSS 4.2
- GSAP + ScrollTrigger for the pinned illustrated journey and parallax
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

The camera stays pinned while the illustrated world moves past. Chapter paths in [`src/lib/levels.ts`](src/lib/levels.ts) give the character a screen-space position, altitude, and pose for each scroll point:

| Chapter | Scene | The character… |
| --- | --- | --- |
| Intro | Garden path | walks in, hops, lands |
| Skills | Treehouse | climbs the ladder, walks the canopy, drops down |
| Experience | Studio floors | climbs three floors and steps out onto the roof |
| Projects | Gallery alley | walks the frames, jumps a gap, lands |
| Achievements | Night hill | jumps onto the ridge, takes off in a balloon, flies, falls |
| Contact | Lookout | lands, walks to the cabin, stops to say hello |

Information is staged around each scene instead of sitting in one uniform row: hanging skill noticeboards, studio floor panels, wired gallery frames, award tags strung over the hill, and a lookout letter desk. The altimeter tracks the character's height, and the sky moves from day to dusk to night across the journey.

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
| `npm run qa` | Start the production server separately (`npm start`), then run Playwright screenshots of desktop/mobile Classic Mode, every game level, the project inventory, and a project detail page. Screenshots go to the OS temp folder. |
| `npm run smoke` | With the server running, verify no-JS Classic Mode, reduced-motion default, arrow-key chapter navigation (including the Skills climb pose), project search, and offline badges/iframes. |
| `npm run assets` | Regenerate the original character sprites, world layers, icon, and OG image from `scripts/make-assets.mjs`. |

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
5. Set `embeddable: true` **only** when the live site allows iframes. Sites that send `X-Frame-Options: DENY` or a restrictive `frame-ancestors` policy must stay `false`; the UI then links out instead of embedding.
6. Set `featured: true` only for the six featured projects. `check:projects` reports the count so the featured set stays intentional.
7. Use `archive: true` for small coursework/learning builds that should appear in the full inventory without being promoted.
8. Run `npm run build`. The prebuild checker verifies data/render parity and thumbnails before Next.js compiles.

Optional fields:

- `challenge` and `impact` appear on the project detail page.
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
- Keyboard: arrow keys move one chapter; the HUD tabs and progress bar jump between chapters; all links, forms, and project previews are reachable by Tab. The sitemap and project details are static for SEO.
- Third-party embeds are never loaded until the visitor activates a project preview. Dead demos never create an iframe.
- Images are WebP, with original SVG illustrations for the character, scene props, and world layers. `og-image.png` is intentionally PNG for broad social-card support.
- Lighthouse mobile targets (production build, local `next start`): Performance ≥ 85, Accessibility ≥ 95, SEO ≥ 95. Current local runs score 92 / 100 / 100 / 100 in game mode, 90 / 100 / 100 / 100 in Classic Mode, and 89 / 100 / 96 / 100 on the project archive; project detail pages keep Accessibility and SEO at 100.
- Run `npm run qa` with the server running to capture every level and page at 1440×900 and 390×844, then `npm run smoke` for the functional checks (no-JS fallback, reduced motion, arrow keys, search, offline badges).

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
src/app/                 App Router pages, metadata, sitemap, robots, contact API
src/components/game/     Boot screen, world, HUD, six chapters, feature previews
src/components/classic/  Server-rendered Classic Mode
src/components/projects/ Filterable archive and shared project cards
src/components/sections/ Contact form and shared sections
src/data/                Validated profile and project content
src/lib/                 Site config and chapter metadata
scripts/                 Asset generator, project checker, thumbnails, QA
public/                  Thumbnails, certificates, CV, notebooks, illustrations
docs/                    Archived Vite source and content references
```

## Remaining content TODOs

- [ ] Add the Karla Bionic demo video link when the Google Drive upload is ready (add it to `links`).
- [ ] Re-capture live thumbnails with `npm run thumbs -- --force` after the live demos change; some older previews are kept intentionally.
- [ ] Set the final production domain in `NEXT_PUBLIC_SITE_URL` and redeploy.
- [ ] Configure Resend or Formspree in production; the form currently returns a direct-email fallback until then.
- [ ] Optional: replace generated placeholder thumbnails for repos with no public demo with real device screenshots.

## Credits

See [`CREDITS.md`](CREDITS.md) for fonts, libraries, asset provenance, and licensing notes. The design, illustrations, and copy are original; rleonardi.com was only an interaction reference, and no assets from it are used.
