# Evaluation - Direction 04 Contemporary Creative Archive

Scores are 1 (weak) to 5 (strong). The evidence column says what was actually checked. Browser-rendered checks were NOT possible: the chrome-devtools session could not connect (no Chrome on port 9222), so **no screenshot captured** and no visual, console or responsive rendering test was run. Scores that depend on rendering are capped and marked.

Evidence used:
- `node --check` on `mockup/js/app.js`: passed.
- Node harness (scratchpad `check-mockup.js`) rendering 17 routes (`#/`, `#/archive`, 15 `#/work/<slug>` including one unknown slug) against a stub DOM. Checked every generated local src/href against disk, every name and description against `projects-data.js`, and every img for a src.
- Static reading of `mockup/index.html`, `css/style.css`, `js/app.js`.

| # | Criterion | Score | Evidence | Limitations |
|---|---|---|---|---|
| 1 | Content adaptability | 4 | All 14 catalogue projects render on the archive (14 cards). 3 detail patterns (A video, B gallery, C photo) plus a catalogue-only fallback for projects without a pattern (TỪ TỪ rendered the fallback). Unknown slug renders "Not found". | Only 3 patterns. Wedding and Kiến Trẻ medium still unconfirmed. Detail pages for Neopets and COD/Horse are listing-only. |
| 2 | Cohesion | 3 | One token set (paper, ink, line, accent, dark) used across home, archive and detail. Same header band and captions in the detail-patterns spec. | Visual cohesion not seen in a rendered page. Palette contrast not measured. |
| 3 | Archive and filtering quality | 4 | Filter buttons, order select (catalogue, A-Z, category), Grid/Index toggle, note line. Card counts verified by harness (14 archive, 9 on home). Sizes 5 feature, 7 standard, 2 compact. | Filter and sort interaction were not clicked in a browser. Mixed-size grid can leave gaps; "max one Feature per row" is not enforced by CSS. |
| 4 | Storytelling | 3 | Each detail page follows header, media, frames or gallery, info, prev/next. Video is preload="none" with poster, no autoplay. | Owner has not supplied roles, clients, years or credits; these are placeholders. Narrative copy is catalogue text only. |
| 5 | Featured vs catalogue distinction | 3 | Feature (span 6), Standard (span 4), Compact (span 3) on a 12-column grid; home uses featured row. | Size assignments are a judgement, not from data. Rule relies on DOM order, not a checked layout. |
| 6 | Responsive behaviour | 2 (capped) | Breakpoints 1023, 767 and 390 px are in CSS; grid collapses to 2 columns on mobile. | **Not rendered at any width.** No 390 px screenshot. Score capped until a browser check runs. |
| 7 | Accessibility and interaction clarity | 3 | 3px `:focus-visible` outline; `aria-pressed` on toggles; dialog with `role="dialog"` and `aria-modal`; Escape and arrow keys; focus trap and focus restore written; reduced-motion block disables animation. Info is not hover-only. | Lightbox focus trap not tested in a browser. Contrast ratios not measured (no hand estimates used). Vietnamese glyph coverage in the system font not checked. |
| 8 | Maintainability and feasibility | 4 | Data-driven: one `PROJECTS` entry per project; new project needs one entry (see `detail-patterns.md`). No build step, no fetch, runs from file://. | Hand-written DOM strings, no templating. Assets are referenced by path; a rename on disk breaks the entry silently (the harness is the only guard). |

Overall: the structure and data handling are sound and verified by harness. The visual and interaction quality is unproven because no browser run was possible.

## Data issues (also in content-fit-analysis.md)

1. Heoro catalogue list repeats 12.jpg and skips 13.jpg. Mockup uses disk files 1-15.
2. Kiến Trẻ: data path `Themenail/KienTre.JPG`, disk file `KienTre.jpg`. Mockup uses the disk name.
3. AI Generated Art #1: `aiList1` is populated with AI/1/1–11.png and wired as `projectAI1`. `AI_2.png` is on disk but not in the data list. (An earlier audit wrongly said the list was empty.)
4. Curly apostrophes (U+2019) in Neopets, Call of Duty and Wedding Days descriptions. Kept verbatim.
5. Photo Project #1 description has a trailing space. Trimmed in the mockup.
6. Wedding and Kiến Trẻ medium to confirm.
7. Call of Duty: the catalogue path `Themenail/cod.jpg` is real. The mockup's `cod-TEST-BROKEN.jpg` is a deliberate broken path to exercise the fallback; it is the only path that does not resolve on disk.
8. Photos/1 extensions were assumed (jpg/png); the harness confirmed each generated path exists on disk.

## Not done / open

- No screenshot captured (desktop or 390 px).
- No browser console check (the onerror fallback for COD is expected to fire but was not observed).
- Vietnamese glyph coverage of the system font stack: to confirm.
- Contrast ratios: not measured.
- Lightbox behaviour in a live browser: not tested.
- Reference pages Au-rel.io (article only) and Dondre Green (partial) were not verified live; see `references.md`.
