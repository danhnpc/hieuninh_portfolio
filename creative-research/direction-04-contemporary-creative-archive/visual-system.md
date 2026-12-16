# Visual system — Direction 04

## 1. Variations (archive structures compared)

Both structures use the same 14 projects and the same card content (title, category, one-line description verbatim, thumbnail).

| Criterion | A. Strict 12-column editorial grid (primary) | B. Curated list/index with large previews |
|---|---|---|
| Structure | 12-col grid; cards Feature (6 cols × 2 rows), Standard (4 cols), Compact (3 cols) | Single column list; each row has a large preview (≈60% width) that shows on focus/hover and a title/meta column |
| Discovery | Scan many projects at once | Slower scan, better detail per project |
| Mixed media | Good: card sizes absorb different ratios | Good: previews are large, so video poster and stills read well |
| Mobile | Collapses to 2-column then 1-column | Already single column; preview stacks above title |
| Hover/focus | Card lifts, caption shows category and year (year not in catalogue: omitted) | Preview switches; for touch, tap opens detail |
| Risk | Can look like a generic card grid if sizes are random | Can look like a plain list and under-sell visuals |

**Primary: A (grid).** It gives Feature cards to motion and illustration projects and keeps the rule-based rhythm. **B is kept as a toggle** in the mockup because it helps owners compare projects by image. Owner decision requested.

### Card-size rules (by rule, not randomly)

1. **Feature (6 cols)**: projects with a video or a 4+ image sequence and a strong thumbnail: AFK FOREVER, Cupid, Heoro, AI Generated Art #1, Photo Project #1.
2. **Standard (4 cols)**: any project with ≥1 image or video that is not Feature: TỪ TỪ, Neopets, COD, Horse, Wedding, SHEGAN, Kiến Trẻ.
3. **Compact (3 cols)**: projects whose medium is unconfirmed or whose media is weak: PMSG, Bay Preschool.
4. Feature count is capped at 1 per row. Rows are ordered by catalogue order within each size, so the layout is deterministic.
5. Within a row the grid fills with the next Standard or Compact card so no empty cell is left.

Ordering control: catalogue order (default), A→Z, and by category. Year sorting is not offered (no year data).

### Spacing

- Gutter 24px desktop, 16px at ≤ 768px, 12px at ≤ 390px.
- Card padding 0; caption sits 12px under the image.

### Label and metadata rules

- Category label: small caps above the title (e.g. MOTION).
- Title: project name exactly as catalogue, including diacritics.
- Description: one line, truncated with ellipsis, full text on detail page.
- Year, role, client: not shown (not in catalogue). Placeholder text "placeholder – to be supplied by owner" appears only on detail pages.

### Hover and focus

- Hover and focus both show a 2px outline and a caption block with the category and the first line of description. **Information is never hover-only**: the title and category are always visible in the card.
- Keyboard: Tab moves card to card, Enter opens detail. Focus outline meets 3:1 against the background.

### Image failure

If an image fails, the card shows a neutral block with the project title, category and a "image unavailable" note. This is tested in the mockup with one deliberately broken path (see mockup/js).

## 2. Identity and tokens

### Palette (HEX)

| Token | HEX | Use |
|---|---|---|
| --paper | #F4F1EA | page background (warm neutral, lets imagery lead) |
| --ink | #1B1B1A | text, primary |
| --ink-2 | #4A4843 | secondary text, meta |
| --line | #D7D2C6 | rules and borders |
| --accent | #2B4C7E | links, focus ring, active filter |
| --accent-soft | #D9E1EE | active filter background |
| --card-ground | #E8E3D8 | image fallback block |
| --dark | #151514 | detail page header band |

Interaction states:

| State | Treatment | Check |
|---|---|---|
| Link default | --accent text | ≥ 4.5:1 on --paper |
| Link hover | underline 2px + --ink | ≥ 4.5:1 |
| Focus-visible | 3px outline #2B4C7E, offset 3px | ≥ 3:1 |
| Filter active | --accent-soft bg, --ink text, 2px --accent border | ≥ 4.5:1 |
| Disabled (prev/next at ends) | --ink-2 at 45% opacity, not clickable | labelled "No previous project" |

Contrast ratios are **not yet measured**; the pairs above must be checked with a contrast tool before the evaluation is relied on.

### Type

Font: the V1 site uses **General Sans** (`global.css`: "General Sans", "General Sans Placeholder", sans-serif). The local `general-sans` file loads from `fonts.cdnfonts.com` (a CDN, not a local file). Licence: **to confirm** before production (not checked in this session).

**Vietnamese subset: not verified.** The font files could not be fully inspected in this session, so whether they include Vietnamese glyphs (TỪ TỪ, Kiến Trẻ) is **to confirm**. The mockup uses a system stack (`system-ui, "Segoe UI", Arial, sans-serif`), which renders Vietnamese on Windows, and notes the General Sans option. The mockup does not load external fonts, so it opens offline.

| Role | Size (desktop / mobile) | Weight | Line-height | Notes |
|---|---|---|---|---|
| Display (home hero) | 72px / 44px | 600 | 1.0 | |
| Project title (detail) | 56px / 36px | 600 | 1.05 | diacritics checked by eye only |
| Section title | 28px / 22px | 600 | 1.2 | |
| Card title | 20px / 17px | 600 | 1.2 | |
| Body | 18px / 16px | 400 | 1.55 | max 68ch |
| Caption / meta | 13px / 12px | 500 | 1.4 | uppercase, letter-spacing 0.06em |

### Spacing scale

4, 8, 12, 16, 24, 32, 48, 64, 96 px.

## 3. Captions

- Every image has a caption or alt. Captions are sentence case, ≤ 90 characters, and state only catalogue facts (name, category, file name as index on gallery).
- Gallery captions show "3 / 16" index, not a claim about content.

## 4. Motion

Shared:

- Open and close project: fade plus 16px vertical shift, 280ms ease-out; close reverses at 200ms.
- Filter change: cards re-layout with 200ms opacity only.
- Lightbox: 200ms fade.

Per pattern:

- A (motion-led): video poster crossfades to player on user click; never autoplays with sound. Frame sequence advances on scroll only when the user scrolls.
- B (illustration/AI): gallery images use no transform; only fade.
- C (photo): no transform; sequence uses fade.

Reduced motion: under `prefers-reduced-motion: reduce`, all transitions drop to 0ms except focus styles. Video stays click-to-play.

Touch: all hover actions also reachable by tap; no swipe-only navigation (prev/next buttons are always present).

## 5. Responsive transformation

| Card size | Desktop (≥1024px) | Tablet (768–1023px) | Mobile (≤767px) |
|---|---|---|---|
| Feature | 6 cols, full ratio | 12 cols (full width), 16:9 | 1 column, 4:5 crop |
| Standard | 4 cols | 6 cols | 1 column, 4:3 |
| Compact | 3 cols | 6 cols | 2 columns in a row pair, 1:1 |

Home mobile order: identity → Featured (Feature cards as single column) → archive preview (3 Standard cards) → capabilities → about → contact → footer.

Filters on mobile collapse into a horizontal scroll row. Grid ↔ index toggle stays visible.

## 6. Accessibility notes

- Keyboard: full operation, visible focus, Escape closes lightbox and detail.
- Landmarks: header, nav, main, footer. One h1 per page.
- Video: `preload="none"` with poster; no autoplay; captions not provided by owner (placeholder noted).
- Colour is never the only indicator of active filter (border plus text).
