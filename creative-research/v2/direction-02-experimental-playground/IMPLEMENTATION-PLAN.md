# V2 Implementation Plan — Direction 02, Experimental Digital Playground (high fidelity)

Read fully first:
1. `docs/planning/portfolio-v2-creative-concepts-en/README.md` (shared requirements, quality gate)
2. `docs/planning/portfolio-v2-creative-concepts-en/02-experimental-digital-playground.md` (esp. section 1 reveal + "Direction-specific visual interpretation", sections 5, 6A–G, 8)
3. `creative-research/00-shared-content-audit.md` (verified catalogue facts)
4. Reference for quality and scope: the finished Concept 1 at `creative-research/v2/direction-01-cinematic-editorial/` (read its `index.html`, `js/`, `visual-system.md`, `test-log.md`, look at `evidence/*.png`). Match its completeness and testing rigour, but Concept 2 MUST look and move completely differently (different layout, type, palette, reveal choreography, card system). Do not copy its arch portrait, split-name layout, leader-line markers or editorial serif.
5. Old rough Concept 2 (research only, low quality): `creative-research/direction-02-experimental-playground/` — reuse `references.md`/`interaction-spec.md` ideas if useful; do not build on its mockup.

Output folder (isolated): `creative-research/v2/direction-02-experimental-playground/`. Entry: `index.html`, opens from file://, no build step. Never edit V1 `index.html`, `Editable Portfolio Website_files/`, `docs/`, Concept 1, or old folders. No git commit, no npm install, no Astro.

## Scope: prototype, only the best 3 projects

Fully built detail pages for exactly these 3 (chosen as the strongest, most visual work that suits a playful direction):

| Project | Why | Assets (all verified on disk) |
|---|---|---|
| AFK FOREVER | motion-led; 49 storyboard/book frames suit a scrub/flip interaction | `Video/ARK.mp4` (20 MB), poster `Themenail/afk_forever.png`, `AFK/1–49.png` |
| Heoro | illustration/character-led; characters suit a character-led reveal | `Video/heoro.mp4` (41 MB), `Heoro/1–15.jpg` (use 1–15 unique) |
| Neopets Faeries Fragments | saturated, playful AI campaign visuals; tests colour against the UI | `Themenail/neopets.jpg`, `Neopets/4.jpg`, `Neopets/5.jpg`, `Neopets/3.mp4` (21 MB; do NOT use 1.mp4 42 MB or 2.mp4 87 MB) |

Catalogue text for these (verbatim): AFK FOREVER — "AFK FOREVER - FINAL AR BOOK" (type design); Heoro — "Video animation storytelling through art." (type design); Neopets Faeries Fragments — "AI-crafted visuals reimagining Neopets: Faerie Fragments’ magical world." (type AI).
The other 11 projects appear ONLY as real thumbnails in the archive/index, labelled "Sample only, no detail in prototype", not linked. No generic detail pages.

## Identity content (same facts as Concept 1, use ONLY this)

- Name Ninh Phan Quang Hieu; portrait `Editable Portfolio Website_files/icon/avatar.jpg` (960x951).
- Tagline from V1: "It is truly an honor to collaborate with you".
- Identity points (same 4 as Concept 1 for fair comparison): Design, Video Editing, AI, Photography. Facts: V1 disciplines Design / Video Editing / AI; V1 tool icons in `icon/` (After Effects, Photoshop, Lightroom, Premiere Pro, DaVinci Resolve, Runway; CapCut, Kling, Veo3 also on disk); each point links to one of the 3 built projects or the archive. Read Concept 1's `js/data.js` for the exact callout copy and reuse the facts (wording may differ).
- Contact: quanghieu7535@gmail.com, 0931804640, CV `Editable Portfolio Website_files/Ninh Phan Quang Hieu_CV.pdf`. Anything else = "placeholder – owner to confirm".

## Opening video intro — same behaviour as V1 (owner request)

V1 implementation to reproduce (see `Editable Portfolio Website_files/js/background-video.js`, `background-video.css`, V1 `index.html` lines 31–45): full-screen fixed video `Editable Portfolio Website_files/Video/map_effect.mp4` (29 MB, looped, `object-fit: contain`) with a centred glass play button and "Scroll down to see more" text; on scroll over the first viewport the video fades out (opacity AND volume go 1→0 with scroll progress) while a black overlay fades in; when fully scrolled past, the video pauses; scrolling back up resumes it; ~3 s before the end a scroll hint appears and clicking it smooth-scrolls one screen down.

Keep that experience, with these decided changes (needed by the brief's rules: no autoplay with sound, no scroll hijacking):
- Sound only after the user's click on the play button (a user gesture). Before the click the video may autoplay **muted** with `playsinline`; if autoplay is blocked, show the poster frame and the play button. Volume still fades with scroll once unmuted.
- **UPDATED by the owner decision in `../INTRO-VIDEO-SPEC.md` (2026-12-13), which overrides the earlier "no auto-scroll" line.** V1's "auto-scroll 5 s after the hint" is still NOT used. Instead, once per page load, when the first playthrough ends (`ended`, or the loop wraps to 0 on the first pass), the page smooth-scrolls one screen down to the Identity Reveal, but only if the visitor is still in the intro (`scrollY < 0.5 x viewport height`) and has not scrolled or interacted (scroll, wheel, touch, key, pointer press) for about 2 s. After that the V1 fade/pause behaviour continues. The hint stays and is clickable (smooth-scrolls one screen down).
- Add a visible "Skip intro" button and a mute/unmute toggle; keyboard reachable.
- `prefers-reduced-motion` / on-page reduce-motion toggle: no autoplay, show a still frame + play button; no scroll-linked fade (simple cut at 50 %); **no auto-scroll**.
- The intro must be restyled to belong to Concept 2's visual language (play button, hint, typography), but the behaviour matches V1 and the shared spec. Use `preload="metadata"`.
- Mobile: same behaviour. Decision: keep `object-fit: contain` as in V1 and the spec. The source clip is 16:9 and carries its own on-screen text near the left edge, so `cover` would crop that text on a 390 px portrait screen. Consequence: on a portrait phone the film is a letterboxed band; the fixed layer behind it is solid ink (#1A1238) with the controls on top, and on narrow screens the play button sits below the film band so it does not cover the film's own text, so it still reads as intentional (see `evidence/intro-7-mobile-390.png`).
After the intro fades, the page lands in the quiet stage that starts the Identity Reveal.

## Art direction (decided frame; the agent refines and justifies)

- Concept: **"Studio playground / interactive pinboard"** — the portrait is a spatial focal object; identity markers *orbit* the portrait and snap to a position when opened; work cards are physical-feeling tiles on a playful canvas that respond to pointer/scroll (tilt, parallax, magnetic hover), with a always-visible conventional List view toggle.
- Must differ clearly from Concept 1 (dark editorial serif, arch portrait). Suggested: a bright, high-energy palette derived from the work itself (Neopets saturated violets/pinks, Heoro illustration colours, AFK sky blue + paper) on a solid surface — NOT cream/beige, NOT black+neon, no radial-gradient halo glows (design hook rejects these). Bold grotesque or rounded display type with personality + a readable text face; NOT Inter, Roboto, Fraunces, Geist, Plus Jakarta Sans, Space Grotesk. Vietnamese glyph coverage required (TỪ, Kiến, Trẻ, Hiếu); self-host woff2 in `fonts/` like Concept 1 did.
- Document palette HEX + computed contrast, type scale, grid and allowed departures, motion tokens in `visual-system.md`.

## Identity Reveal (5 stages, scroll-aware, no hijack) — Concept 2 choreography

1. Quiet stage right after the intro fade (solid surface, a few floating shapes/tiles at rest).
2. Portrait appears first as a spatial object (e.g. a die-cut sticker/tile that drops/flips into place; subtle pointer-follow tilt on desktop, gyroscope NOT required).
3. Name appears second (kinetic type: letters snap in like tiles).
4. 4 markers orbit the portrait and settle; click/tap/focus opens a clear panel (one at a time, Esc/tap-away closes, never hover-only). Mobile: markers become a tappable chip rail + bottom sheet, ≥44px targets, no overlaps. At least one panel auto-opens at stage 4.
5. Composition settles; tiles fly into the Selected Works pinboard below. "Skip" link always visible.
Reduced motion: final settled state, static, everything visible. Plus a storyboard route `#/reveal-states` showing the 5 states for desktop and mobile with an open panel (make the desktop frames legible — Concept 1's were cramped).

## Screens / routes (hash router)

- `#/` Home: intro video → reveal → Selected Works pinboard (the 3 built projects, big, playful) → archive preview → capabilities → about → contact → footer.
- `#/work` Archive: all 14 thumbnails; pinboard view ↔ list view toggle (list is the accessible default-equivalent); filter chips justified from catalogue; empty state; hover/focus/touch states; only the 3 built are links.
- `#/work/afk-forever` motion-led detail: custom accessible video player (play/pause, scrub, mute default, fullscreen), signature interaction = **frame scrubber / page-flip** through AFK/1–49 (drag, arrow keys, buttons), lightbox.
- `#/work/heoro` illustration-led detail: video + character gallery with a signature character-led interaction (e.g. cards fan out / select a frame), keyboard lightbox.
- `#/work/neopets-faeries-fragments` image-led detail: large uncropped stills + `Neopets/3.mp4` behind click-to-play; colour-sampled accent per image is optional.
- Prev/next cycles the 3 built projects. Demo path: intro → reveal → panel → Selected Works → project → gallery → back to archive.

## Responsive, accessibility, performance

1440 / 768 / 390 each intentionally composed, no horizontal overflow, real mobile menu. Skip link, landmarks, focus-visible, accessible names, `aria-pressed` filters, `aria-live` counts, focus management on route change, lightbox focus trap/return. All interactions have keyboard + touch paths; nothing requires hover, drag-only or custom cursor. Videos besides the intro: `preload="none"` + poster; never autoplay with sound. Images `loading="lazy"`, `decoding="async"`, width/height set. No console errors.

## Tasks

| # | Task | Output |
|---|---|---|
| 1 | Read briefs + Concept 1; view the avatar and 8–10 real frames from the 3 projects with the Read tool; write direction statement + how it differs from Concept 1 | `visual-system.md` (top) |
| 2 | Visual system (palette, contrast computed by script, type, grid, motion tokens and what each motion communicates) | `visual-system.md` |
| 3 | Build: `index.html`, `css/`, `js/` (`data.js`, `intro.js`, `reveal.js`, `app.js`), `fonts/` | app |
| 4 | Test in a real browser (Edge/Chrome over DevTools Protocol as Concept 1 did, or chrome-devtools MCP): intro play/sound/scroll-fade/pause/resume/hint/skip, reveal stages, panels, filters, list toggle, each detail's signature interaction, players, lightbox, reduced motion; zero console errors; no overflow at 1440/768/390; asset path script; `node --check`. Save screenshots to `evidence/` (intro states, 5 reveal stages desktop+mobile, open panel, home/archive/3 details at 3 widths, lightbox, reduced-motion, mobile menu) | `evidence/`, `test-log.md` |
| 5 | Interaction notes + evaluation (8 brief criteria, 1–5, evidence, honest limitations, comparison note vs Concept 1) | `interaction-notes.md`, `evaluation.md` |

## Done when

Intro behaves like V1 with the stated changes; all 5 reveal stages work on desktop and mobile and in the storyboard; the 3 detail pages are complete with their signature interactions; demo path works; zero console errors; no broken paths; evidence screenshots exist; the result is visibly a different design language from Concept 1; nothing outside this folder changed. If anything is incomplete, say so plainly.
