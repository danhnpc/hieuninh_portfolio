# Evaluation – Direction 01 (Cinematic Editorial)

Plan task 8. Scores are 1 (weak) to 5 (strong) against the eight criteria in `docs/01-cinematic-editorial.md`.

**Status of this evaluation.** No browser run was recorded for the mockup, and **no screenshot was captured** at 1440 or 390. Every score below rests on static evidence: reading `mockup/index.html`, `styles.css` and `app.js`, `node --check` on the JS, a script that checks every catalogue asset path, script-computed contrast ratios, and file sizes measured on disk. Where a score depends on something only a browser would show, the score is capped and the gap is named.

## Checks run

| Check | Result |
|---|---|
| `node --check mockup/app.js` | Pass |
| Every catalogue asset path in `PROJECTS` (`check-assets.mjs`, which evaluates the real array) | 14 projects, 120 unique references, 0 missing |
| Local references in `index.html` (`styles.css`, `app.js`) | Exist |
| Contrast ratios (`contrast.mjs`, `extra.mjs`) | Computed by script; see `visual-system.md` §2 |
| Vietnamese glyph coverage of the fonts (Google Fonts raw CSS) | Checked at CSS declaration level; see `visual-system.md` §3 |
| File sizes of videos and stills (`stat` on disk, this evaluation) | Measured; see criterion 8 |
| Browser render at 1440 and 390 | **Not run. No screenshot captured.** |
| Keyboard-only walk through listing and lightbox | **Not run.** Read from code only. |
| Licence check for DM Serif Display and Be Vietnam Pro | **Not verified.** See Limitations. |

## Scores

| # | Criterion | Score | Basis |
|---|---|---|---|
| 1 | Visual distinctiveness | 3 | The concept is clear and different from the other directions: a paper base with dark screening surfaces for motion-led work, and large serif statements (`.hero-title` at 120/108 px). No render exists, so the look cannot be judged against the others. |
| 2 | Fit with verified catalogue | 3 | All 14 projects are in `PROJECTS` with catalogue names and copy. All 120 asset references exist. Scored down because the copy was typed from the audit and read back, not diffed by script, and because of data issues D-1 to D-13 (below). Bay Preschool copy is flagged, not relied on. |
| 3 | Balance of video and non-video work | 3 | The catalogue is 11 of 14 video (`content-fit-analysis.md`). The home Featured Works show two video (AFK FOREVER, Heoro) and two still-led (AI Generated Art #1, Photo Project #1), so the home is balanced. The listing is not: the catalogue itself is video-heavy, and the layout does not add weight to the three still-only projects. |
| 4 | Project-detail storytelling | 2 | Two distinct detail layouts exist: motion-led (poster, play button, dark surface) and image-led (uncropped stills, one per row). The storytelling itself is thin. Role, client, year and credits are placeholders, and the only narrative is the one-line catalogue copy. The layout cannot tell a story the owner has not supplied. |
| 5 | Homepage clarity and navigation | 3 | Four primary nav items, a skip link to `#app`, and four Featured panels linking to `#/work/<slug>`. Route focus and scroll behaviour are defined (`route()`). Clarity cannot be judged until the hero title is supplied, because it is a placeholder ("Hero title – placeholder, to be supplied by owner"). The brand is also a placeholder. |
| 6 | Responsive quality | 2 | Mobile is re-composed in a `max-width: 700px` block: stacked hero (52/50 px), one-column Featured and archive, two-column listing grid, one-column stills and facts. This is design intent in CSS only. Not measured: chip tap targets (about 34 px tall by CSS, against 44 px), horizontal scroll at 390 px, and whether the header wraps cleanly. |
| 7 | Motion quality and accessibility | 4 | Static evidence is strong: no `<video>` in the DOM until a play click; `preload="none"` and a poster; `play()` called from the click; no autoplay anywhere; `prefers-reduced-motion` sets all durations to 0 ms and removes the tile transform while keeping hover colour and outline; native `<dialog>` with Esc, arrow keys and focus return; `loading="lazy"` on images; alt text is empty where the title sits beside the tile. Scored down because the keyboard walk and screen-reader check were not run. |
| 8 | Performance feasibility | 3 | See the measurements below. The click-to-play design keeps video off page load, but the first play of a large file is heavy, and the image-led detail page inlines full-size stills. |

**Average (static evidence only): 2.9.** This is a snapshot, not a verdict. It should be re-scored after a browser run at 1440 and 390.

## Performance measurements (criterion 8)

Measured on disk, 2026-12-13:

| Asset | Size | Role in mockup |
|---|---|---|
| `Neopets/2.mp4` | 86.8 MB | Largest video. Loaded only on play. |
| `Video/wedding.mp4` | 53.6 MB | Video, loaded only on play. |
| `Video/tutu.mp4` | 48.2 MB | Video, loaded only on play. |
| `Horse/1.mp4` | 43.5 MB | Video, loaded only on play. |
| `Video/heoro.mp4` | 40.5 MB | Heoro video, loaded only on play. |
| All videos in `Video/`, `Neopets/`, `COD/`, `Horse/` | 515 MB total | None loaded on page load. |
| `Themenail/afk_forever.png` | 1.3 MB | AFK FOREVER poster, and the Featured thumbnail. |
| `Themenail/ai-project-1.png` | 2.1 MB | AI Generated Art #1 thumbnail. Large for a thumbnail. |
| `Heoro/1.jpg` | 193 KB | Heoro thumbnail. |
| `Themenail/photo-1.jpg` | 143 KB | Photo Project #1 thumbnail. |
| `Photos/1/9.jpg` | 7.8 MB | Largest still measured. |
| `AI/1/*.png` (stills 2 to 11) | 3.7 to 5.1 MB each | Image-led detail stills. |

Risks, in order of weight:

1. The image-led detail page (AI Generated Art #1) renders each still at full size in the page, with `loading="lazy"`. Scrolling that page downloads several 3.7 to 5.1 MB PNGs. The lightbox sets `src` only on open, but the inline stills are the same full files. Thumbnails or resized copies would fix this, but they are not in the asset folder and creating them is outside this direction.
2. The first play of Neopets/2.mp4 (86.8 MB) is heavy on a mobile connection. Click-to-play is the mitigation. The page should say the file size before play. It does not yet.
3. Thumbnails `Themenail/ai-project-1.png` (2.1 MB) and `Themenail/afk_forever.png` (1.3 MB) are large for grid use.
4. Google Fonts is loaded from a CDN. If it fails, the fallback stacks apply (`interaction-notes.md` §11).

Not measured: total page weight on load, LCP, CLS, and Lighthouse. These need a browser run.

## Data issues carried from the content audit

From `content-fit-analysis.md` (discrepancies D-1 to D-13). Each one either limits what the mockup can show or was handled in `app.js`:

- D-1: withdrawn. `aiList1` in `projects-data.js` is populated (11 files, wired as `projectAI1`); the audit was wrong. No action needed.
- D-2: `AI_2.png` exists only at `Themenail/AI_2.png`, not beside `AI/`. It is on disk but not in the data list. Handled: the mockup does not use it.
- D-3: `heoroList` repeats `Heoro/12.jpg` and skips 13. Handled: the mockup uses the files that exist, but the repeat is not in the owner's list.
- D-4: case and extension mismatches (`KienTre.JPG` against `.jpg`, `10-min.JPG`, `2-min.png`, `6-min.png`). Handled: on-disk names are used.
- D-5: `project logo 1.png` is missing. Not used.
- D-6: Wedding `.png` duplicates for 2 to 4. Not de-duplicated; the owner should choose.
- D-7: `adidas.jpg`, `nike.jpg`, `photo-2.jpg` and `map_effect.mp4` are on disk but not in the catalogue. Not shown.
- D-8: Bay Preschool copy is flagged in the audit. The mockup shows a note and does not rely on the copy.
- D-9: `BayPreschool/4.jpg` is on disk but not catalogued. Not shown.
- D-10: TỪ TỪ and Heoro share an identical description. Shown as catalogue copy; flagged here.
- D-11: non-catalogue facts (role, client, year, credits) are absent. Shown as "placeholder – to be supplied by owner".
- D-12: oversized media (see Performance above).
- D-13: Vietnamese diacritics. See the glyph status below.

## Font licence and Vietnamese glyph status

- **Licence: not verified.** The Google Fonts and Fontshare specimen pages did not give licence terms in the fetch. DM Serif Display and Be Vietnam Pro are both expected to be under the SIL Open Font License, but that was not confirmed from a source in this session and must not be stated as verified. The owner should confirm before shipping.
- **Vietnamese glyph coverage: declaration level only.** Be Vietnam Pro declares a Vietnamese subset covering U+1EA0 to U+1EF9. DM Serif Display declares only latin-ext and latin, so it lacks U+1EA0 to U+1EF1. In TỪ TỪ, the Ừ and ừ glyphs therefore fall back to the next font in the stack. Mitigation: Vietnamese titles use Be Vietnam Pro through `.vi`, so the glyphs do not fall back. The rendering was not seen in a browser. The check is what the CSS declares, not what a browser draws.

## Limitations

1. No browser render. No screenshot captured at 1440 or 390. No keyboard walk.
2. The hero title, brand and all role, client, year and credit fields are placeholders by design. Storytelling and clarity depend on owner copy.
3. Catalogue copy was not script-diffed against the audit. It was typed in and read back.
4. Reference verification is partial. Naked City Films `about` and House of Yellow Awwwards pages are "not verified" (search snippet only), as recorded in `references.md`. No screenshot was captured for any reference.
5. Motion and reference claims in `moodboard/index.md` rest on Codrops write-ups and studio pages that were fetched. Maria Vasilyeva's toggle defaults were not checked and are not claimed.
6. Font licence not verified (see above).
7. Video files are large and the image-led detail loads full-size stills (Performance).

## Recommendation for next step

1. Run a browser pass at 1440 and 390 with chrome-devtools. Capture screenshots, measure chip tap targets and horizontal scroll at 390, and look at Be Vietnam Pro rendering on TỪ TỪ. Then re-score criteria 1, 5, 6 and 8.
2. Ask the owner for a hero title, role, client, year and credit copy, and a licence decision on the two fonts.
3. Decide whether resized still and thumbnail copies are wanted for the image-led detail page. This is an owner or asset decision, not a mockup change.
