# Content fit analysis – Direction 01 (Cinematic Editorial)

Source of truth: `creative-research/00-shared-content-audit.md` (14 catalogue projects), checked against `Editable Portfolio Website_files/js/projects-data.js` and the files on disk. "On disk" means confirmed with `ls` in this session. Asset root from the mockup: `../../../Editable%20Portfolio%20Website_files/`.

Direction 01 is motion-led: a light paper base, with a dark "screening" surface on motion-led detail pages. Video is shown only on explicit click. Still-led work is given equal weight on the listing and in its own detail page.

## 1. Catalogue fit (14 projects)

Video files are sizes in decimal MB as recorded in the disk check. Stills are counts on disk.

| # | Project (catalogue title, verbatim) | Category | Media on disk | D01 role | Fit | Notes |
|---|---|---|---|---|---|---|
| 1 | AFK FOREVER - FINAL AR BOOK | design | `Video/ARK.mp4` (20.5 MB); `AFK/1–49.png` | Motion-led detail (representative) | Strong | Poster `Themenail/afk_forever.png`; mockup uses `AFK/1–12.png` as the still sequence. |
| 2 | Cupid MV Lyrics | design | `Video/cupid.mp4` (28.3 MB); `Cupid/1–17.jpg` | Motion-led listing item (representative) | Strong | Video plus 17 stills. Thumbnail `Themenail/Cupid.jpg`. |
| 3 | TỪ TỪ FINAL ANIMATION | design | `Video/tutu.mp4` (50.6 MB) only | Motion-led listing item; video-only | Good with notes | No stills. Poster `Themenail/tutu.png`. The title needs Vietnamese glyphs (see §3). Largest video in the set. |
| 4 | Heoro | design | `Video/heoro.mp4` (42.4 MB); `Heoro/1–15.jpg` | Motion-led detail (representative) | Good with notes | Catalogue list repeats `Heoro/12.jpg` and skips `13.jpg` (see D-3). Mockup uses the disk sequence 1–15. |
| 5 | AI Generated Art #1 | AI | `AI/1/1–11.png` (2.5–4.9 MB each); no video | Image-led detail (representative) | Strong | `aiList1` in the data layer lists all 11 files (wired as `projectAI1`). See D-1 (withdrawn). Image-led detail gives the still-balance the direction needs. |
| 6 | Neopets Faeries Fragments | AI | `Neopets/1.mp4` (43.9 MB), `2.mp4` (91 MB), `3.mp4` (22 MB); `Neopets/4.jpg`, `5.jpg` | Mixed; representative | Good with notes | Three videos, all heavy. Mockup uses the two stills only as the non-video view. |
| 7 | Call of Duty | AI | `COD/2.mp4` (20.3 MB); `COD/1.jpg` | Listing item | Good | Thumbnail `Themenail/cod.jpg`. |
| 8 | Horse Racing Solitaire | AI | `Horse/1.mp4` (45.6 MB); `Horse/2.jpg` | Listing item | Good with notes | One heavy video (45.6 MB). |
| 9 | PMSG | project | `Video/pmsg.mp4` (27.6 MB) only | Listing item; video-only | Good | Thumbnail `Themenail/pmsg.png`. Catalogue description reads as business copy, which suits the direction's restrained tone. |
| 10 | Wedding Days | project | `Video/wedding.mp4` (56.2 MB); `Wedding/1–4.jpg` (+ `2–4.png` duplicates) | Listing item | Good with notes | Largest video in the set (56.2 MB). Duplicated stills (see D-4). |
| 11 | Bay Preschool | project | `Video/BayPreschool.mp4` (34.7 MB); `BayPreschool/1,2,3,5,6.jpg` | Listing item | Weak | Catalogue description is flagged in the audit as copy-pasted ("Presenting my work, skills and personal info."). The mockup shows it with a visible label (see D-8). `4.jpg` is on disk but not catalogued (see D-9). |
| 12 | SHEGAN | project | `Video/shegan1.mp4` (12.4 MB), `shegan2.mp4` (4.9 MB), `shegan3.mp4` (9.2 MB) | Listing item; video-only | Good | Three short videos, the lightest set. Thumbnail `Themenail/shegan.png`. |
| 13 | Photo Project #1 | project | `Photos/1/1–9` (`4.png` 18.0 MB; `9.jpg` 7.6 MB); `Photos/2/1–5` | Image-led listing item | Strong | Strongest still-led project; balances the video-heavy set. Heavy stills need derivatives (see §4). |
| 14 | Kiến Trẻ | project | `KienTre/1-min.jpg` to `11-min.jpg` (mixed case and extensions) | Image-led; Vietnamese title | Good with notes | Catalogue thumbnail `Themenail/KienTre.JPG` differs from disk `Themenail/KienTre.jpg` (see D-4). Logo file missing (see D-5). |

### Balance check
- 11 of 14 projects have at least one video on disk. Three are still-only: AI Generated Art #1, Photo Project #1, Kiến Trẻ.
- The listing mixes motion and stills so no single kind dominates. The two image-led detail pages (AI Generated Art #1 and the Photo Project) carry the still-led argument.
- Motion-led detail is shown for AFK FOREVER. Heoro and Cupid carry the rest of the motion-led story on the listing.

### Representative set used in the mockup
AFK FOREVER (motion-led detail), AI Generated Art #1 (image-led detail), Cupid, Heoro, Neopets Faeries Fragments, Photo Project #1, plus the other eight on the listing with thumbnails.

## 2. Data discrepancies found

Each item was checked against the audit, `projects-data.js` and disk. Items marked "not fixed" are recorded and left alone, because this phase must not edit the shared site.

| ID | Discrepancy | Evidence | Effect on D01 | Status |
|---|---|---|---|---|
| D-1 | Withdrawn. The audit was wrong to say `aiList1` is empty | `projects-data.js` line 147 lists `AI/1/1.png`–`11.png`; wired as `projectAI1` (line 161) and used by the AI data (line 274) | None. The mockup uses the same 11 files. | Corrected in the audit. No action needed here. |
| D-2 | `AI_2.png` is listed next to `AI/` in the audit | Found only at `Themenail/AI_2.png`; there is no `AI/` root file. It is on disk but not in the data list. | None in the mockup. Path would be wrong if copied from the audit. | Not fixed. |
| D-3 | `heoroList` repeats `Heoro/12.jpg` and skips `13.jpg` | `projects-data.js`; disk has 1–15 | The live site would show 12 twice and omit 13. The mockup uses the full disk sequence 1–15. | Not fixed. |
| D-4 | Case and extension mismatches | Catalogue `Themenail/KienTre.JPG`; disk `Themenail/KienTre.jpg`. `KienTre/10-min.JPG` is upper-case while the rest are `-min.jpg`; `2-min.png` and `6-min.png` are PNG. | Case-sensitive servers would break the path. The mockup uses the names as they appear on disk. | Not fixed. |
| D-5 | Kiến Trẻ logo missing | `projects-data.js` references `./Editable Portfolio Website_files/project logo 1.png`; the file is not on disk | Broken image on the live site. The mockup does not use a logo. | Not fixed. |
| D-6 | Wedding duplicates | `Wedding/2–4.jpg` and `Wedding/2–4.png` both exist (png is about 2.4 MB, jpg about 0.4 MB) | Duplicate media; PNG is much heavier. The mockup uses the `.jpg` files. | Not fixed. |
| D-7 | Files on disk but not in the catalogue | `Themenail/adidas.jpg`, `Themenail/nike.jpg`, `Themenail/photo-2.jpg`, `Video/map_effect.mp4` (30.0 MB) | Not used. Possibly stale or unlisted work. The owner needs to confirm whether they belong to the portfolio. | Recorded. Not used in the mockup. |
| D-8 | Bay Preschool description copy-pasted | Audit flags "Presenting my work, skills and personal info." | Repeating text on the listing. The mockup shows the text with a "copy flagged in audit – to be replaced by owner" label. | Recorded. |
| D-9 | `BayPreschool/4.jpg` on disk, not catalogued | Catalogue lists 1, 2, 3, 5, 6 | Mockup omits it for consistency with the catalogue. | Recorded. |
| D-10 | Repeated description | TỪ TỪ FINAL ANIMATION and Heoro both read "Video animation storytelling through art." | The two detail descriptions are identical. The mockup shows them as catalogue text and does not invent new copy. | Recorded. |
| D-11 | Non-catalogue facts | Roles, clients, years, tools and credits are absent from the catalogue | Detail pages cannot show them without inventing. The mockup labels each as "placeholder – to be supplied by owner". | Recorded. |
| D-12 | Oversized media | Videos 4.9–91 MB (Neopets 2 is 91 MB); stills up to 18.0 MB (`Photos/1/4.png`); AI stills 2.5–4.9 MB each | Heavy first load on the listing if not lazy. Mockup uses `preload="none"`, posters and `loading="lazy"`. | Mitigation in the mockup. Derivatives recommended (§4). |
| D-13 | Vietnamese diacritics | TỪ TỪ FINAL ANIMATION and Kiến Trẻ titles | The V1 font stack does not cover U+1EA0–1EF1, so these glyphs fall back. See §3. | Mitigated in the mockup by a Vietnamese-title class (see visual-system.md). |

## 3. Vietnamese glyph coverage (the check requested for the fonts picked)

Method: the served CSS was fetched in this session (`fonts.googleapis.com/css2`, with a browser user agent) and read with comments kept, so the subset labels are visible. The local V1 CSS (`Editable Portfolio Website_files/css2`, `general-sans`) was read for `unicode-range`.

| Family | Subset declared for Vietnamese? | Covers U+1EA0–1EF1 (Ừ, ừ, Ế, ế and others)? | Result |
|---|---|---|---|
| Be Vietnam Pro (400, 500, 600) | Yes, `/* vietnamese */` block | Yes. Range `U+0102-0103, …, U+1EA0-1EF9, U+20AB` | Pass (CSS declaration checked; glyph rendering not separately verified). |
| DM Serif Display (400) | No. Only `latin-ext` and `latin` | No. `latin-ext` ends at U+1E9F and resumes at U+1EF2 | Fail for Vietnamese vowels. Ừ/ừ in TỪ TỪ fall back. |
| V1 DM Serif Display (local `css2`) | No | No, same gap | Fail. Same finding as the served Google CSS. |
| V1 General Sans (local `general-sans`) | No. Only `latin-ext` and `latin` | Not declared | Fail for Vietnamese. Its licence and Vietnamese support are not stated on the source page (not verified). |

Consequence: the mockup pairs DM Serif Display (display, Latin only) with Be Vietnam Pro (text, and the Vietnamese-title class). Full details are in `visual-system.md`.

## 4. Derivatives and performance notes

- Use derivatives (resized JPG or WebP) for the listing thumbnails. The original stills are 2–18 MB each; `Photos/1/4.png` at 18.0 MB is the largest.
- The mockup references originals for the stills and marks them `loading="lazy"`. This is acceptable for a mockup, not for production.
- Videos are `preload="none"` with a poster; the first paint never downloads a video.

## 5. Open items for the owner

- Confirm whether `adidas.jpg`, `nike.jpg`, `photo-2.jpg` and `map_effect.mp4` belong to the portfolio (D-7).
- Supply the Kiến Trẻ logo or remove the reference (D-5).
- Supply roles, clients, years and credits for each project (D-11).
- Confirm the Bay Preschool description (D-8).
