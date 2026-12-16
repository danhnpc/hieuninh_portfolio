# Test log: Direction 01 V2 prototype

Date of run: 2026-12-13. Machine: Windows 11. Browser: real Microsoft Edge (Chromium), driven over the DevTools Protocol (chrome-devtools MCP for early visual review, then a small Node CDP script against a headless Edge instance). Pages opened from `file://` with no server. This is real-browser testing, not jsdom. Edge was the only engine tested; Firefox and Safari were not.

Scope note: after a scope change, only AFK FOREVER, Heoro and AI Generated Art #1 are built as detail pages; the other 11 projects are thumbnail-only samples. Tests below reflect the final scope.

## Static checks

| Check | Result |
|---|---|
| `node --check js/data.js js/reveal.js js/app.js` | All pass (re-run after the last edit) |
| Every asset path referenced by `data.js` (avatar, 6 tool icons, 14 thumbnails, all images, 6 videos, posters, CV pdf) exists on disk, resolved through `../../../Editable%20Portfolio%20Website_files/` | 165 paths checked, 0 missing |
| Font files referenced from `fonts/fonts.css` | 24 of 24 exist |
| Broken images in rendered DOM per route and width | None with a real src. Two empty-src helper images (hover-preview float and lightbox) report `naturalWidth 0` by design |
| Horizontal overflow (`scrollWidth - clientWidth`) at 1440, 768, 390 on home, archive, AFK, AI, Heoro, storyboard | 0 on all 18 combinations |
| Console errors/warnings/exceptions during all route loads and interactions below | None captured (Runtime exceptions, console, Log domain) |
| Files written outside the V2 direction folder | None. V1 `index.html`, `Editable Portfolio Website_files/`, `docs/` and old direction folders were not touched |

## Interaction tests (executed in the browser)

| # | Test | Method | Result |
|---|---|---|---|
| 1 | Reveal stages 1 to 5 advance with scroll (desktop 1440x900) | Scrolled the 400vh track to 0, .18, .40, .62, .95 and read `data-stage` | 1, 2, 3, 4, 5 as expected; screenshots saved |
| 2 | Design callout auto-opens at stage 4 | Read `.mk.open` | `design` |
| 3 | Callout open by real mouse click | CDP mouse click on the AI dot | AI opened, `aria-expanded="true"` |
| 4 | Esc closes callout and returns focus | CDP key event | closed, focus on the label button |
| 5 | Click-away closes callout | Opened Video, clicked empty stage | closed |
| 6 | Mobile reveal (390x844, touch emulation, DPR 2) | Same scroll steps | stages 1 to 5, layout `m` |
| 7 | Mobile chip opens bottom sheet | Real tap on AI chip | sheet shows AI text and link; chip height 44px |
| 8 | Skip link | Present from stage 1; clicked | navigates to `#/works`, scrolls to Selected Works |
| 9 | Archive filters | Clicked chips: AI (4), AI + Stills (1), Photography + Has video (0, empty state shown), Reset (14), Design (4) | Counts and `aria-pressed` correct, live count text updates |
| 10 | Archive: only built projects are links | Counted `a.card` vs `.card` | 3 links of 14 cards; 11 labelled "Sample only, no detail in prototype" |
| 11 | Sample route `#/work/cupid` | Loaded | Shows the scope notice and a back link |
| 12 | AFK video player | Pressed play via the control | preload `none`, muted true, autoplay false, poster set; after 3 s: playing, time 00:02 / 00:48, readyState 4; scrub to 25 s worked; mute toggled (label updates); pause worked |
| 13 | Heoro video player | Same | preload none, muted, no autoplay, poster; plays (t about 2 s), pauses |
| 14 | AFK frame viewer | Next twice (Frame 03 / 49), clicked filmstrip item 10 | counter and `aria-current` updated |
| 15 | AFK lightbox | Focused the large frame, Enter | opens, focus on close button; Right x2 gives "03 / 49"; 5 Tab presses stayed inside the dialog; Esc closes; focus returned to the frame button |
| 16 | Heoro lightbox | Focused tile 5, Enter, Right, Esc | "05 / 15", then "06 / 15"; closes; focus returns to the tile; `main` not inert after close |
| 17 | AI plate viewer | Visual review plus selecting plate 2 | counter "Plate 02 / 11", thumbnail state updates |
| 18 | Prev/next | Read Heoro links | Previous AFK FOREVER (01), next AI Generated Art #1 (03) |
| 19 | Reduced motion toggle | Clicked nav button on home | `html.rm`, stage 5 immediately, reveal height equals one screen, `aria-pressed=true` |
| 20 | Reduced motion media query | Emulated `prefers-reduced-motion: reduce`, reloaded | `html.rm` set, stage 5, no scroll track |
| 21 | Mobile menu | Opened, Esc | dialog opens with focus on Close; Esc closes |
| 22 | Storyboard route | Loaded at 1440, 768, 390 | 5 desktop and 5 mobile frames render; no overflow |

## Evidence (`evidence/`)

- Full-page: `{home,archive,afk-forever,ai-generated-art-1,heoro,reveal-states}-{1440,768,390}-full.png` (18 files; viewport 1440x900, 768x1024, 390x844 touch).
- Reveal states: `reveal-1-quiet`, `reveal-2-portrait`, `reveal-3-name`, `reveal-4-points`, `reveal-5-settled` at 1440 and 390 (viewport captures).
- Callouts: `reveal-callout-ai-1440.png`, `reveal-callout-video-1440.png`, `reveal-chip-sheet-390.png`.
- Lightbox: `lightbox-afk-1440.png`, `lightbox-heoro-1440.png`. Reduced motion: `reduced-motion-1440.png`. Menu: `mobile-menu-390.png`.

## Bugs found and fixed during testing

- Open callouts overlapped the corner caption (AI) and the Skip link (Video): widened cards to two-line copy, hid corner captions when a lower callout is open. Left-hand cards were briefly clipped at the viewport edge by the wider width; corrected with a narrower left width.
- Home index thumbnails at 768 and 390 rendered about 1000 px tall (the HTML `height` attribute overrode the 16:10 crop), making the page 30,000 px tall. Fixed in CSS and re-verified (index list 1,168 px).
- Archive heading wrapped awkwardly; set an explicit break.
- Programmatic-focus targets showed a focus ring; removed for non-interactive targets only.
- Earlier test harness issue: a CDP `Enter` key needed a `text` payload to activate a focused button; harness fixed, not an app bug.

## Not tested or not verified

- Video keyboard shortcuts (k, m, f) and fullscreen button were not exercised; only play, pause, scrub and mute were. Fullscreen needs a user gesture in a real window.
- No screen reader (NVDA/VoiceOver) pass; ARIA roles and live regions were inspected in code and DOM only. No automated axe/Lighthouse audit was run.
- Not tested on real touch hardware, Safari, Firefox, or with a slow network. Mobile was emulated in Edge (390 wide, touch on).
- Full-page screenshots of the home page capture the sticky 400vh reveal at stage 1, so the track appears as a dark block; the viewport reveal screenshots are the evidence for the stages.
- Storyboard desktop frames at small size show callout copy tiny and the top callouts touching the frame top.
- Heavy media: AI PNGs total about 42 MB and the AFK video 19.6 MB (not preloaded). No performance budget measured.
- A shared browser was used by other agents earlier in the session, which caused spurious clicks in one early tab; final tests ran in a separate headless instance.
