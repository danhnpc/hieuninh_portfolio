# Plan 01 — Cinematic Editorial

Brief: `docs/01-cinematic-editorial.md`. Shared facts: `creative-research/00-shared-content-audit.md` (read both first).
Output folder: `creative-research/direction-01-cinematic-editorial/` (this folder).

## Approach decided up front

Chosen variation to build (unless research contradicts it, in which case say so in evaluation.md): **light/neutral editorial base with one dark "screening" surface used only on motion-led detail pages.** Hero = oversized statement type + one selected artwork frame (no autoplay video, no long intro). Featured Works = alternating large/small editorial panels. Video appears behind an explicit play button.

## Tasks (in order)

| # | Task | Output | Depends on |
|---|---|---|---|
| 1 | Read brief + shared audit. Write 10-line plan recap and open questions | top of this file (append "Recap") | — |
| 2 | Research 5–7 real references (editorial/cinematic portfolios: independent designers, motion artists, studios). Per ref: URL, creator, observed pattern, why it works, limitation, application. Mark each observation verified vs interpretation | `references.md` | 1 |
| 3 | Content fit: map the 6 representative projects + remaining 8 against the direction; list mismatches | `content-fit-analysis.md` | 1 |
| 4 | Brainstorm 2–3 variations (Hero, Featured Works, detail storytelling). Pick one with rationale | section "Variations" in `visual-system.md` | 2, 3 |
| 5 | Visual system: 2 palettes with HEX (dark editorial, light editorial), type (display + text, weights, scale, line-height, fallbacks, licence, Vietnamese support), grid/spacing, media crop rules, motion durations/easing/reduced-motion | `visual-system.md`, `moodboard/index.md` (source-labelled list, links only) | 4 |
| 6 | Build mockup (see below) | `mockup/index.html` (+ `mockup/styles.css`, `mockup/app.js`) | 5 |
| 7 | Interaction notes | `interaction-notes.md` | 6 |
| 8 | Self-test + evaluation: score 1–5 on the 8 criteria in the brief with evidence; list known limitations and the shared data issues | `evaluation.md` | 6 |

## Mockup spec (single page app with hash routing: `#/`, `#/work`, `#/work/afk-forever`, `#/work/ai-generated-art-1`)

- Home: nav, Hero, Featured Works (AFK FOREVER, Heoro, AI Generated Art #1, Neopets), archive preview, capabilities, about, contact, footer. Use only catalogue text; capabilities/about/contact wording marked "placeholder".
- Work listing: filter chips (taxonomy from audit), all 14 projects, hover **and** focus states, visible titles/types without hover.
- Detail, motion-led: AFK FOREVER — poster + click-to-play video, frame sequence (AFK/1–12), prev/next.
- Detail, image-led: AI Generated Art #1 (AI/1/1–11.png) — large uncropped images. Optionally Heoro as a second.
- Desktop (1440) and mobile (390) are the same file via responsive CSS; mobile must be re-composed, not scaled. Provide a `?preview=mobile` helper or just document how to resize.
- Interactions: nav, open project, play video, gallery lightbox with keyboard (Esc, arrows). `prefers-reduced-motion` disables reveals.
- Images `loading="lazy"`; videos `preload="none"` with poster.

## Done when

All files in the tree exist, mockup opens from disk with no console errors and no broken asset paths, every claim in references.md has a source marked verified/unverified, nothing outside this folder changed.

## Open questions to list (do not block on them)

Final fonts licence; whether owner wants dark or light; real roles/credits for detail pages.

## Recap (task 1, written before research)

1. Direction: light/neutral editorial base, one dark "screening" surface only on motion-led detail pages.
2. Hero: oversized statement type + one selected artwork frame; no autoplay, no intro.
3. Featured Works: alternating large/small editorial panels; video only behind an explicit play button.
4. Mockup: one hash-routed page (`#/`, `#/work`, `#/work/afk-forever`, `#/work/ai-generated-art-1`), no build step.
5. Assets: only the audit's representative set plus thumbnails for the other 8 projects.
6. Plausible fonts to check: a display serif and a text sans with Vietnamese support; V1 uses DM Serif Display + General Sans, loaded from CDNs (not on disk), so the mockup must work with fallbacks.
7. Facts found while reading (verified on disk): `Themenail/AI_2.png` exists but the audit lists it next to `AI/1/`; `project logo 1.png` is referenced by Kiến Trẻ but absent from the repo root; `Themenail/KienTre.JPG` on disk is `KienTre.jpg`; `Themenail/adidas.jpg`, `nike.jpg` and `Video/map_effect.mp4` are on disk but not in the catalogue (not used).
8. Open questions (non-blocking): font licences for production; dark vs light owner preference; real roles/credits for detail pages.

Dependencies: 2 and 3 are independent of each other (both need 1). 4 needs 2 and 3. 5 needs 4. 6 needs 5. 7 and 8 need 6.
