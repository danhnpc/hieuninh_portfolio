# Visual system — Direction 02 (Experimental Digital Playground)

Scope: a concept mockup, not production. Tokens below are implemented in `mockup/css/styles.css`.

## 1. Base grid and permitted departures

**Base grid**
- 12 columns, 24 px gutter on desktop (≥1024 px), 16 px on mobile (≤600 px). Max content width 1280 px.
- Card module: 4 columns on desktop (3 per row at 1440 px), 1 column stack on mobile.
- Vertical rhythm: 8 px base; section padding 96 px desktop, 48 px mobile.

**Permitted departures (only these)**
1. Cards on the pinboard may sit up to 2° off-axis and up to ±12 px off-grid. Nothing else is off-grid.
2. One "pinned" caption tab overlapping the card edge on hover/focus (desktop only).
3. The re-pin control may move cards within the board bounds. Positions never leave the board; no card overlaps the header or the List-view control.

**Not permitted:** random placement without bounds, overlapping text on imagery without a surface, rotations on detail pages, or any departure on the listing and detail pages (they stay strictly on grid).

## 2. Palettes

Two palettes. Both are implemented as CSS custom properties. Palette A is the default. Palette B applies only when the root element carries `data-palette="night"`, which the mockup header toggle sets. There is no automatic `prefers-color-scheme` switch in V1.

### Palette A — Paper board (default)

| Token | HEX | Use |
|---|---|---|
| `--bg` | `#F4F1EA` | page background |
| `--card` | `#FFFFFF` | cards, panels |
| `--ink` | `#1D1C1A` | text and headings |
| `--muted` | `#5C584F` | metadata, captions |
| `--accent` | `#B8361B` | primary action, active filter |
| `--accent-hover` | `#8F2A12` | hover text/link on card |
| `--focus` | `#1F4E9A` | focus ring |
| `--line` | `#D9D3C6` | rules, borders |
| `--disabled` | `#8A857B` | disabled text |
| `--btn-hover` | `#E3DDD0` | secondary button hover surface |

Contrast (WCAG 2.x, computed in this session):

| Pair | Ratio | Result |
|---|---|---|
| ink on bg | 15.10 | AAA |
| muted on bg | 6.28 | AA |
| muted on card | 7.09 | AA |
| accent on bg (active filter text) | 5.20 | AA |
| focus ring on bg | 7.12 | AA (non-text 3:1 met) |
| accent-hover on card | 8.37 | AAA |
| white text on accent button | 5.86 | AA |
| disabled on bg | 3.25 | Exempt (inactive control); still readable |

### Palette B — Night desk (dark)

| Token | HEX | Use |
|---|---|---|
| `--bg` | `#15171C` | page background |
| `--card` | `#22252C` | cards, panels |
| `--ink` | `#F2EFE8` | text and headings |
| `--muted` | `#B4AD9F` | metadata, captions |
| `--accent` | `#F2C14E` | primary action, active filter |
| `--accent-hover` | `#FFD98A` | hover text on card |
| `--focus` | `#8FB8FF` | focus ring |
| `--line` | `#3A3E48` | rules, borders |
| `--disabled` | `#6E695F` | disabled text |
| `--btn-hover` | `#2E323B` | secondary button hover surface |

Contrast:

| Pair | Ratio | Result |
|---|---|---|
| ink on bg | 15.61 | AAA |
| muted on bg | 8.04 | AAA |
| muted on card | 6.88 | AA |
| accent on bg | 10.68 | AAA |
| focus ring on bg | 8.94 | AAA |
| accent-hover on card | 11.35 | AAA |
| dark text on accent button | 10.68 | AAA |
| disabled on bg | 3.29 | Exempt (inactive) |

### State rules (both palettes)

| State | Treatment | Notes |
|---|---|---|
| default | token colours above | |
| hover | `--accent-hover` text, `--btn-hover` surface; card caption appears (fine pointer only) | never the only way to see a title |
| focus | 3 px `--focus` outline, 2 px offset | always visible, never removed |
| active (pressed) | `--accent` background for the pressed toggle; `aria-pressed="true"` | pressed state is also shown by text weight |
| disabled | `--disabled` text, no hover change, `aria-disabled="true"` | not used for any primary route |

## 3. Type

| Role | Face | Size / line-height (desktop · mobile) | Weight |
|---|---|---|---|
| Display (name, page titles) | Georgia, serif fallback | 56/60 · 36/40 | 400 |
| Project titles | Segoe UI, system-ui, Arial | 22/28 · 20/26 | 600 |
| Body | Segoe UI, system-ui, Arial | 17/26 · 16/25 | 400 |
| Metadata, labels | Segoe UI, system-ui, Arial | 14/20 · 14/20 | 500, letter-spacing 0.02em |

**Font loading:** no external font link. The mockup uses system faces only, so it runs offline from disk. A production build may add a Google Fonts or self-hosted face; that is a deferred decision.

**Vietnamese check:** TỪ TỪ FINAL ANIMATION and Kiến Trẻ must render their diacritics. Segoe UI, Georgia and Arial include Vietnamese glyphs on Windows. This was **not yet confirmed visually**; the screenshot check in `evaluation.md` records the result.

**Expressive use:** the display face may be used at large sizes for the identity line only. Navigation, project names and metadata stay in the text face.

## 4. Media rules

- Source artwork is shown with `object-fit: contain` on detail pages and `cover` only on listing thumbnails, with the focal area kept inside the crop (no cropping of subjects to fit a shape).
- Images: `loading="lazy"`, `decoding="async"`, explicit width/height where known.
- Videos: `preload="none"` with a poster; never `autoplay`; no sound until the visitor presses play. Reduced-motion users see the poster only and a "Play video" button.
- Video entry points on the listing use the poster image, not a looping muted video.
- Heavy originals (Photos/1/4.png about 18 MB, Photos/1/9.jpg 8 MB, videos 20–91 MB) are never on the listing; only on their detail page.

## 5. Still-image fallback

- Every motion element has a still: AFK FOREVER shows the poster and a single frame when the scrubber is off; Heoro shows the full static grid when motion is reduced.
- Pinboard cards are static at reduced motion (no transform animation; positions still apply).
- If a video fails to load, the poster stays and a text link to the source remains.

## 6. Logo and identity

Name only: "Ninh Phan Quang Hieu" as set in the brief. No mark or logo was supplied; no logo is invented.

---

## Variations

Three variations were considered, each using the same projects (AFK FOREVER, Heoro, AI Generated Art #1, Neopets Faeries Fragments, Photo Project #1, PMSG).

### V1 — Pinboard (selected)

- **Metaphor:** cards pinned to a board, each with its own bounded offset. Re-pin control reshuffles within bounds.
- **Hierarchy:** featured cards larger; the rest same size. The project name is visible on the card at rest; the description appears on hover, focus or tap.
- **Project fit:** good for image-led (AI, Neopets, Photo) because cards show the artwork at full aspect. PMSG and Wedding sit quietly as neighbours.
- **Mobile:** collapses to a vertical card stack with a sticky bottom bar (List view + Browse all).
- **Motion:** re-pin transition only; hover caption fade.
- **Feasibility:** plain CSS and small vanilla JS; no canvas or WebGL.
- **Trade-off:** randomness can make the board feel busy; bounded offsets and fixed sizes keep it legible.

### V2 — Constellation

- **Metaphor:** projects as nodes in a star-like map; lines connect projects sharing a catalogue type (design, AI, project).
- **Hierarchy:** weak. Position carries meaning that the catalogue does not define (the type labels are inconsistent per the audit), so the lines would imply relationships the data does not support.
- **Project fit:** poor for PMSG, Wedding and Kiến Trẻ, which are unlike each other but share only the "project" label.
- **Mobile:** nodes become hard to tap at 390 px; needs a fallback list anyway.
- **Motion:** line drawing and node pulses; heavier to get reduced-motion right.
- **Feasibility:** SVG is feasible; relationship logic needs data the audit says is inconsistent.
- **Trade-off:** most distinctive, weakest on discoverability. Rejected for V1.

### V3 — Interactive index

- **Metaphor:** a dense typographic index (numbered rows) with a live preview panel that follows the active row.
- **Hierarchy:** very clear; names and categories are the main content.
- **Project fit:** strong for all 14; no project needs a special frame.
- **Mobile:** natural list; preview becomes a sheet on tap.
- **Motion:** minimal; the preview cross-fade is the only effect.
- **Feasibility:** easiest; closest to a conventional archive.
- **Trade-off:** least distinctive. It is a good fallback, and the mockup's listing page uses its row pattern.

### Selected: V1 — Pinboard

**Rationale.** It is the only variation where the playful layer (pinned, slightly offset artwork) and the conventional layer (the list toggle and the listing) can be kept separate, so the work stays readable. It fits the brief's "studio desk / pinboard" hypothesis and the image-led projects. V2 fails the data test (relationships not in the catalogue). V3 is kept as the listing pattern and the reduced-motion fallback.

**Accepted cost.** The pinboard depends on the caption appearing on hover/focus/tap; it must never be the only place a title shows. The mockup shows project names at rest on every card.
