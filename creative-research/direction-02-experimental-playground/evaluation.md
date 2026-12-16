# Evaluation — Direction 02 (Experimental Digital Playground), V1 Pinboard mockup

**Status:** Provisional. Scores come from code reading, asset checks and `node --check`. No browser render was possible (Chrome DevTools endpoint on port 9222 unreachable), so no screenshot exists and no desktop or phone layout was observed. Re-score after a browser pass at 1440 px and 390 px.

Evidence files: `mockup/index.html`, `mockup/css/styles.css`, `mockup/js/app.js`, `interaction-spec.md`, `content-fit-analysis.md`, `visual-system.md`, `moodboard/index.md`, `references.md`.

## Checks run

- `node --check mockup/js/app.js`: passes.
- Asset grep: all 118 media paths built in `app.js` (through the `../../../Editable%20Portfolio%20Website_files/` prefix, URL-decoded) exist on disk. Local `css/styles.css` and `js/app.js` exist. No external `http` URLs in the JS. The only `url(` text in CSS is a comment.
- `project logo 1.png` is not referenced anywhere in the mockup.
- Heoro uses `seq('Heoro/', 1, 15, '.jpg')`: unique frames 1–15, not the duplicated `12.jpg` or missing `13.jpg` in the data file.
- Wedding uses the `.jpg` files only; the Wedding PNGs on disk are unused.

## Scores (1 = poor, 5 = strong), provisional

| # | Criterion (brief section 9) | Score | Evidence |
|---|---|---|---|
| 1 | Distinctiveness and memorability | 4 | Pinboard grid with bounded tilt (±2°, ±12 px, clamped in code), pinned caption tab on fine-pointer desktop, paper and "Night desk" palettes. The idea is clear, but the surface is still a grid of cards, so it is quieter than the references. |
| 2 | Discoverability of projects | 4 | All 14 cards show their name at rest; the caption is never the only route. Filter (All 14, Design 4, AI 4, Project 6), List view, and phone bottom bar with "Browse all". Score held back only because the tilt and the caption tab are not yet seen rendered. |
| 3 | Fit with the verified catalogue | 3 | Only two projects get interactive detail treatment (AFK FOREVER frame scrub, Heoro reveal). Twelve are quiet by design. Non-catalogue copy is labelled "placeholder – to be supplied by owner". Several catalogue issues remain (see section 5). |
| 4 | Quality of touch and keyboard interaction | 4 | Roving tabindex with arrows, Home and End; Enter opens. Coarse-pointer first tap previews, second tap opens; keyboard Enter navigates at once (`detail === 0`). Toggles follow the APG pattern. Not tested on a touch device. |
| 5 | Project-detail clarity | 4 | Conventional detail page for all 14: title, type, meta, video click-to-play with poster, stills, and visible "Back to work list" and "Back to pinboard" links. AFK frame scrub has `aria-valuetext` and disabled ends. |
| 6 | Responsive behaviour | 3 | CSS breakpoints exist: 1-column board under 600 px, bottom bar at 600 px, pinned caption at 1024 px and above only on fine pointers. Not rendered, so overflow and touch-target sizes are unverified. |
| 7 | Accessibility and reduced-motion support | 4 | Reduce-motion toggle with `aria-pressed`, stored in `h2.reduceMotion` with try/catch, default from `prefers-reduced-motion` and `saveData`. `data-motion="reduce"` removes transitions and animation. 3 px focus outline. Contrast ratios for palette A and B were computed in `visual-system.md`. Not verified with a screen reader. |
| 8 | Performance feasibility | 3 | No WebGL, no canvas, no autoplay. Videos use `preload="none"` with posters; images use lazy loading and async decode. Asset weight is still heavy: videos 5–91 MB, Photos/1/4.png about 18 MB, Photos/1/9.jpg about 7.6 MB. Not measured in a browser. |

Overall reading: the concept is credible for the playful projects (AFK FOREVER, Heoro) and keeps content reachable. Its weakest point is fit for the restrained projects, and its strongest point is access. A novel interaction does not offset poor access, and access is the stronger part here.

## Poor-fit projects

The brief asks for a plain statement where the direction does not suit the work. This direction is a **poor fit** for:

- **PMSG**: interior, supervision and construction work. A playful treatment would mismatch the tone.
- **Wedding Days**: "elegant design" tone; restraint is the content.
- **Kiến Trẻ**: classroom photography; needs calm presentation and a Vietnamese title that must render correctly (not verified).
- **Photo Project #1**: photographs must stay uncropped and accurate; the lazy, heavy gallery is the only fit, with no decorative masking.

These four stay on the board for consistency, but they gain nothing from the concept.

## Limitations

1. **No browser render.** Chrome was unreachable, so layout, focus order, overflow and console errors are not confirmed. All scores are provisional until the 1440 px and 390 px pass is done.
2. **No device testing.** Touch behaviour and tap targets are not tested on a real phone.
3. **No reference screenshots or recordings.** `references.md` records URLs and observed behaviour from fetched pages only. The brief asks for interaction captures, which were not taken.
4. **Vietnamese rendering unverified.** Diacritics in TỪ TỪ and Kiến Trẻ use system fonts (Georgia, Segoe UI); the data is correct Unicode, but the glyphs have not been seen rendered.
5. **Heavy media.** Videos are 5–91 MB and not compressed for the prototype. Opening a detail page does not load videos, but a visitor pressing play downloads the whole file.
6. **No verified mobile-first keyboard-accessible reference.** The reference set has no example of this pattern, so the phone behaviour is a proposal, not a verified precedent.
7. **Lusion reference is partly verified.** Only the Codrops studio profile was fetched, not the live site.

## Audit and data issues

These come from `projects-data.js` and the shared audit. The mockup works around each one as noted; the source files are not edited.

1. **Audit says `aiList1` is empty; the data file populates it.** Audit lines 16 and 31 are stale. `projects-data.js` lines 147–164 define 11 entries and wire them as `projectAI1`. The mockup shows `AI/1/1.png`–`AI/1/11.png`. The audit needs updating.
2. **Heoro list problems.** The data repeats `12.jpg` and has no `13.jpg`. Disk has 1–15. The mockup uses 1–15.
3. **Case and extension mismatches.** KienTre and BayPreschool entries use `.JPG` where disk has `.jpg`. The Kiến Trẻ poster is `KienTre.JPG` in data, `KienTre.jpg` on disk. `10-min.JPG` on disk is used as-is. The mockup uses disk names.
4. **Unused Wedding PNGs.** `Wedding/2–4.png` exist on disk but are not in the data list. Not used.
5. **Large media.** Photos/1/4.png about 18 MB; Photos/1/9.jpg about 7.6 MB; Photos/1/5 and 6 about 2.9 MB each; videos 5–91 MB. All videos use `preload="none"` with posters.
6. **Non-catalogue facts.** Roles, years, clients and tools are not in the catalogue. Shown as "placeholder – to be supplied by owner".
7. **Diacritics unverified.** Data is correct Unicode. Rendering is untested (limitation 4).
8. **Missing logo.** `project logo 1.png` is referenced for Kiến Trẻ but is not on disk. The mockup does not use it (grep confirmed).
9. **Copy-paste descriptions.** Heoro and TỪ TỪ FINAL ANIMATION share the description "Video animation storytelling through art." Bay Preschool's description is the audit's copy-paste flag; the mockup shows the flag and does not rely on the copy.

Also noted: Photo Project #1's description has a trailing space in the data. The mockup does not trim it, so the space is carried into the rendered text. Harmless, but it should be cleaned in the source.

## Unused on disk

`Video/map_effect.mp4`, `Themenail/adidas.jpg`, `Themenail/nike.jpg`, `Themenail/photo-2.jpg`, `Themenail/AI_2.png`, and the extra Photos files. These are not in the catalogue list and are not used.

## Recommended next steps

1. Run a browser pass at 1440 px and 390 px. Save screenshots inside the direction folder and check the console for errors.
2. Test keyboard-only navigation from the pinboard to a detail page and back.
3. Confirm Vietnamese glyphs on Windows.
4. Ask the owner to update the audit for `aiList1` and the Heoro, case and copy-paste issues.
5. Consider compressed previews for the largest photo and video assets before any real build.
