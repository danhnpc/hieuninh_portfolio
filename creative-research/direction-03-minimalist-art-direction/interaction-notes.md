# Interaction notes: Direction 03 mockup

Source: `mockup/js/app.js` and `mockup/css/style.css`. Behaviour described here is what the code does; it was not run in a browser (no browser check was performed in this session).

## Routes

Hash routing, so the mockup opens from file:// with no server.

| Hash | Page |
|---|---|
| `#/` | Home: identity, 4 featured, 3 archive preview, capabilities, about and contact placeholders |
| `#/work` | Listing: type chips, search, count, grid of 14 |
| `#/work/<slug>` | Detail for one project |
| `#/about` | About (placeholder copy) |
| `#/contact` | Contact (placeholder copy) |
| anything else | "Page not found" |

- `route()` parses the hash and sets `aria-current="page"` on the matching nav link.
- `document.title` becomes "<page title> - Direction 03 mockup".
- On `hashchange`, the page re-renders, scrolls to top, and moves focus to `<main>` with `preventScroll`, so screen readers announce the new page without the view jumping.
- On first load the page renders without moving focus.

## Listing filters and search

- Type chips (All plus the three catalogue types: design, AI, project) set `aria-pressed` and filter the grid. Only one chip is pressed at a time, shown by inverted colours (`button[aria-pressed="true"]`).
- Search (`input[type="search"]#q`) filters on every input event (`oninput`).
- Matching uses `fold()`: text is NFD-normalised and combining marks are removed, so "Kien" matches "Kiến", and "tu tu" matches "TỪ TỪ". đ is mapped to d.
- Search haystack is `name + " " + description`, both folded.
- `#count` reads "Showing N of 14 projects" and updates on every change. This is the only state text when the grid changes.

## Empty state and reset

- When no project matches, `#results` shows an empty block: "No projects match this filter." with a "Reset filters" button.
- Reset clears the search field, sets the chip back to All, and re-renders the grid (`resetListing`).

## Detail pages

- Head: title, catalogue description, and a meta table. The meta table lists Catalogue type and Media count. The role, client and year row is a placeholder ("placeholder – to be supplied by owner"); the catalogue does not carry these.
- Projects with a catalogue flag (Bay Preschool) show the flag as a note.
- **AI Generated Art #1:** a note says the 11 PNGs are the catalogue's `aiList1`. Images are a stack of uncropped PNGs in catalogue order, from `AI/1/1.png` to `11.png`. `AI_2.png` is on disk but not in the data list, and is not shown.
- **AFK FOREVER:** a video player plus a note that the frames shown are the first 12 of the 49 stills in the catalogue. The frames strip is 4 columns, 16/9 each, with lazy-loaded images.
- Other projects: a player (if the project has a video) and/or a stack of images.

## Lightbox

- Opened from any image on a detail page (`openLightbox(items, index, trigger)`), which calls `showModal()` on a native `<dialog>`.
- Controls: close button, previous, next, image, caption.
- **Keyboard:** ArrowLeft and ArrowRight move through the set with `preventDefault`. Esc closes (native dialog behaviour).
- **Wrap:** `stepLb(d)` wraps with modulo, so next from the last image goes to the first, and previous from the first goes to the last.
- **Backdrop click:** closes. Clicks on the dialog's content do not close it.
- **Focus:** on close, the `close` event clears the image `src` (releases memory) and returns focus to the element that opened the lightbox.
- Layout: at ≤520px, the previous and next buttons move to the bottom of the dialog so they do not overlap the image.

## Video

- Every video uses `<video controls preload="none" playsinline poster="...">`.
- Nothing downloads until the user presses play, so the file sizes (4.8 MB to 87 MB; Neopets/2.mp4 is 87 MB) do not load on page open.
- Autoplay is never set. Video never plays with sound on load.
- The caption under the player says nothing plays until pressed.

## Theme

- Two palettes via `data-theme` on `<html>`: light (default) and dark (warm grey).
- The header has two buttons with `data-theme-set="light"` and `"dark"`. The pressed state is `aria-pressed`.
- Choice is saved to localStorage under `d03-theme`. Reads and writes sit in try/catch, so a blocked storage (private mode, file:// policies) falls back to light without an error.
- Initial load reads the saved value; if none exists, light is applied.

## Skip link

- A "skip to content" link is the first focusable element. It is off-screen until focused.
- Activating it focuses `<main id="main" tabindex="-1">` without changing the hash.

## Focus

- `:focus-visible` gives a 2px outline in `--focus` with a 3px offset. Focus is always visible in both palettes (contrast 14.97 light, 12.53 dark on the page ground).

## Reduced motion

- `prefers-reduced-motion: reduce` sets transitions, animations and `scroll-behavior` to none. The remaining hover change is a colour switch, not motion.
- The page scroll on route change is instant under reduced motion (`scroll-behavior: auto`).

## Not in the mockup

- No real forms; contact is a placeholder.
- No analytics, no external calls beyond Google Fonts.
- No service worker or offline support.
- No autoplay, no parallax, no scroll-linked effects.

## Not verified in a browser

Everything above is from reading the source. The lightbox focus return, the skip link, the hash focus behaviour and the file:// localStorage fallback were not exercised in a browser in this session.
