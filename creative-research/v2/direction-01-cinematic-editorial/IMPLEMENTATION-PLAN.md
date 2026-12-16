# V2 Implementation Plan — Direction 01, Cinematic Editorial (high fidelity)

Briefs (read fully first):
1. `docs/planning/portfolio-v2-creative-concepts-en/README.md` (shared requirements, quality gate)
2. `docs/planning/portfolio-v2-creative-concepts-en/01-cinematic-editorial.md` (the direction, esp. sections 1, 6A–G)
3. `creative-research/00-shared-content-audit.md` (verified catalogue facts; NOTE `aiList1` is wired with AI/1/1–11.png)
4. Prior attempt (rough material only, judged too static/low quality): `creative-research/direction-01-cinematic-editorial/` — reuse `references.md` research; do NOT build on its mockup.

Output folder (new, isolated): `creative-research/v2/direction-01-cinematic-editorial/`
Entry point: `index.html` (open from disk via file://, no build step). Never edit V1 `index.html`, `Editable Portfolio Website_files/`, `docs/`, or the old direction folders.

## Verified identity content (use ONLY this)

- Name: Ninh Phan Quang Hieu. Portrait: `Editable Portfolio Website_files/icon/avatar.jpg` (960x951 JPEG: young man, silver-blond hair, round glasses, denim jacket, teal-green tee, orange trousers, soft autumn garden bokeh in amber/green). The avatar is the real central object.
- V1 tagline: "It is truly an honor to collaborate with you".
- V1 disciplines: Design, Video Editing, AI (starting points, may be reworded but not extended with invented claims).
- V1 tool icons on disk (`icon/`): After Effects, Photoshop, Lightroom, Premiere Pro, DaVinci Resolve, Runway (shown in V1); CapCut, Kling, Veo3 icons also on disk.
- Contact shown in V1: email quanghieu7535@gmail.com, phone 0931804640; CV: `Editable Portfolio Website_files/Ninh Phan Quang Hieu_CV.pdf`.
- Identity points (3–4), each linked to real catalogue work, no invented facts:
  1. Design → catalogue `design` + `project` items (e.g. AFK FOREVER, SHEGAN, PMSG)
  2. Video Editing → Premiere Pro / After Effects / DaVinci icons; Cupid, TỪ TỪ, Heoro videos
  3. AI → Runway icon; AI Generated Art #1, Neopets Faeries Fragments
  4. (optional) Photography → Photo Project #1
  Callout copy must be factual and short; anything not in the sources above is labelled "placeholder – owner to confirm".
- Projects/media: per the shared audit (14 projects, representative set). Asset paths from `index.html` here: `../../../Editable%20Portfolio%20Website_files/...` (URL-encode spaces); verify every path exists.

## Art direction (decided — do not default to generic)

- NOT a cream/beige page, NOT black-with-neon, NOT Inter/Roboto/Fraunces/Geist/Plus Jakarta/Space Grotesk. Derive the palette from the avatar photograph (deep denim ink-blue, foliage teal-green, amber/orange accent) and justify it in `visual-system.md` with HEX values and computed contrast ratios.
- Surfaces: a deep, atmospheric "stage" for the identity reveal (ink blue-green, lit by a soft amber light from the portrait), moving to a lighter neutral editorial surface for Selected Works/archive so colourful artwork isn't dimmed. Motion-led project details may use a dark "screening" surface.
- Typography: expressive editorial display face for the name and project titles + a highly readable text face; both must cover Vietnamese (Ừ, ế, ẻ…). Load locally if possible or via Google Fonts with a stated fallback; verify glyph coverage. Document sizes (fluid clamp scale), weights, line-heights.
- Composition ideas to test, pick one and explain: portrait cropped in a tall arch/portrait plate with the oversized name layered behind and partly overlapping it; hairline annotation leader-lines to markers; editorial captions (mono small caps) for callouts; film-grain/light-leak very subtle, no colour grade over artwork.

## Identity Reveal (the signature, must WORK, scroll-aware, not hijacked)

Sticky stage, normal page scroll drives progress (CSS scroll-driven animation or IntersectionObserver / GSAP ScrollTrigger — `Editable Portfolio Website_files/gsap.min.js.download` and `ScrollTrigger.min.js.download` exist locally and may be used; rename/copy into your folder if used). Stages:
1. Quiet stage after the opening intro (a short, skippable intro placeholder scene or simply the top of the page: atmospheric light, no avatar yet).
2. Avatar appears first (masked portrait plate + light bloom).
3. Name appears second (display type, staggered line reveal; avatar stays).
4. 3–4 identity point markers appear with leader-lines; at least one callout auto-expanded; click/tap/focus opens, Esc or tap-away closes, only one open at a time; essential info never hover-only; mobile uses a bottom-sheet or stacked callout with ≥44px targets and no overlaps.
5. Composition settles and scrolls naturally into Selected Works. A visible "Skip" link jumps to Selected Works. Total choreography ≤ ~4 s of motion if the user scrolls steadily; nothing blocks scrolling.
Reduced motion (`prefers-reduced-motion` AND an on-page toggle): render the final settled state statically, all stages visible at once, no scroll-linked movement.
Also provide a **storyboard view** (`#/reveal-states` or a toggle) showing the 5 states side-by-side for desktop and mobile with the expanded callout, for reviewers who don't scroll.

## Screens / routes (hash router in one app; shared nav; page transitions that are short and meaningful)

- `#/` Home: nav, Identity Reveal, Selected Works (alternating large/small editorial panels, real thumbnails/posters), archive preview, capabilities (factual), about (only verified), contact (V1 contact + CV link), footer.
- `#/work` Archive: all 14 projects with real thumbnails, filter chips (Category: All / Design / AI / Photography / Other projects, taken from the catalogue types, Photography only for the entry whose description says so; Media: Any / Has video / Stills only), hover + focus + touch states, card hierarchy (feature vs standard), mixed media, empty state. **Scope change (mockup): only the three built projects link to detail pages; the other 11 show as thumbnail cards labelled "Sample only, no detail in prototype".**
- `#/work/afk-forever` Motion-led detail (complete): framed video player with poster, custom accessible controls (play/pause, scrub, mute defaulting muted, fullscreen), captions/credits slot labelled placeholder, frame sequence AFK/1–49 as filmstrip + large viewer, prev/next project.
- `#/work/ai-generated-art-1` Image-led detail (complete): large uncropped images AI/1/1–11.png (these are 2.5–5 MB: generate no new files, use `loading="lazy"`, `decoding="async"`, intrinsic width/height to avoid layout shift), gallery with thumbnails, keyboard lightbox (arrows, Esc, focus trap and return), prev/next project.
- `#/work/heoro` Illustration-led detail (complete, in scope): Heoro/1–15 as an editorial frame sheet with lightbox, then the film (Video/heoro.mp4, poster Heoro/1.jpg) with the same custom player, prev/next among the three built projects.
- **Scope change (user, mockup only):** no generic `#/work/<slug>` detail pages. Any other slug shows a short "thumbnail-only sample in the prototype" notice. Fully built projects: AFK FOREVER, Heoro, AI Generated Art #1. Prev/next cycles through these three.
- Full path to demo: reveal → callout → Selected Works → open project → gallery → back to archive.

## Responsive: tablet (768), desktop (1440), mobile (390) all intentionally composed; no horizontal overflow; mobile nav is a real menu.

## Technical quality bar

- Single data module (`data.js`) mirroring the catalogue (names/descriptions verbatim from `projects-data.js`) so routes render from data.
- Videos: `preload="none"` + poster, never autoplay with sound (muted inline hover preview is optional). No console errors. No broken images (check all paths).
- Accessibility: skip link, landmarks, visible focus, accessible names on markers/controls, `aria-pressed` on filters, `aria-live` on filter counts, focus management on route change.
- Do not use lorem ipsum, stock images, fake credits, invented tools/clients/years.

## Tasks

| # | Task | Output |
|---|---|---|
| 1 | Read briefs; look at the avatar and 6–8 real thumbnails/frames to art-direct from the actual work; write 10-line direction statement + decisions | `visual-system.md` (top) |
| 2 | Visual system: palette + HEX + contrast table (computed), type, grid, spacing, media crop rules, motion tokens (durations/easings, what each motion communicates) | `visual-system.md` |
| 3 | Build the app (index.html, css/, js/, data.js) incl. reveal, routes, filters, players, gallery/lightbox, reduced-motion | `index.html` etc. |
| 4 | Self-test in a browser if a browser tool is available (chrome-devtools MCP, else playwright); at 1440/768/390 capture full-page screenshots into `evidence/`; fix visible defects; run `node --check`; script-check asset paths | `evidence/*.png`, `test-log.md` |
| 5 | Interaction notes + evaluation (8 criteria, 1–5, evidence-based, honest limitations) | `interaction-notes.md`, `evaluation.md` |

## Done when

All five reveal stages work on desktop and mobile and in the storyboard view; the full demo path works; both detail types are complete; no console errors; no broken asset paths; screenshots exist in `evidence/` (or `test-log.md` states honestly why not); nothing outside this folder was changed. If any item is incomplete, say so plainly — do not claim completion.
