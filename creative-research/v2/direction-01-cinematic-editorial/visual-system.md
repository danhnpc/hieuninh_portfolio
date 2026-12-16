# Visual system: Direction 01 "Cinematic Editorial" (V2 prototype)

Mockup status: only AFK FOREVER, Heoro and AI Generated Art #1 are fully built. The other 11 catalogue entries appear in the archive and home index as real-thumbnail samples labelled "Sample only, no detail in prototype".

## Direction statement

A portfolio that opens like a title sequence and then reads like a printed monograph. The first screen is a dark, lit stage: a single arched portrait plate, a four-line name set in a high-contrast serif, and thin leader lines that tie four identity markers back to the photograph. When the reveal settles, the page changes register: cool pale "editorial" sections with large serif headlines, mono captions and real thumbnails at honest proportions. Motion is slow and purposeful (light, then plate, then name, then markers); nothing bounces. The colour comes from the avatar photograph itself (night denim, jacket blue, autumn amber, foliage teal), not from a stock palette.

What this is not: a card template. The identity reveal is a scroll-scrubbed stage with its own geometry (a container-query layer shared by plate, name and markers), and detail pages are composed per project type (video-led, image-led, illustration-led).

## Palette (HEX, sampled from the avatar photo)

| Token | HEX | Role |
|---|---|---|
| `--ink` | #0A1822 | Stage base, dark sections (night denim) |
| `--ink-2` | #0F2A35 | Secondary dark surface (foliage shadow) |
| `--teal` | #143A3F | Tee green, deepened; dark panels |
| `--denim` | #2C4A66 | Jacket mid-tone; borders and hovers on dark |
| `--amber` | #F2A93B | Accent on dark; primary button fill (autumn leaf light) |
| `--orange` | #E5782B | Hot accent, non-text only (trousers) |
| `--amber-deep` | #8F3E06 | Accent for text on light surfaces |
| `--mist` | #E4EBEE | Cool light surface (silver-blond hair; not cream) |
| `--paper` | #F7F9FA | Lightest surface |
| `--txt-d` | #EAF0F2 | Body text on dark |
| `--mut-d` | #9FB6BF | Secondary text on dark |
| `--txt-l` | #0A1822 | Body text on light |
| `--mut-l` | #46606E | Secondary text on light |

No cream or beige is used as a page background. (The Heoro artwork itself is cream paper; it is content, shown inside a mist page.)

### Computed contrast (WCAG 2.x relative luminance, script-computed)

| Pair | Ratio | Use | Passes |
|---|---|---|---|
| txt-d on ink #EAF0F2 / #0A1822 | 15.64 | body on stage | AAA |
| mut-d on ink #9FB6BF / #0A1822 | 8.50 | captions on stage | AAA |
| amber on ink #F2A93B / #0A1822 | 9.01 | labels, links on dark | AAA |
| amber on ink-2 | 7.49 | labels on secondary dark | AAA |
| mut-d on ink-2 | 7.07 | captions on secondary dark | AAA |
| ink on amber (button text) | 9.01 | CTA | AAA |
| txt-d on teal #143A3F | 10.69 | panel text | AAA |
| txt-d on denim #2C4A66 | 8.01 | panel text | AAA |
| ink on mist #0A1822 / #E4EBEE | 14.93 | body on light | AAA |
| ink on paper | 17.04 | body on lightest | AAA |
| mut-l on mist #46606E / #E4EBEE | 5.51 | secondary on light | AA |
| mut-l on paper | 6.30 | secondary on lightest | AA |
| amber-deep on mist #8F3E06 / #E4EBEE | 6.09 | accent text on light | AA |
| amber-deep on paper | 6.95 | accent text on lightest | AA |
| orange on ink (non-text) | 6.05 | markers, rules | passes 3:1 |
| denim on mist (non-text) | 7.64 | borders | passes 3:1 |

Rejected during build: `#B8570F` as accent text on mist measured 3.95:1 (fails AA for small text), replaced by `#8F3E06`. Amber is never used for text on light surfaces.

Focus ring: 2-3 px amber on dark (9.01:1 against ink), amber-deep on light (6.09:1 against mist).

## Typography

All fonts are self-hosted woff2 (Google Fonts, SIL Open Font License 1.1), subset files for `vietnamese`, `latin` and `latin-ext`, loaded with `font-display: swap`. Vietnamese diacritics were checked in the rendered page ("TỪ TỪ FINAL ANIMATION", "Kiến Trẻ" and "Nguyễn Hoàng Phúc" in the Heoro credit frame).

| Role | Family | Weights | Notes |
|---|---|---|---|
| Display | Newsreader (roman + italic) | 300, 400 | Name, headlines; italic carries the accent word in amber / amber-deep |
| Text | Be Vietnam Pro | 400, 500 | Body, UI copy |
| Caption / UI labels | IBM Plex Mono | 400, 500 | Eyebrows, counters, chips, tags (uppercase, +0.12 to +0.14em tracking) |

Not used (per brief): Inter, Roboto, Fraunces, Geist, Plus Jakarta Sans, Space Grotesk. Fallback stacks: Iowan Old Style / Palatino / Georgia, system-ui, Cascadia Mono / Consolas.

### Scale (fluid)

| Token | Value | Typical use |
|---|---|---|
| `--t-hero` | clamp(3.2rem, 10.5vw, 10rem) | Contact headline |
| `--t-1` | clamp(2.4rem, 6.2vw, 6rem) | Section headlines |
| `--t-2` | clamp(1.8rem, 3.6vw, 3.4rem) | Sub-headlines, prev/next titles |
| `--t-3` | clamp(1.3rem, 2vw, 1.75rem) | Card titles |
| `--t-body` | clamp(.95rem, 1.05vw, 1.0625rem) | Body |
| `--t-cap` | .72rem | Mono captions |

Reveal name size is container-relative (cqw/cqh) so the same markup scales inside the 1280x720 and 390x780 storyboard frames.

## Grid and layout

- Content wrapper: `min(1360px, 100%)`, side padding `clamp(1.1rem, 3.2vw, 3rem)`.
- Archive grid: 12 columns; feature pattern repeats every 5 cards: span 7, span 5, then three span 4; collapses to 2 columns at tablet and 1 at phone.
- Selected Works panels: alternating large/small editorial panels on a 12-column grid (3 panels in this mockup).
- Heoro sheet: 12 columns, repeating full frame, pair, triple (span 12, 6+6, 4+4+4), single column on phones.
- Reveal stage: `container-type: size`; layout flips between desktop (`d`) and mobile (`m`) at stage width 760px. Desktop uses leader-line callouts anchored to dots on the portrait; mobile uses 44px chips plus a bottom sheet.
- Breakpoints: 980, 860, 760 px (component-driven, plus the container query above). Tested at 1440, 768, 390.

## Media rules

- Every image keeps its real intrinsic `width`/`height` (from the V1 files) to prevent layout shift; `loading="lazy"` and `decoding="async"` except above the fold.
- Stills are shown uncropped where they are the subject (AFK frames, AI plates, Heoro sheet). Cropping (`object-fit: cover`) is used only for archive thumbnails and the portrait plate.
- Video: `preload="none"`, poster from the catalogue, muted by default, no autoplay, custom controls. The AFK file is about 19.6 MB; it is fetched only when play is pressed.
- AI plates total about 42 MB (2.5 to 5 MB PNGs). No derivative files were generated (write scope), so they load as-is, lazily.
- Placeholders: anything not in the catalogue (role, client, year, credits, captions, biography) is labelled "Placeholder: to be supplied by owner". Nothing is invented.
- Asset paths: `../../../Editable%20Portfolio%20Website_files/...`; 165 referenced paths checked on disk, 0 missing.

## Motion tokens

| Token | Value |
|---|---|
| `--ease` | cubic-bezier(.2, .7, .1, 1) (decelerating, default) |
| `--ease-io` | cubic-bezier(.65, 0, .25, 1) |
| `--d-fast` | .18s (hover, press) |
| `--d-med` | .45s (state changes, accordions) |
| `--d-slow` | .95s (reveal elements, image scale) |

Reveal stage thresholds (scroll progress through a 400vh section with a sticky 100svh stage): stage 2 (portrait) at 8%, stage 3 (name) at 26%, stage 4 (identity points) at 44%, stage 5 (settled) at 70%. Stages are cumulative CSS classes (`is-s1` to `is-s5`); transitions are time-based, so scrolling back and forth never scrubs a half-state. A light `--p` parallax variable drives plate and glow drift.

Reduced motion (`prefers-reduced-motion: reduce`, or the nav toggle which writes `d01-rm` to localStorage): the stage is forced to state 5, the 400vh scroll track and sticky behaviour are removed, all transitions and animations are disabled, reveal-in and page entrance animations are off, smooth scrolling is off.

## Components inventory

Floating pill nav and mobile menu dialog; identity reveal stage; Selected Works panels; hover-preview index; capabilities columns with tool icons; about; contact; archive grid with filter chips; custom video player; frame viewer with filmstrip; plate viewer with thumbnails; illustration sheet; full-screen lightbox; prev/next; storyboard of the five reveal states.
