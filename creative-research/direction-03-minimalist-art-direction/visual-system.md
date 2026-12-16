# Visual system: Direction 03 (Minimalist Art Direction)

Source of every value below: `mockup/css/style.css` (tokens at lines 2–14, palettes at 15–38). Ratios computed by the script in the scratchpad (`contrast.js`); no screenshot captured, so nothing here is pixel-verified.

## 1. Type

Two families. Fraunces carries display and headings; Be Vietnam Pro carries text, labels and metadata.

| Role | Family | Size token | Weight | Notes |
|---|---|---|---|---|
| Display (home identity) | Fraunces | `--t-display`: clamp(2.6rem, 6.4vw, 5.5rem); 2.5rem at ≤520px | 400 | line-height 1, letter-spacing -0.02em |
| H1 (page titles, detail head) | Fraunces | `--t-h1`: clamp(2rem, 4vw, 3.25rem) | 400 | line-height 1.05 |
| H2 / featured titles | Fraunces | `--t-h2`: clamp(1.4rem, 2.4vw, 2rem) | 400 | |
| Card title | Fraunces | 1.35rem fixed | 400 | line-height 1.2 |
| Wordmark | Fraunces | 1.25rem | 600 | |
| Body | Be Vietnam Pro | `--t-body`: clamp(1rem, 0.95rem + 0.2vw, 1.125rem) | 400 | line-height 1.6 |
| Label / nav / meta | Be Vietnam Pro | `--t-label`: 0.8125rem | 400 | uppercase, letter-spacing 0.08em (nav, labels, card type) |
| Card description | Be Vietnam Pro | 0.9375rem | 400 | muted colour |

Line length: prose 62ch (`.prose`), detail head copy 42ch, identity intro 36ch, note box 60ch.

**Vietnamese check.** The catalogue has diacritic titles (TỪ TỪ, Kiến Trẻ). Both families were checked directly against their TTF character maps for every letter in those names (Ừ, Ừ, ế, ẻ and the rest). Both fonts cover them, so no fallback glyph is expected. The check read the font files' cmap tables; it did not render text in a browser.

**Fallbacks.** Fraunces falls back to Georgia, then Times New Roman. Be Vietnam Pro falls back to Segoe UI, Arial, system-ui. The fallbacks are not pixel-matched to the web fonts; headings will reflow when the web fonts fail.

**Font loading.** Google Fonts with `display=swap`. Fraunces is loaded at weights 400 and 600 with the opsz axis. Be Vietnam Pro is loaded at 300–600. External fonts cannot be checked by the path script.

## 2. Colour

Two palettes, selected by `data-theme` on `<html>`. Light is the default.

### Palette A: warm light (default)

| Token | HEX | Use |
|---|---|---|
| `--bg` | #F4EFE6 | page ground |
| `--sec` | #E9E2D5 | frames behind images, player, stack background |
| `--text` | #1E1B18 | all ink |
| `--muted` | #5E574E | labels, captions, descriptions |
| `--accent` | #A23E22 | note-box rule only |
| `--border` | #CFC6B6 | section rules, list rules |
| `--control-border` | #7A7165 | buttons, search field |
| `--hover` | #7E2F19 | link and button hover |
| `--focus` | #1E1B18 | focus outline |

### Palette B: warm dark grey

| Token | HEX | Use |
|---|---|---|
| `--bg` | #2A2723 | page ground |
| `--sec` | #36322D | frames, player |
| `--text` | #F1EBE0 | all ink |
| `--muted` | #B5ADA0 | labels, captions |
| `--accent` | #E8956F | note-box rule only |
| `--border` | #4D4740 | section and list rules |
| `--control-border` | #8F877A | buttons, search |
| `--hover` | #F2AE92 | link and button hover |
| `--focus` | #F1EBE0 | focus outline |

### Computed contrast (WCAG 2.x, script output)

| Pair | Light | Dark | Requirement |
|---|---|---|---|
| text on bg | 14.97 | 12.53 | 4.5:1 body |
| text on sec | 13.31 | 10.72 | 4.5:1 |
| muted on bg | 6.22 | 6.69 | 4.5:1 small text |
| muted on sec | 5.53 | 5.72 | 4.5:1 |
| accent on bg | 5.64 | 6.34 | 4.5:1 (note rule and accent text only) |
| accent on sec | 5.02 | 5.43 | 4.5:1 |
| hover on bg | 7.95 | 7.96 | 4.5:1 |
| hover on sec | 7.06 | 6.81 | 4.5:1 |
| focus on bg | 14.97 | 12.53 | 3:1 non-text |
| control-border on bg | 4.19 | 4.19 | 3:1 control boundary |
| control-border on sec | 3.72 | 3.58 | 3:1 |
| border on bg | 1.48 | 1.62 | decorative only |
| border on sec | 1.31 | 1.39 | decorative only |

Reading the table: all text pairs pass AA. Control boundaries pass 3:1 on the page ground in both palettes, and on the section tone in both (light 3.72, dark 3.58). Section and list rules (`--border`) are below 3:1 on purpose; they are decorative, and the content they separate has its own text labels. The accent appears only in the note-box rule, never as a fill behind text.

### Colour rules

- One ink colour per palette. No second text colour.
- The accent is a rule, not a fill. It is rust in light and salmon in dark.
- Artwork supplies all saturated colour. The chrome never tints.
- Thumbnails sit on `--sec` so off-white or dark edges do not disappear on the page.

## 3. Image edges and framing

- Cards and featured tiles use a fixed frame with `object-fit: cover` (4/5 cards, 4/3 and 16/10 featured). Cropping is accepted on the archive only.
- Detail pages show natural ratio (`.fig img { width: 100%; height: auto }`), no crop.
- The AFK frames strip uses 16/9 with `object-fit: cover`. Frames are presented as stills; the caption says they are the first 12 of the 49 catalogue stills.
- No drop shadows, no rounded corners, no overlays or title text on images (the Zsigmond reference is the model here).
- Lightbox image uses `max-height: 78vh`, centred on `--bg`, with a 0.6 black backdrop.

## 4. Grid

| Context | Layout | Source |
|---|---|---|
| Max width | 1280px, centred | `--max` |
| Gutter | clamp(16px, 3vw, 32px) | `--gutter` |
| Section spacing | clamp(64px, 10vw, 128px) | `--section` |
| Home identity | 8fr / 4fr, text bottom-aligned | `.identity` |
| Featured | 12 columns; spans 8/4/4/8 (two rows) | `.featured`, `.feat:nth-child` |
| Archive preview and listing | 3 columns (2 at ≤860px, 1 at ≤520px) | `.archive-preview`, `.grid` |
| Card frame | 4/5 | `.card .frame` |
| Detail head | 7fr / 5fr, title left, meta table right | `.detail-head` |
| Meta table | max-content label column, 1fr value | `.meta-table` |
| Frames strip | 4 columns (2 at ≤860px), 16/9 | `.frames` |
| Video player | 16/9 inside a 1px `--border` box | `.player` |
| About and capabilities | 2 columns (1 at ≤860px) | `.about-grid`, `.cap-list` |

Breakpoints: 860px (2 columns, featured collapses to full width) and 520px (1 column, display size drops to 2.5rem, lightbox prev/next move to the bottom).

## 5. Media framing and captions

- Every image in a detail page has a `<figcaption>` in `--t-label`, muted.
- Caption text is catalogue text where it exists. Any non-catalogue caption is marked "placeholder – to be supplied by owner".
- The AI Generated Art #1 caption states that the 11 PNGs are the catalogue's `aiList1`; `AI_2.png` is on disk but not in the data list.
- The video caption states that nothing plays until pressed.
- No captions are invented for artwork. Titles are the catalogue names.

## 6. Motion principles

- Motion is limited to colour and opacity changes at 150 ms (`--ease`). No transforms, no scroll effects, no entrance animations.
- Hover on cards dims the image to 0.85 opacity and underlines the title. Hover on links and buttons changes colour to `--hover`.
- Route changes move focus to the page heading and scroll to top. There is no transition between routes.
- **Use none when:** the content is video (no autoplay), the user has reduced motion set, or the change does not help the reader find something.
- Video uses `preload="none"` with a poster, so no file loads until pressed. Playback is always user-initiated and never has sound on load.

### Reduced motion

`@media (prefers-reduced-motion: reduce)` sets `transition`, `animation` and `scroll-behavior` to `none` on everything. The behaviour that remains (colour change on hover) is instant under this rule. Nothing in the mockup depends on motion to convey state; state is also shown by `aria-pressed`, `aria-current`, the underline on the current nav item and the "Showing N of 14 projects" count.

## 7. Variations considered

**Option A: warm paper, light default (chosen).** Warm off-white ground, one dark warm ink, rust rule. Works for illustration and photography, because the ground is neutral enough for colour artwork and warm enough not to read as a clinical template. Risk: a warm ground can look beige if the artwork is dull.

**Option B: pure white, cool ink (rejected).** The closest match to the Asuka Eo and Hedof references (white canvas, black text). Rejected because it reads as generic and gives the page no identity of its own. Also weakest for Photo Project #1, where the white ground pulls the photographs' whites.

**Option C: warm dark grey as default (kept as the second palette).** Matches Ben Ramirez and Photofolio (dark, quiet frame) and suits the motion work. Rejected as the default because the brief leans to illustration and paper-like type, and the owner's preference between light and dark is not known (open question). Both palettes ship; the toggle is in the header.

## 8. Chosen system and rationale

Option A with Option C available as the toggle. Reasons:
1. Light ground lets illustration and stills carry colour without competing chrome.
2. Two palettes keep the same tokens, so both are testable against the same layout.
3. Fraunces gives the personality the brief asks for; the rest of the UI stays in a single text family, so the type does the work and the ornament does not.

Not verified: how the palettes look on real screens. No screenshot was captured.

## 9. Font note

Fraunces and Be Vietnam Pro are loaded from Google Fonts, with system fallbacks in CSS. Vietnamese glyph coverage was checked on the font files. Licensing is believed to be the SIL Open Font License for both families, but this was not verified against the font publishers' pages in this session. Before production, confirm the licence terms and whether self-hosting is preferred.
