# Interaction notes – Direction 01 (Cinematic Editorial)

Plan task 7. Describes how the mockup in `mockup/` behaves. Every behaviour below was checked by reading `mockup/app.js` and `mockup/styles.css` and by the static checks listed at the end. **No browser run was recorded, and no screenshot was captured.** Behaviour in a real browser is therefore unverified.

## 1. Routes

| Hash | Screen | Source |
|---|---|---|
| `#/` (default) | Home: hero, Featured Works (4), Archive, Capabilities, About, Contact | `home()` |
| `#/work` | Listing: filter chips and all 14 projects | `listing()` |
| `#/work/afk-forever` | Motion-led detail (dark screen, poster-to-play, stills, prev/next) | `detail()` |
| `#/work/ai-generated-art-1` | Image-led detail (stills uncropped, prev/next) | `detail()` |
| Any other `#/work/<slug>` | Not found page with a link home | `notFound()` |
| `#app` (skip link) | Plain on-page anchor: scrolls only, no re-render | `route()` |
| `#/#about`, `#/#contact` | Home, then scroll to that section | `route()` |

Every route change moves focus to the page's `h1` (tabindex -1) and scrolls to the top, or to the named section for `#/#about` and `#/#contact`.

## 2. Header and navigation

- Skip link (`Skip to content`) is the first focusable element and jumps to `#app`.
- Primary nav: Home (`#/`), Work (`#/work`), About (`#/#about`), Contact (`#/#contact`). The brand links to `#/`.
- Nav links are plain anchors. No menu is used at any width. On 390 px the nav sits on the same row or wraps (`flex-wrap: wrap` on the header). Wrap was read from CSS only, not measured.

## 3. Listing (`#/work`)

- Filter chips: All (14), design (4), AI (4), project (6). Each chip is a `button` with `aria-pressed` (`"true"` on the active chip). Clicking re-renders the grid and returns focus to the same chip.
- Titles are always visible. Tiles show the project name and catalogue type under the thumbnail. Nothing is hover-only.
- Hover and keyboard focus on a tile: image opacity 0.85 and scale 1.02 over 240 ms, with a 2 px outline on the focused tile link. Under `prefers-reduced-motion` the transform is removed and only the opacity and outline remain.
- Thumbnails use `loading="lazy"` and `alt=""` because the title sits beside each tile.
- Clicking a tile opens that project's detail route.

## 4. Opening a project

- Home Featured Works panels and archive links, and listing tiles, all link to `#/work/<slug>`.
- Detail pages use the catalogue name and copy verbatim. Role, client, year and credits show `placeholder – to be supplied by owner`.
- Bay Preschool shows a note that its copy is flagged in the audit.
- Pager at the bottom: previous and next project in catalogue order, wrapping at the ends.

## 5. Motion-led detail (AFK FOREVER, and any project with video)

- The page shows a poster frame (`Themenail/afk_forever.png`) with a button labelled `Play video 1 of AFK FOREVER`.
- No `<video>` element exists until the button is clicked. Nothing is requested for video on page load.
- On click the poster button is replaced by a `<video controls preload="none">` with the same poster, and `play()` is called from inside the click handler. Sound starts only because the reader pressed play, and the native controls stay available.
- If `play()` is rejected, the native controls remain for the reader to press.
- Stills are a two-column list (one column on mobile). Each still opens the lightbox.
- Videos only (no stills): TỪ TỪ FINAL ANIMATION, PMSG and SHEGAN show the poster and play button, with no stills section.

## 6. Image-led detail (AI Generated Art #1, and Photo Project #1 and Kiến Trẻ)

- Stills are shown one per row at full width with `object-fit: contain`. Nothing is cropped, so the frame is the image's own aspect ratio.
- The label reads "Image-led" for AI Generated Art #1, Photo Project #1 and Kiến Trẻ.

## 7. Lightbox

- Built on a native `<dialog>` with `showModal()`. Focus moves to the Close button when it opens.
- Esc closes it (native dialog behaviour, labelled on the Close button).
- ArrowLeft and ArrowRight step to the previous and next still, wrapping at the ends. Prev and Next buttons do the same. A counter shows `n / total`.
- On close, focus returns to the still button that opened it.
- The image `src` is set only when the lightbox opens, so the full-size file is not requested until a still is opened.
- Width is `min(96vw, 1400px)`. The image is capped at 80vh.

## 8. Reduced motion

- `@media (prefers-reduced-motion: reduce)` sets every transition and animation duration to 0 ms and removes the tile transform.
- Colour and outline changes on hover and focus stay, so state is still visible without motion.
- No autoplay exists in any state, so reduced motion has no autoplay to stop.
- Video playback is the reader's choice and is not changed by this rule.

## 9. Mobile (390 px)

Re-composed, not scaled. The breakpoint is 700 px.

- Hero stacks and drops to 52 / 50 px.
- Featured Works become one full-width panel each, with a 40 px gap.
- Archive is one column.
- Listing grid is two columns.
- Detail stills are one column. Facts are one column.
- Lightbox stays 96 vw wide with Prev, counter, Next and Close in one bar.

Not measured: tap target sizes (chips are about 34 px tall by CSS; the 44 px target was not checked) and horizontal scroll at 390 px. Both are open.

## 10. Checks run and not run

| Check | Result |
|---|---|
| `node --check mockup/app.js` | Pass |
| Every catalogue asset path in `PROJECTS` (120 unique references) exists on disk | Pass, 0 missing. Script in scratchpad (`check-assets.mjs`) evaluates the real array. |
| Local references in `index.html` (`styles.css`, `app.js`) | Exist |
| Browser run at 1440 and 390 | **Not run.** No screenshot captured. |
| Keyboard-only run through lightbox and listing | **Not run.** Read from code only. |
| Vietnamese glyph rendering | **Not run.** CSS declaration level only (see `visual-system.md` §3). |

## 11. Known gaps and risks

- Fonts come from Google Fonts. If the CDN fails, the fallback stacks apply.
- Video files are large (see `content-fit-analysis.md`, D-12). Click-to-play prevents loading them on page load, but the first play will still download a large file.
- `dialog` and `showModal()` need a modern browser. The mockup assumes one.
- Catalogue thumbnails `Themenail/KienTre.jpg` and the Kiến Trẻ stills use the on-disk extensions. D-4 covers the case and extension mismatches in the catalogue data.
