# Evaluation: Direction 03 (Minimalist Art Direction)

Scores are 1 (weak) to 5 (strong), against the eight criteria in `docs/03-minimalist-art-direction.md`. They are provisional: they come from reading the source, the computed contrast and the path checks. No browser render, no screenshot (no screenshot captured), no device or screen-reader test was run. Treat each score as a reasoned estimate until someone opens `mockup/index.html` and checks it.

## Scores

| # | Criterion | Score | Evidence | Limitation |
|---|---|---|---|---|
| 1 | Distinctiveness despite restraint | 3 | Fraunces display with a warm paper ground, one rust rule, and two palettes; type carries the identity | No render, so the distinctiveness is untested against real artwork. Warm off-white is close to many portfolio templates. |
| 2 | Artwork presentation quality | 4 | Detail pages show uncropped stacks (AI, Photo) and a lightbox that keeps each image's ratio; archive cards use 4/5 with cover | 4/5 crops landscape work on the archive. Not seen rendered. |
| 3 | Balance of video and static work | 3 | Video is framed with controls, `preload="none"`, and a caption; stills dominate the detail pages | Video is the weakest fit (see content-fit-analysis.md). AFK shows only 12 of 49 stills. Motion-led work gets less presentation than the static work. |
| 4 | Project-detail readability and storytelling | 3 | Meta table, catalogue descriptions, and notes that state what is missing | No narrative copy beyond catalogue descriptions. Roles, clients and years are absent from the catalogue and shown as placeholders, so the storytelling is thin by design. |
| 5 | Archive discoverability | 4 | Type chips with `aria-pressed`, search with diacritic folding (Kien matches Kiến), live "Showing N of 14" count, empty state with reset | Search covers only name and catalogue description. No sort. Fewer than 20 items, so filtering is enough. |
| 6 | Typography and hierarchy | 4 | Clear scale tokens (display to label), line-length limits (62ch, 42ch, 36ch), Vietnamese glyphs checked in both families | Web fonts are loaded from Google Fonts; fallback metrics differ, so headings may shift if the fonts fail. Not rendered. |
| 7 | Responsive quality and accessibility | 3 | Breakpoints at 860px and 520px; text contrast passes AA in both palettes; control boundaries pass 3:1; focus outline; skip link; reduced motion disables transitions; lightbox keyboard and focus return | No responsive or assistive-technology test. Section rules are below 3:1 (decorative by design). Lightbox focus return and skip link are read from code only. |
| 8 | Performance feasibility | 4 | Video is `preload="none"` with poster; images lazy-loaded; no build step, no framework; 159 asset references all resolve | Largest video is 87 MB (Neopets/2.mp4). Real load times were not measured. No image optimisation has been done; the source files are used as-is. |

**Overall:** the mockup meets the brief's structure (home, listing, filters, empty state, image-led detail, motion-led detail, lightbox, theme, responsive rules). The weakest areas are the video balance and the storytelling, both of which depend on owner copy and video handling that the catalogue does not provide.

## Font choice: Fraunces

Fraunces is kept, and the choice is a deliberate one. It is on the design hook's overused-font list, so the reason is stated here rather than assumed. It is used only for display and headings. Its variable optical-size axis (opsz 9–144, loaded in the Google Fonts request) gives a warm, soft serif at large sizes that suits the paper ground. Vietnamese coverage was verified on the font file. Swapping to a different display face would need a new glyph check, which has not been run, so this stays as a flagged risk rather than an unverified replacement.

## Catalogue data issues

These come from `creative-research/00-shared-content-audit.md` (issues 1–7) and from this session's checks (issues 8–12).

From the audit:
1. (Corrected: not an issue.) `aiList1` in `projects-data.js` lists `AI/1/1.png` to `11.png` and is wired as `projectAI1`. The earlier audit said it was empty; that was wrong, and the audit has been fixed.
2. `heoroList` repeats `Heoro/12.jpg` and skips `13.jpg`. The mockup uses 1–15, unique.
3. Extension mismatch: KienTre, BayPreschool and Wedding use `.JPG` or `.png` in the data, but `.jpg` on disk. The mockup uses on-disk names.
4. `Wedding/` has jpg and png files for 2–4; the data lists only jpg 1–4.
5. Video sizes run from 4.8 MB to 87 MB (Neopets/2.mp4). Handled with `preload="none"` and a poster.
6. Roles, clients, years and tools are not in the catalogue. Shown as placeholders.
7. Vietnamese diacritic names (TỪ TỪ, Kiến Trẻ) must render. Checked against font cmap tables.

Found in this session:
8. `AI_2.png` is on disk but not in the data list. Not shown in the mockup.
9. Bay Preschool's description looks copy-pasted, so the mockup carries a flag note. The description is shown verbatim and not relied on.
10. Heoro and TỪ TỪ share the same description, "Video animation storytelling through art.". Shown verbatim; the duplicate is a catalogue issue for the owner to resolve.
11. Kiến Trẻ has on-disk extension variants (`2-min.png`, `6-min.png`, `10-min.JPG`) against `-min.jpg` in the data. The mockup maps to the names that exist.
12. Photo Project #1 maps `Photos/1/4.jpg` to `Photos/1/4.png`. Mapping is recorded in the data file, so the mockup follows it.

Path check: 14 projects, 159 references, 0 missing (scratchpad `pathcheck.js`).

## Tooling checks

- `node --check mockup/js/app.js`: passes.
- Contrast: computed by script (scratchpad `contrast.js`); values in visual-system.md.
- Impeccable hook: flagged `mockup/index.html` line 36 `[broken-image]` on `#lb-img`. Triage: false positive. The `src` is set at runtime when a lightbox opens, and the empty `alt` is intentional for a decorative-then-captioned image. No change made, and no ignore rule added (would need user approval).
- Impeccable hook on `style.css`: no deterministic issues.

## What could not be done

- No screenshots. No browser or device render. No screen-reader test.
- Font licence (Fraunces and Be Vietnam Pro) believed OFL; not verified against publisher pages.
- External Google Fonts cannot be checked by the path script.
- Roles, clients, years and owner copy are not in the catalogue. All are placeholders.
- Reference verification is partial: Pentagram gave structure only; Experimental Jetset, commarts.com, itsnicethat and framer laura-valls were not usable. See references.md.

## Open questions for the owner

1. Font licensing: confirm OFL terms and whether to self-host.
2. Light or dark as the default. The mockup ships light; the owner has not stated a preference.
3. Real roles, clients and years, and owner copy for the identity, about and contact pages.
4. Whether `AI_2.png` should be added to `aiList1`; it is on disk but not in the data list.
5. Whether the type labels (design, AI, project) should be revised; the listing says they are under review.
6. How to handle the video balance: whether AFK should show more stills and whether the Neopets video should be compressed.
