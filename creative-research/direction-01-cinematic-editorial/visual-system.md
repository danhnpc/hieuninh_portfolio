# Visual system – Direction 01 (Cinematic Editorial)

## 1. Variations considered (plan task 4)

Three variations were considered. Each was judged on the brief's criteria: distinctiveness, fit with the verified catalogue, motion-led detail, and accessibility.

| Variation | Idea | For | Against | Decision |
|---|---|---|---|---|
| A. Paper and Screening | Light paper base for listing and home. Motion-led detail pages switch to one dark "screening" surface where the film reads like a cinema. | Keeps the still-led work (AI Generated Art #1, Photo Project #1, Kiến Trẻ) readable on light. Dark surface gives motion a frame without a dark site overall. | Two surfaces need careful transitions and contrast checks on both. | **Chosen.** |
| B. Full dark theatre | Dark everywhere; ochre accents. | Strong cinematic mood. | Still-led work looks darker than it is. Heavier contrast management for every page. Compared below. | Kept as palette B for comparison. |
| C. Contact-sheet grid | Light only; the listing becomes a dense numbered contact sheet with no hero. | Simple to build; fast to scan. | Loses the editorial hero and the statement-type quality the brief asks for. Weakens the motion-led story. | Rejected. |

Reason for choosing A: it is the only option that gives a motion-led detail page its own dark frame while keeping the listing and still-led work light. It matches the research-plan recap.

## 2. Palette

### Palette A – Paper and Screening (chosen)

| Token | HEX | Use |
|---|---|---|
| `--paper` | `#F3F0E8` | Page background (home, listing, still-led detail) |
| `--ink` | `#1B1A17` | Primary text on paper |
| `--muted` | `#5E5B53` | Secondary text on paper; captions |
| `--rule` | `#B9B4A7` | Decorative hairlines only (not UI boundaries) |
| `--control` | `#7D786B` | Chip and input borders (UI boundary, 3:1 target) |
| `--accent` | `#9E3B25` | Links, focus accents, active filter (terracotta) |
| `--screen` | `#0F0F0E` | Dark screening surface (motion-led detail) |
| `--screen-ink` | `#EEEBE3` | Text on screen |
| `--screen-muted` | `#A8A397` | Secondary text on screen |
| `--screen-accent` | `#E0A77A` | Accent on screen |
| `--screen-control` | `#8F8B80` | Control borders on screen |

Computed contrast ratios (WCAG 2.x relative luminance, computed by a script in this session, not estimated):

| Pair | Ratio | Result |
|---|---|---|
| `--ink` on `--paper` | 15.28 | AAA (body text) |
| `--muted` on `--paper` | 5.95 | AA (body text) |
| `--accent` on `--paper` | 5.94 | AA (text and links) |
| `--paper` on `--ink` (chip text) | 15.28 | AAA |
| `--paper` on `--accent` (button text) | 5.94 | AA |
| `--screen-ink` on `--screen` | 16.10 | AAA |
| `--screen-muted` on `--screen` | 7.63 | AAA |
| `--screen-accent` on `--screen` | 9.11 | AAA |
| `#8F8B80` (captions) on `--screen` | 5.64 | AA |
| `--control` on `--paper` (chip and input border) | 3.87 | Passes 3:1 (non-text UI) |
| `--rule` on `--paper` | 1.82 | Fails as a UI boundary. Used only for decorative hairlines, never to convey state. |
| `--ink` on `--paper` (focus ring) | 15.28 | Focus ring uses `--ink` 2px outline with 2px offset on paper. |

### Palette B – Dark editorial (comparison only)

| Token | HEX | Ratio on `#121211` |
|---|---|---|
| Text | `#ECE9E1` | 15.45 (AAA) |
| Muted | `#9E9A8F` | 6.67 (AA) |
| Accent (ochre) | `#E3B45F` | 9.78 (AAA) |
| Button text (`#121211` on ochre) | | 9.78 (AAA) |
| Control border | `#7E7A6F` | 4.37 (passes 3:1) |

Comparison outcome: palette B passes contrast everywhere. It is rejected as the base because the still-led work (AI Generated Art #1, Photo Project #1, Kiến Trẻ) sits poorly on a dark ground, and the brief asks for a light/neutral base. Palette B remains a documented alternative if the owner prefers a full dark site.

## 3. Typography

| Role | Family | Fallback stack | Subset and licence |
|---|---|---|---|
| Display | DM Serif Display (400) | `"DM Serif Display", Georgia, "Times New Roman", serif` | Latin only in the served CSS (no `vietnamese` block). Licence: not verified in this session. |
| Text and UI | Be Vietnam Pro (400, 500, 600) | `"Be Vietnam Pro", system-ui, "Segoe UI", Arial, sans-serif` | `vietnamese` block present in the served CSS. Licence: not verified in this session. |
| Vietnamese titles | Be Vietnam Pro 600 | same as text | Used for TỪ TỪ FINAL ANIMATION and Kiến Trẻ |

### Vietnamese-subset check (result)

- Be Vietnam Pro: the served CSS declares a `vietnamese` subset with `U+1EA0-1EF9`. Pass for the glyph ranges.
- DM Serif Display: no `vietnamese` subset. `latin-ext` covers `U+1E00-1E9F` and resumes at `U+1EF2`. U+1EA0–1EF1 (including Ừ/ừ in TỪ TỪ) is not declared, so those glyphs would fall back. Fail for Vietnamese vowels.
- V1 (`Editable Portfolio Website_files/css2`): same gap. Its `latin-ext` ends at `U+1E9F` and resumes at `U+1EF2`, and it has no `vietnamese` block. Record: V1 cannot render the Vietnamese tone-mark vowels from the display font.
- V1 General Sans (`general-sans`): only `latin-ext` and `latin`, so Vietnamese glyphs are not declared. Fail for Vietnamese. Licence and Vietnamese support not stated on the source page (not verified).

Decision for the mockup:
- Display headings use DM Serif Display. Any heading containing Vietnamese uses the `.vi` class, which switches to Be Vietnam Pro, so the title does not mix two display faces.
- Body text uses Be Vietnam Pro throughout, so Kiến Trẻ and TỪ TỪ descriptions render every diacritic.
- Glyph rendering was not verified by screenshot unless the browser step in `evaluation.md` records it.

### Type scale

| Token | Desktop 1440 | Mobile 390 |
|---|---|---|
| Hero statement | 120 / 108 px, DM Serif Display | 52 / 50 px |
| H2 | 56 / 60 px | 36 / 40 px |
| Project title | 32 / 36 px | 26 / 30 px |
| Body | 18 / 28 px, Be Vietnam Pro 400 | 16 / 26 px |
| Caption / label | 13 / 18 px, uppercase tracking .08em | 12 / 16 px |

## 4. Grid

- Desktop 1440: 12 columns, 24 px gutters, 64 px outer margins, max content width 1312 px.
- Mobile 390: 4 columns, 20 px gutters, 20 px outer margins. Composition is re-arranged, not scaled: the hero stacks, featured works become single full-width frames, and the archive becomes a list.
- Featured Works alternate large and small panels: large spans 8 columns, small spans 4 columns, alternating sides on desktop.

## 5. Media crop rules

- Stills on image-led detail pages (AI Generated Art #1, Photo Project #1): uncropped, `object-fit: contain`, on paper with no frame, so the artwork is seen whole.
- Listing tiles: a fixed 4:5 frame with `object-fit: cover` for thumbnails. Original aspect is kept on detail pages.
- Video: 16:9 poster frame. Poster is the catalogue thumbnail (for example `Themenail/afk_forever.png`).
- Heavy originals are not cropped in CSS to save bandwidth; derivatives are recommended (see `content-fit-analysis.md` §4).

## 6. Motion

| Token | Value |
|---|---|
| Fast | 160 ms |
| Standard | 240 ms |
| Slow (screen transition) | 480 ms |
| Easing | `cubic-bezier(.2,.7,.1,1)` |

Rules:
- No autoplay with sound. Videos use `preload="none"` with a poster and start only on an explicit play button.
- No scroll hijacking. No parallax on text.
- `prefers-reduced-motion: reduce` sets every transition and animation duration to 0 ms and removes transforms. Hover and focus states still change colour or outline, so they stay visible.

## 7. Fallbacks and offline

- The mockup works offline. Google Fonts is loaded from the CDN; if it fails, the fallback stacks apply and the layout does not depend on the exact face.
- The mockup opens by `file://` with no build step. Asset root: `../../../Editable%20Portfolio%20Website_files/`.
- The CDN is a dependency of the mockup only. It is not a production decision.

## 8. Known gaps

- Licence statements for DM Serif Display and Be Vietnam Pro are not verified in this session. Confirm before any production use.
- Glyph rendering of TỪ TỪ and Kiến Trẻ is verified only at the CSS declaration level unless the browser check is recorded in `evaluation.md`.
