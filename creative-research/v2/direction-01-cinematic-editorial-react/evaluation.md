# Evaluation, Direction 01 Cinematic Editorial (React)

Scores 1 (weak) to 5 (strong) against the eight brief criteria used for the previous Concept 1. Evidence is from the browser run in `test-log.md` and `evidence/`.

| # | Criterion | Score | Evidence |
|---|---|---|---|
| 1 | Visual distinctiveness | 4 | Black projection surfaces, condensed caps plus one italic serif word, mono slate labels, orange from the portrait, morph from reel to case. Clearly unlike Concept 2 (cobalt, letter tiles, orbit markers, pinboard). Not a 5: the archive page is a standard card grid |
| 2 | Fit with verified catalogue | 4 | All 14 projects from the V1 data (names, copy, media). Three built, 11 labelled sample. Role, client, year, credits, bio, location, experience are explicit placeholders. Not a 5: bio-level copy is placeholder |
| 3 | Balance of video and non-video work | 4 | The three built cases are one motion-led (AFK FOREVER), one illustration/video (Heoro) and one image-led (AI plates), each with its own detail type. Archive keeps the catalogue's video-heavy mix |
| 4 | Project-detail storytelling | 3 | Three distinct detail layouts, player, filmstrip, uncropped plates and lightbox. Narrative text is only the one-line catalogue copy, because role/client/credits are not supplied |
| 5 | Homepage clarity and navigation | 4 | Intro to scroll-driven reveal to selected works, with a skip link and visible stage progress. Reveal callouts link to real work. Header nav and a working mobile menu. Scroll-driven reveal needs a long scroll (300svh) |
| 6 | Responsive quality | 4 | Re-composed at 390 (stacked reveal, 2x2 chips, portrait intro, stacked cases). Overflow measured at 1440/768/390 on every route after fixes. Not a 5: not tested on a real phone |
| 7 | Motion quality and accessibility | 4 | Typed transitions, shared-element morphs, reduced-motion toggle and media query, native dialogs with focus return, keyboard-complete player and gallery. Not a 5: no screen-reader pass, free-running morph frames not reviewed |
| 8 | Performance feasibility | 4 | Route-level code splitting, 90 kB gzip main bundle, WebP derivatives for UI, originals only in the lightbox, `preload="none"` on case video, intro video the only autoplay. Intro video (`map_effect.mp4`) and case video remain large files |

Average 3.9.

## Skill rules applied
**vercel-react-view-transitions**: `ViewTransition` + `addTransitionType` + `startTransition` everywhere (src/router/Router.tsx, src/transitions/PageTransition.tsx). Shared element morph with `name` and `share` (ProjectCards.tsx, ProjectPage.tsx); text morph for titles. Type-keyed enter/exit maps with `default: 'none'` (PageTransition, Gallery Viewer). List identity VT before the `<li>` (ArchiveCard). Keyed state-change VT for the reveal callout and lightbox (`pop-in`/`pop-out`). Persistent header isolated (`site-header` group). Directional slides for hierarchy and ordered sequences only; lateral navigation has none. CSS recipes in `src/styles/transitions.css` including reduced motion. React 19.3.1, no manual `startViewTransition`.

**vercel-react-best-practices**: `React.lazy` routes with preload on hover/focus (src/router/routes.ts, Router.tsx); scroll and video progress handled in passive handlers/rAF writing to refs, no per-frame state (useIntroVideo.ts, LiveReveal.tsx, Player.tsx); `useDeferredValue` for archive search; `startTransition` for filters; `useSyncExternalStore` for the media query; stable keys; lazy images and WebP derivatives; effects cleaned up; narrow context values with `useMemo`.

**vercel-composition-patterns**: compound components with `{ state, actions, meta }` context (`Intro.*`, `Reveal.*`, `Player.*`, `Gallery.*`); providers own state; explicit variants (`LiveReveal`/`FrozenReveal`, `AfkDetail`/`HeoroDetail`/`AiDetail`, `NextLink`/`PrevLink`) instead of boolean modes; children over render props; React 19 `use()` and ref-as-prop, no `forwardRef`.

**web-design-guidelines**: audit in `web-design-audit.md`; applicable findings fixed.

## Comparison
**Previous Concept 1 (static mockup)**: same cinematic idea, but it had no browser run, a paper base, click-to-play only and a single detail template. This build is dark-first, tested in a browser, with the intro, scroll reveal and morph transitions it lacked, and typed detail pages. It scored 2.9 on static evidence; this scores 3.9 on a browser run, so the gain is partly the evidence, not only the design.
**Concept 2 (cobalt, letter tiles, orbit markers, pinboard)**: playful and spatial. This direction is restrained, sequential and typographic: no blue, no tiles, no orbit or pinboard metaphors, and the shared-element morph is the main interaction.

## Limitations
- Only Chromium tested; View Transitions elsewhere depend on browser support (graceful fallback is untested).
- Hash routing; archive filters are not in the URL.
- 11 projects are samples with no detail page; placeholders for role, client, year, credits, bio.
- Intro audio and fullscreen not confirmed in a real headed session this run; idle-time rule for auto-scroll untested.
- The AI plates are large originals; a licence or consent check of the imagery is the owner's call.
