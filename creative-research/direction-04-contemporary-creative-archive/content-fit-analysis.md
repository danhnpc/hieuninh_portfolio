# Content fit analysis — 14 catalogue projects

Source: `creative-research/00-shared-content-audit.md` (catalogue `projects-data.js` plus files on disk). Roles, clients, years and tools are not in the catalogue and are not shown; detail pages use "placeholder – to be supplied by owner" for them.

| # | Project | Catalogue type | Media on disk (verified names) | Medium evidence | Pattern | Card size | Fit notes |
|---|---|---|---|---|---|---|---|
| 1 | AFK FOREVER | design | Video/ARK.mp4 (≈20.5 MB); AFK/1–49.png; poster Themenail/afk_forever.png | Video + animation frames (AR book per description) | A video-led | Feature | Strong motion-led fit. |
| 2 | Cupid | design | Video/cupid.mp4 (≈28.3 MB); Cupid/1–17.jpg | Music video lyrics (description) | A video-led | Feature | Fits A; Cupid/1–6 used in mockup. |
| 3 | TỪ TỪ FINAL ANIMATION | design | Video/tutu.mp4 (≈50.6 MB) only; thumb Themenail/tutu.png | Animation (description); no frames on disk | A video-led (video only) | Standard | Only one video, no frame sequence: pattern A reduced to video + poster. Diacritics must render. |
| 4 | Heoro | design | Video/heoro.mp4 (≈42.4 MB); Heoro/1–15.jpg | Animation with illustrated characters | B artwork/illustration | Feature | Fits B. Catalogue list repeats 12 and skips 13 — use 1–15 unique. |
| 5 | AI Generated Art #1 | AI | AI/1/1–11.png; AI_2.png (root); thumb Themenail/ai-project-1.png | Still AI artwork | B artwork | Feature | Wired via aiList1 (11 images, projectAI1). AI_2.png is on disk but not in the data list. |
| 6 | Neopets Faeries Fragments | AI | Neopets/4.jpg, 5.jpg; Neopets/1–3.mp4 (≈44, 91, 22 MB); thumb Themenail/neopets.jpg | AI-crafted visuals (saturated colour) | B artwork | Standard | Colour stress test. Videos optional; mockup uses stills. |
| 7 | Call of Duty | AI | COD/1.jpg; COD/2.mp4; thumb Themenail/cod.jpg | AI-enhanced visuals; mixed still/video | B artwork (listing only) | Standard | Listing only in mockup. |
| 8 | Horse Racing Solitaire | AI | Horse/2.jpg; Horse/1.mp4; thumb Themenail/horse.jpg | AI-designed visuals; mixed | B artwork (listing only) | Standard | Listing only in mockup. |
| 9 | PMSG | project | Video/pmsg.mp4 (≈27.6 MB) only; thumb Themenail/pmsg.png | **Medium unknown** — description refers to interiors (design, supervision, construction) but no stills | **To confirm** | Compact | Not classified as a pattern. Placed in "Project / Other" until media is supplied. |
| 10 | Wedding Days | project | Video/wedding.mp4 (≈56.2 MB); Wedding/1–4.jpg (png 2–4 also exist, unused) | Photo/video of weddings (description: "capturing love's moments") | C photography (proposed) | Standard | Likely photography; **to confirm** before assigning C. |
| 11 | Bay Preschool | project | Video/BayPreschool.mp4 (≈34.7 MB); BayPreschool/1,2,3,5,6.jpg (on disk: .jpg; data uses other case) | **Medium unknown**; description looks copy-pasted ("Presenting my work, skills and personal info") | **To confirm** | Compact | Data issue: description does not match a preschool. Do not rely on it. |
| 12 | SHEGAN | project | Video/shegan1.mp4 (≈12.4 MB), shegan2.mp4 (≈4.9 MB), shegan3.mp4 (≈9.2 MB); thumb Themenail/shegan.png | Vegan cosmetics brand (description); medium of videos **to confirm** | **To confirm** (video-only) | Standard | Three short videos; could be pattern A once confirmed. |
| 13 | Photo Project #1 | project | Photos/1/1–9 (4 is png); Photos/2/1–5.jpg; thumb Themenail/photo-1.jpg | Photography (description) | C photography | Feature | Clear C fit. Photos/2 separate project? **to confirm**. |
| 14 | Kiến Trẻ | project | KienTre/1-min.jpg … 11-min.jpg (mixed case on disk: 10-min.JPG, 2-min.png, 6-min.png); thumb Themenail/KienTre.jpg (data says .JPG) | Classroom moments (description) — probably photography | **To confirm** (likely C) | Standard | Mixed-case filenames; use on-disk names. Diacritics must render. |

## Fit against the brief's tests

- **Video-led work** (AFK FOREVER, Cupid, TỪ TỪ, PMSG, SHEGAN, Wedding): AFK and Cupid have a prominent pattern A. TỪ TỪ has a video only. PMSG, SHEGAN and Wedding need owner confirmation.
- **AI artwork, colour and illustration** (AI Generated Art #1, Heoro, Neopets, COD, Horse): have space as Feature/Standard cards with still-led previews. They are not forced into video-shaped frames: video cards show a poster, stills show a 4:5 or 1:1 crop.
- **Photography and design:** Photo Project #1 is a clear fit for C. Wedding and Kiến Trẻ are likely C but unconfirmed.
- **Unknown medium:** PMSG, Bay Preschool, SHEGAN and Kiến Trẻ are not classified as a medium in the mockup. They use the "Project" category until confirmed.

## Trade-offs

- Pattern A needs video for every project. Three projects have video only, so they get a poster-plus-player layout with no frame sequence.
- Listing-only projects (COD, Horse, Neopets) are not detailed in the mockup. Their cards carry the full identity, so the archive still reads complete.
- The catalogue description for Bay Preschool is evidently wrong. The mockup shows it verbatim with a "data issue" flag rather than correcting it.

## Data issues carried into all evaluations

1. aiList1 is populated (AI/1/1–11.png, wired as projectAI1). AI_2.png is on disk but not in the data list.
2. heoroList repeats 12.jpg and skips 13.jpg.
3. Case mismatches (KienTre, BayPreschool, Wedding).
4. Wedding png 2–4 unused.
5. Large videos (up to 91 MB); preload="none" with posters.
6. No roles, clients, years or tools in catalogue.
7. Diacritics (TỪ TỪ, Kiến Trẻ) need font check.
8. Bay Preschool description looks copy-pasted.
9. Curly apostrophes (U+2019) in three descriptions (Neopets, Call of Duty, Wedding Days). Kept verbatim in the mockup.
10. Photo Project #1 description has a trailing space in the source. Trimmed in the mockup.
11. Kiến Trẻ data path is `Themenail/KienTre.JPG`; disk file is `KienTre.jpg`. Mockup uses the disk name.
12. Call of Duty: the catalogue path (`Themenail/cod.jpg`) is real. The mockup's `cod-TEST-BROKEN.jpg` is a deliberate broken path to exercise the fallback.
