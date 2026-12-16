# Interaction spec — Direction 02 mockup (V1 Pinboard)

Scope: the concept mockup in `mockup/` only. Each interaction gives the user action, the response, the state exposed to assistive technology, and the keyboard, touch, reduced-motion and low-power behaviour. Nothing here is production code.

Global rules that apply to every interaction:
- Every project is reachable with a keyboard and with touch, without hover, drag or a custom cursor.
- Hover only adds information. A project title is always visible at rest; a description is never the only route to a project.
- Toggle buttons keep a stable label and use `aria-pressed` (WAI-ARIA APG button pattern). Space and Enter both activate them.
- The mockup uses no custom cursor, no WebGL, no autoplay and no external requests.

## 1. Routes (hash routing, works from `file://`)

| Hash | Page | Notes |
|---|---|---|
| `#/` or empty | Pinboard (V1, default) | 14 cards, List view toggle, filter, Re-pin |
| `#/work` | List (V3 index rows) | Same filter; List view toggle shows as pressed |
| `#/work/:slug` | Project detail | Slugs: `afk-forever`, `cupid`, `tu-tu-final-animation`, `heoro`, `ai-generated-art-1`, `neopets-faeries-fragments`, `call-of-duty`, `horse-racing-solitaire`, `pmsg`, `wedding-days`, `bay-preschool`, `shegan`, `photo-project-1`, `kien-tre` |
| any other hash | Not-found view | Links back to `#/` and `#/work` |

- On every route change the new page heading takes focus (`tabindex="-1"`, `preventScroll`), so screen-reader users hear the new page.
- Back navigation is a visible link on every detail page: "Back to work list" (`#/work`) and "Back to pinboard" (`#/`). The mockup does not rely on `history.back()`, so the links work when the page is opened from disk.
- Document title changes per route.

## 2. Pinboard: card hover and focus caption

| | Behaviour |
|---|---|
| User action | Mouse hover over a card, or keyboard focus on its link |
| Response | Desktop with a fine pointer (`hover:hover`, `pointer:fine`, width ≥ 1024 px): a pinned caption tab (the description) fades in, overlapping the card's top edge. Keyboard focus shows the same caption on any device. |
| State | Caption is in the DOM at all times; visibility is CSS only. The card name is always visible. |
| Keyboard | Focus with Tab or arrows shows the caption. |
| Touch | See section 3. |
| Reduced motion | Caption appears with no fade (`transition: none`). Information is identical. |
| Low power | Same as reduced motion (see section 9). |

Notes: the caption is a permitted departure from the grid (one pinned tab, desktop only). It is never the only place the title appears.

## 3. Pinboard: tap to preview, then tap to open (coarse pointers)

| | Behaviour |
|---|---|
| User action | First tap on a card on a coarse pointer (touch) |
| Response | The click is prevented from navigating. The card gets `is-previewed`, its description shows, and the status line says "Preview shown. Tap again to open." Any other previewed card is cleared. |
| Second tap on the same card | Navigation proceeds to `#/work/:slug`. |
| Keyboard activation | Enter on a focused link fires a click with `detail === 0`; the handler lets it navigate at once. Keyboard users are never asked to tap twice. |
| Mouse on desktop | Click navigates at once (fine pointer). |
| State | `is-previewed` class (visual only). The link keeps its `href`, so it is a real link for assistive technology and for middle-click. |

## 4. Pinboard: arrow-key roving focus

| | Behaviour |
|---|---|
| Tab | Moves focus into the board to the one link with `tabindex="0"` (roving tabindex). Tab again leaves the board. |
| Arrow keys | Right and Down move to the next visible card; Left and Up to the previous one. Focus wraps at the ends is **not** used; it stops at the first and last card. |
| Home / End | First and last visible card. |
| Enter | Opens the focused card (section 3 rule applies to the click only). |
| Filtered cards | Hidden cards (`hidden`) are skipped. |
| Focus | Focus outline: 3 px `--focus`, 2 px offset. Never removed. |
| Touch and mouse | Not affected; arrows are ignored for pointer users. |

## 5. Re-pin button

| | Behaviour |
|---|---|
| Label | "Re-pin cards" (stable; not a toggle, so no `aria-pressed`) |
| User action | Activate with click, tap, Enter or Space |
| Response | Every card receives a new bounded offset: translate within ±12 px on each axis and rotate within ±2°. Values are clamped in code, not only chosen in range. The board uses `overflow: hidden` with 24 px padding, so cards stay inside the board. |
| Overlap rule | The board sits below the header and filter bar, so no card overlaps the header or the List view control. |
| Status | `#status` (polite live region) reads "Cards re-pinned within the board." |
| Drag | None. Re-pin is the only spatial control. Drag is not part of the mockup. |
| Reduced motion | The new positions apply instantly (no transition). The behaviour is the same otherwise. |
| Keyboard | Reachable in the normal tab order before the board. |

## 6. List view toggle

| | Behaviour |
|---|---|
| Label | "List view" (stable) |
| Attribute | `aria-pressed="true"` on `#/work` and on every list-related page; `aria-pressed="false"` on `#/` |
| User action | Activate (click, tap, Enter, Space) |
| Response | Pinboard → `#/work` (pressed). List → `#/` (not pressed). On a detail page the toggle goes to the list and is shown as pressed. |
| Copies | The toggle also appears in the sticky bottom bar on phones (≤ 600 px). Both copies are kept in sync by one function. |
| Pressed style | Accent background with on-accent text, and bold weight, so the state is not shown by colour alone. |
| Keyboard | Standard button. Focus outline as above. |
| Reduced motion | No transition on the state change. |

## 7. Filter switch

| | Behaviour |
|---|---|
| Labels | "All (14)", "Design (4)", "AI (4)", "Project (6)" — counts come from the catalogue types. Labels do not change with state. |
| Attribute | Each button has `aria-pressed`. Exactly one is pressed (All by default). It sits in a group labelled "Filter by type". |
| Response | Re-renders the current pinboard or list. Non-matching cards and rows get `hidden`. Focus stays on the pressed filter button. |
| Status | Live region reads "Showing 4 projects: Design." |
| Hidden on | The detail page (the filter has no effect there). |
| Keyboard | Standard button. Arrow-key movement across the group is not required; each button is in the tab order. |

## 8. Reduce motion toggle

| | Behaviour |
|---|---|
| Label | "Reduce motion" (stable) |
| Attribute | `aria-pressed` reflects the effective state. |
| Initial state | `prefers-reduced-motion: reduce` **or** `navigator.connection.saveData === true` sets reduced motion. A stored visitor choice (`localStorage`, key `h2.reduceMotion`, read and written inside try/catch) overrides the default. If storage is blocked, the default applies. |
| Mechanism | `<html data-motion="reduce">` or `data-motion="full"`. CSS keys all motion off this attribute. |
| Effects when reduced | Card hover fade and re-pin transition are removed. Heoro frames are shown as a static grid (no reveal). Video remains click-to-play; no motion is added by the page. Pinned offsets stay (they are positions, not motion). |
| Keyboard | Standard toggle. |

## 9. Low-power (data saver) behaviour

- `navigator.connection.saveData === true` sets reduced motion by default (section 8).
- Videos never preload regardless of connection (`preload="none"`), so no extra bytes are fetched by the page.
- Thumbnails and detail stills use `loading="lazy"` and `decoding="async"`. Nothing is preloaded.
- The mockup does not detect bandwidth beyond `saveData`. Heavy originals (Photos/1/4.png about 18 MB; videos 20–91 MB) load only when their detail page is open and the image enters the viewport, or when a visitor presses play.

## 10. Project detail: video, click-to-play

| | Behaviour |
|---|---|
| Initial | A poster image (a real `Themenail/` or `Heoro/` still) and a button "Play video – {name}". No `<video>` element exists yet. |
| User action | Press the button (click, tap, Enter, Space) |
| Response | A `<video controls preload="none" playsinline>` is created with the poster and the MP4 source, then `play()` is called from the user gesture. Sound starts only because the visitor pressed play. |
| Autoplay | Never. |
| Failure | If `play()` is rejected or the element errors, the slot shows "The video could not start. Use the file link below." The text link "Open the video file" (`target="_blank" rel="noopener"`) always stays under the slot. |
| Reduced motion | Identical: the poster stays until the visitor presses play. Nothing starts on its own. |
| Keyboard | Button is in the tab order; once the video exists its native controls are focusable. |

## 11. AFK FOREVER frame scrub

| | Behaviour |
|---|---|
| Controls | A range input `min=1 max=12`, labelled "Frame". Previous frame and Next frame buttons are beside it, so touch users do not need to drag. |
| Frames | `AFK/1.png` to `AFK/12.png` (12 of the 49 frames in the catalogue list, chosen for weight; stated in the evaluation). |
| Output | The image changes to the selected frame. The image `alt` reads "AFK FOREVER frame n of 12". |
| Attributes | The range has `aria-valuetext="Frame n of 12"`. Previous and Next set `aria-disabled="true"` at the ends (they stay focusable, styled as disabled). |
| Keyboard | Range: Arrow keys move one frame, Page Up/Down and Home/End move by range default. Buttons: Enter or Space. |
| Touch | Tap Previous/Next, or move the slider. |
| Reduced motion | Scrub is user-controlled, so it works the same. The page adds no animation. |
| Still fallback | The poster from the video block sits above, and frame 1 is shown when the page opens. |

## 12. Heoro character reveal

| | Behaviour |
|---|---|
| Frames | `Heoro/1.jpg` to `Heoro/15.jpg` (unique, 1 to 15; the catalogue list repeats 12 and omits 13, and the disk has 13). |
| Full motion | Each frame has the class `reveal`. An IntersectionObserver (threshold 0.15) adds `is-in`, which fades the frame in once. The observer disconnects after each reveal. Without IntersectionObserver every frame is shown at once. |
| Reduced motion | The `reveal` class has no effect under `data-motion="reduce"`. All 15 frames show as a static grid. |
| Keyboard | No interaction is needed; frames are images with alt text, in document order. |
| Video | The Heoro video uses the same click-to-play block (section 10). |

## 13. Other project detail pages

- Video entries use click-to-play (section 10). Neopets Faeries Fragments does not embed its videos (the content-fit analysis keeps them out of the prototype).
- Stills are a plain grid of `figure` elements, `object-fit: contain`, with alt text "{name}, image n of N".
- AI Generated Art #1 shows the 11 images of `aiList1` (`AI/1/1.png` to `AI/1/11.png`), which `projects-data.js` wires as `projectAI1`. The audit note that `aiList1` is empty does not match the current data file (see `evaluation.md`, audit issues).
- Bay Preschool shows the audit flag: "The description may be pasted copy. Do not rely on it."
- Roles, years and clients read "placeholder – to be supplied by owner".
- No project detail page uses rotation, hover-only content, or a custom cursor.

## 14. Palette switch ("Night desk")

| | Behaviour |
|---|---|
| Label | "Night desk" (stable) |
| Attribute | `aria-pressed` |
| Response | Sets `data-palette="night"` on `<html>` (palette B). Off removes it (palette A, the default). |
| Storage | Not stored; the default returns on reload. |

## 15. Errors and missing media

- If an image fails, the figure keeps its box (`aspect-ratio`), so the layout does not move. The alt text still describes the content.
- If a video fails, the poster stays and the text file link stays (section 10).
- Unknown routes show the not-found view (section 1).

## 16. Acceptance checks for this spec

- Every project card is reachable by Tab, with arrows for movement and Enter to open.
- Every project detail is reachable in 2 interactions from the pinboard (card, then the page) on keyboard and on touch (one preview tap, one open tap).
- No interaction depends on hover, drag or a custom cursor.
- Every toggle keeps a stable label and updates `aria-pressed`.
- Motion can be switched off with the Reduce motion toggle, and the Heoro frames and card transitions stop.
