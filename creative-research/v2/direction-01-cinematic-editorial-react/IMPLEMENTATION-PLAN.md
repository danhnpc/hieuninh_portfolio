# V2 Remake Plan — Concept 1, Cinematic Editorial, built with Vercel skills (React)

Owner request (2026-12-13): remake Concept 1 using Vercel's practice skills for design and implementation, include the V1-style video intro, keep the prototype to the best 3 projects.

## Skills to use (project skills in `.claude/skills/`, read each SKILL.md and the referenced rule files before coding)

| Skill | Used for | Where it applies |
|---|---|---|
| `vercel-react-view-transitions` | All motion between states: shared-element morph card → detail hero, `nav-forward`/`nav-back` typed slides for hierarchy, directional slides for prev/next project and gallery next/prev, list identity for filter changes, enter/exit for callouts/lightbox, reduced-motion CSS recipe. Follow `references/implementation.md` step by step (start with its audit). | router, archive, detail, gallery, reveal callouts |
| `vercel-react-best-practices` | Performance rules: no waterfalls, code-split detail routes (`React.lazy` + `Suspense`), lazy media, avoid unnecessary re-renders (scroll handlers in refs/rAF, not React state per frame), stable keys, memo only where measured, bundle hygiene. | whole app |
| `vercel-composition-patterns` | Component API design: compound components (e.g. `<Player>`, `<Gallery>`, `<IdentityPoint>`), no boolean-prop sprawl, context for shared state. | components |
| `web-design-guidelines` | Final UI audit of the built app (accessibility, focus, forms, motion, typography, content). Fix every applicable finding; record the audit in `web-design-audit.md`. | review step |

Do not use the deploy / CLI / optimize / react-native skills. Do not deploy anywhere.

## Stack (decided)

- Vite + React (stable `react`/`react-dom` **19.3 or newer**, needed for `ViewTransition` and `addTransitionType` per the skill) + TypeScript. No Next.js, no UI kit, no Tailwind requirement (plain CSS / CSS modules fine). GSAP not needed: View Transitions + CSS + scroll-driven logic.
- Router: a tiny hash router of your own (`#/`, `#/work`, `#/work/:slug`, `#/reveal-states`) where every navigation runs inside `startTransition` with `addTransitionType('nav-forward' | 'nav-back' | 'next' | 'prev')`. Browser back/forward must still work (they will carry no type, that's acceptable per the skill).
- `npm install` is allowed **inside the project folder only**. Use exact React ≥ 19.3 and check `npm ls react`.
- Assets: do NOT copy media. In `vite.config.ts` set `publicDir` to `../../../Editable Portfolio Website_files` (resolved absolute) and `build.copyPublicDir: false`; reference media as `/AFK/1.png`, `/Video/map_effect.mp4`, etc. Review runs on `npm run dev` (document the URL). `npm run build` must succeed (type-check + bundle) even though media is not copied.
- Fonts: self-host woff2 in `src/assets/fonts` (Vietnamese subset required). You may copy the font files already downloaded in `creative-research/v2/direction-01-cinematic-editorial/fonts/` if you keep those faces, or choose new ones.

Output folder (isolated): `creative-research/v2/direction-01-cinematic-editorial-react/`. Never edit V1, `Editable Portfolio Website_files/`, `docs/`, `.claude/`, the previous Concept 1 (`creative-research/v2/direction-01-cinematic-editorial/`), Concept 2, or `v2/direction-03-*`. No git commit, no deploy.

## Read first

1. `docs/planning/portfolio-v2-creative-concepts-en/README.md` and `01-cinematic-editorial.md` (sections 1, 6A–G, 8).
2. `creative-research/v2/INTRO-VIDEO-SPEC.md` (mandatory intro behaviour, incl. auto-scroll once after the video ends).
3. `creative-research/00-shared-content-audit.md`.
4. The previous Concept 1 build `creative-research/v2/direction-01-cinematic-editorial/` (`js/data.js` for the verified copy and identity callouts, `evaluation.md`, `test-log.md`, `evidence/`). Reuse its verified content and lessons; the design should be re-thought, not ported. Known weaknesses to fix: amber radial halo behind the portrait (design hook rejects radial-gradient halos), callouts crowding the nav/Skip at 1440, cramped storyboard frames, 42 MB of full-size AI stills loaded on the image page.
5. Concept 2 (`creative-research/v2/direction-02-experimental-playground/`) only to make sure Concept 1 stays clearly different (Concept 2 = cobalt blue, letter tiles, orbit markers, pinboard).

## Content (verified only)

- Identity: Ninh Phan Quang Hieu; portrait `/icon/avatar.jpg` (960x951); tagline "It is truly an honor to collaborate with you"; 4 identity points Design / Video Editing / AI / Photography with the same facts as previous Concept 1 (`js/data.js`); V1 tool icons in `/icon/`; contact quanghieu7535@gmail.com, 0931804640, CV `/Ninh Phan Quang Hieu_CV.pdf`. Anything else = "Placeholder – owner to confirm".
- Fully built projects (3):
  - **AFK FOREVER** (motion-led) — "AFK FOREVER - FINAL AR BOOK", type design; `/Video/ARK.mp4` (20 MB), poster `/Themenail/afk_forever.png`, frames `/AFK/1–49.png`.
  - **AI Generated Art #1** (image-led) — "Stunning, creative AI-generated artwork pushing visual boundaries.", type AI; `/AI/1/1–11.png` (2.5–5 MB each: show thumbnails via CSS-sized `<img loading="lazy" decoding="async">` with width/height, load full size only in the viewer/lightbox).
  - **Heoro** (illustration-led) — "Video animation storytelling through art.", type design; `/Video/heoro.mp4` (41 MB), `/Heoro/1–15.jpg`.
- The other 11 projects: archive thumbnails only (from `/Themenail/…` per audit), labelled "Sample only, no detail in prototype", not links.

## Design direction (Cinematic Editorial — re-thought)

- A film-programme / editorial feel: the site reads like a screening programme with sequenced "reels". Light-and-dark rhythm: dark screening surfaces for the intro, reveal and motion work; a neutral (not cream/beige) editorial surface for archive and stills so artwork keeps its true colour.
- Palette derived from the avatar photo and the work, solid surfaces, no radial halos, no glow shadows, no neon. Document HEX + computed contrast in `visual-system.md`.
- Type: an editorial display face with real character + readable text face + optional mono for captions; all used faces must render Vietnamese (TỪ TỪ, Kiến Trẻ, Hiếu). NOT Inter, Roboto, Fraunces, Geist, Plus Jakarta Sans, Space Grotesk. No functional text under 11px.
- Signature interaction: the **shared-element morph** (View Transitions) — a Selected Works / archive thumbnail morphs into the detail page hero and back; prev/next and gallery use directional slides.

## Experience

1. **Intro** — exactly per `INTRO-VIDEO-SPEC.md` (map_effect.mp4, muted autoplay, sound after click, scroll fade of opacity + volume, pause/resume, hint ~3 s before end, one auto-scroll after first playthrough if idle and still in intro, Skip intro, mute, reduced-motion still). Implement as a `useIntroVideo` hook using refs + rAF (no per-frame React state).
2. **Identity Reveal** (5 stages, scroll-aware, no hijack): quiet stage → portrait first → name second → 3–4 identity points with fine annotation lines + editorial captions (click/tap/focus opens, one at a time, Esc/tap-away closes, never hover-only; at least one auto-opens at stage 4; mobile = stacked/bottom-sheet with ≥44px targets, no overlaps, nothing collides with nav or Skip) → settles into Selected Works. Skip link always visible. Reduced motion: static final state. `#/reveal-states` storyboard showing 5 states desktop + mobile, legible at 1440.
3. **Home**: intro → reveal → Selected Works (the 3 projects as "reels") → archive preview → capabilities → about → contact → footer.
4. **Archive `#/work`**: 14 cards, filter chips justified from the catalogue (list identity transitions on filter), empty state + reset, `aria-pressed`, `aria-live` count, only 3 linked.
5. **Details**: AFK FOREVER (custom accessible player: play/pause, scrub, mute default, fullscreen, keyboard; frame viewer + filmstrip through 49 frames), AI Generated Art #1 (large uncropped viewer, thumbnails, keyboard lightbox with focus trap/return), Heoro (video + illustration sequence). Prev/next cycles the 3 with directional slides. Facts panel with placeholders for role/client/year/credits.
6. Demo path: intro → reveal → callout → Selected Works → morph into project → gallery → back to archive.

Responsive: 1440 / 768 / 390 each intentionally composed, no horizontal overflow, real mobile menu. Videos besides intro `preload="none"` + poster, never autoplay with sound. Zero console errors and zero React warnings.

## Tasks

| # | Task | Output |
|---|---|---|
| 1 | Read skills + briefs + previous builds; view avatar and 8–10 real frames from the 3 projects; write direction statement and how it improves on the previous Concept 1 | `visual-system.md` (top) |
| 2 | Visual system (palette, contrast by script, type scale, grid, motion tokens mapped to view-transition classes, what each motion communicates) | `visual-system.md` |
| 3 | Scaffold Vite + React ≥19.3 + TS in the folder; config publicDir/copyPublicDir; `npm run build` passes | project |
| 4 | Build components (composition patterns), router with transition types, intro hook, reveal, archive, details, player, gallery/lightbox, view-transition CSS + reduced-motion recipe | `src/` |
| 5 | Run `web-design-guidelines` audit on the UI code, fix findings | `web-design-audit.md` |
| 6 | Browser test on `npm run dev` (Edge/Chrome via DevTools Protocol or chrome-devtools MCP): every item in the intro spec's test list, reveal stages, callouts, filters (list transition), morph card→detail→back, prev/next, players, lightbox, reduced motion; console + React warnings; overflow at 1440/768/390; asset 404 check from the network log. Save screenshots to `evidence/` (intro states, 5 reveal stages desktop+mobile, open callout, home/archive/3 details at 3 widths, lightbox, reduced-motion, mobile menu, one mid-morph frame if capturable) | `evidence/`, `test-log.md` |
| 7 | `README.md` (how to run: `npm install`, `npm run dev`, URL), `interaction-notes.md`, `evaluation.md` (8 brief criteria, 1–5, evidence, honest limitations, comparison with previous Concept 1 and Concept 2) | docs |

## Done when

Builds cleanly; runs on `npm run dev` with zero console errors/warnings; intro matches the spec; reveal, morph transitions, archive, 3 details all work at 3 widths; web-design audit done and fixes applied; evidence screenshots exist; nothing outside the folder changed. If anything is incomplete or unverified, say so plainly.
