# Web design audit (web-design-guidelines skill)

Rules read from `.claude/skills/web-design-guidelines/references/command.md` (pinned snapshot). Applied to `src/**/*.tsx`, `src/**/*.css`, `index.html`. Mechanical rules were checked with grep, the rest by reading and in the browser.

## Findings and action
| Rule | Result |
|---|---|
| src/components/gallery/Gallery.tsx:153 lightbox `<img>` missing width/height | Fixed (width/height from the frame data; CSS keeps `width/height: auto`) |
| index.html: critical font not preloaded | Fixed (`<link rel="preload" as="font">` for Archivo latin) |
| src/components/gallery/Gallery.tsx closeLightbox focus returned before unmount (focus landed on body when closed with the Close button) | Fixed: focus returns in an effect after the dialog is gone. Verified for Close button, backdrop and Esc |
| src/components/player/Player.tsx:66 fullscreen promise rejection logged `Uncaught (in promise)` | Fixed (`.catch`) |
| Single-column case layout and storyboard overflowed at 390 (grid `1fr` min-content) | Fixed (`minmax(0,1fr)`, narrower player bar under 480px) |
| URL reflects state: archive filter and search are not in the URL | Not fixed. Deliberate for a prototype; listed as limitation |
| Non-breaking spaces in brand/units | Not applied (low value in this copy) |
| Large lists: none over 50 DOM items except the 49-frame filmstrip, which uses `loading="lazy"` thumbnails | Pass |

## Checked and passing
- No `transition: all`; no `outline: none` except `:focus:not(:focus-visible)`; `:focus-visible` rings present.
- Icon-only buttons have `aria-label`; decorative SVGs `aria-hidden`; every `<img>` has alt; lightbox/pager have names.
- Search input has a label, `name`, `autocomplete="off"`, `spellCheck={false}`, ellipsis placeholder. No paste blocking.
- Links are `<a>`/`Link`; no clickable divs. Skip link to main content is the first focusable element.
- `touch-action: manipulation`, tap highlight set, `overscroll-behavior: contain` on menu, strips; `overscroll-behavior-y: none` inside `(pointer: fine)` only.
- `color-scheme: dark`, `theme-color` matches `#090C0E`, `scroll-padding-top` for the sticky header, `text-wrap: balance` on headings, `pretty` on paragraphs, tabular numerals on counters.
- Reduced motion honoured (media query plus toggle). Autoplaying intro loop pauses under reduced motion and has sound and skip controls.
- `translate="no"` on the person's name. Zoom is not disabled.
- `autoFocus` used once, on the lightbox Close button inside a modal dialog (desktop and mobile both benefit; justified).
- Tap targets: chips 48px, menu links 64px, buttons 44px minimum.
