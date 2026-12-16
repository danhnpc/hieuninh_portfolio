# Shared Content Audit — consumed by all four directions

Source of truth: `Editable Portfolio Website_files/js/projects-data.js` plus the files on disk. All four directions MUST use the facts and the representative asset set below. Do not invent roles, clients, years or credits. Where the catalogue gives no fact, write "not stated in catalogue".

Asset root (relative to a mockup at `creative-research/direction-0X-*/mockup/index.html`):
`../../../Editable%20Portfolio%20Website_files/`  (spaces must be URL-encoded as %20)

## Catalogue (14 projects)

| # | Name | Catalogue type | Description (verbatim) | Thumbnail | Media in data file |
|---|---|---|---|---|---|
| 1 | AFK FOREVER | design | AFK FOREVER - FINAL AR BOOK | Themenail/afk_forever.png | Video/ARK.mp4 + AFK/1–49.png |
| 2 | Cupid | design | Cupid MV Lyrics | Themenail/Cupid.jpg | Video/cupid.mp4 + Cupid/1–17.jpg |
| 3 | TỪ TỪ FINAL ANIMATION | design | Video animation storytelling through art. | Themenail/tutu.png | Video/tutu.mp4 only |
| 4 | Heoro | design | Video animation storytelling through art. | Heoro/1.jpg | Video/heoro.mp4 + Heoro/1–15.jpg |
| 5 | AI Generated Art #1 | AI | Stunning, creative AI-generated artwork pushing visual boundaries. | Themenail/ai-project-1.png | AI/1/1–11.png (wired in data file) |
| 6 | Neopets Faeries Fragments | AI | AI-crafted visuals reimagining Neopets: Faerie Fragments' magical world. | Themenail/neopets.jpg | Neopets/1,2,3.mp4 + 4,5.jpg |
| 7 | Call of Duty | AI | AI-enhanced visuals reimagining Call of Duty: Mobile's intense battles. | Themenail/cod.jpg | COD/2.mp4 + COD/1.jpg |
| 8 | Horse Racing Solitaire | AI | AI-designed visuals for an immersive Horse Racing Solitaire game. | Themenail/horse.jpg | Horse/1.mp4 + Horse/2.jpg |
| 9 | PMSG | project | PMSG - Premier design, supervision, and construction for bespoke interiors. | Themenail/pmsg.png | Video/pmsg.mp4 only |
| 10 | Wedding Days | project | Capturing love's moments with elegant design. | Wedding/1.jpg | Video/wedding.mp4 + Wedding/1–4.jpg |
| 11 | Bay Preschool | project | Presenting my work, skills and personal info. (looks copy-pasted — flag, do not rely on it) | Themenail/baypreschool.jpg | Video/BayPreschool.mp4 + BayPreschool/1,2,3,5,6.jpg |
| 12 | SHEGAN | project | Vegan cosmetics designed for healing and natural beauty. | Themenail/shegan.png | Video/shegan1,2,3.mp4 |
| 13 | Photo Project #1 | project | Photography capturing unique, expressive moments. | Themenail/photo-1.jpg | Photos/1/1–9, Photos/2/1–5 |
| 14 | Kiến Trẻ | project | Capturing joyful classroom moments for young learners. | Themenail/KienTre.JPG | KienTre/1–11 (-min) |

The catalogue `type` values are `design`, `AI`, `project` — inconsistent labels (e.g. "project" mixes interiors, photography, web, cosmetics). Directions may propose a better taxonomy but must justify it from the table above.

## Data issues found (report in every direction's evaluation; do NOT fix in V1)

1. CORRECTION: `aiList1` is NOT empty. It lists `AI/1/1.png … 11.png` and is wired as `projectAI1`. An earlier version of this audit wrongly said it was empty. `AI_2.png` exists on disk but is not in the data list. Do not say "not wired in V1" for AI Generated Art #1.
2. `heoroList` repeats `Heoro/12.jpg` and skips `13.jpg`. Use 1–15 unique.
3. Several paths use `.JPG`/`.png` where disk has `.jpg` (KienTre, BayPreschool, Wedding). Use the on-disk names.
4. `Wedding/` has both jpg and png for 2–4; only jpg 1–4 are in the data file.
5. Videos are large (4.8 MB–87 MB; Neopets/2.mp4 is 87 MB). Mockups must use `preload="none"` or `preload="metadata"` with a poster, never autoplay with sound.
6. Roles, clients, years and tools are NOT in the catalogue. Detail pages may only show: name, description, catalogue type, and media. Anything else must be labelled "placeholder – to be supplied by owner".
7. Project names with Vietnamese diacritics (TỪ TỪ, Kiến Trẻ) must render correctly in the chosen fonts (check the Vietnamese subset).

## Representative asset set (all four directions use exactly this)

| Role in mockup | Project | Assets |
|---|---|---|
| Motion-led detail | AFK FOREVER | `Video/ARK.mp4`, poster `Themenail/afk_forever.png`, frames `AFK/1–12.png` |
| Second motion example (listing / secondary) | Cupid | `Video/cupid.mp4`, `Cupid/1–6.jpg` |
| Illustration-led detail | Heoro | `Video/heoro.mp4`, `Heoro/1–15.jpg` |
| Image-led / AI detail | AI Generated Art #1 | `AI/1/1–11.png` |
| Saturated-colour test | Neopets Faeries Fragments | `Themenail/neopets.jpg`, `Neopets/4.jpg`, `Neopets/5.jpg` (videos optional, 42–87 MB) |
| Photography test | Photo Project #1 | `Photos/1/1–9`, `Photos/2/1–5` |
| Listing/archive only (thumbnail) | the other 8 projects | thumbnails from `Themenail/` or first image in table above |

Every one of the 14 projects must appear in the listing/archive screen with its thumbnail.

## Environment facts for the agents

- No Figma access. Mockups are standalone HTML/CSS/JS opened from disk (`file://`). No build step, no npm install, no CDN dependency required for the mockup to render (Google Fonts links are allowed with a system-font fallback; note it in visual-system.md).
- Mockups live in `creative-research/direction-0X-*/mockup/`. Never edit `index.html`, `Editable Portfolio Website_files/`, `docs/`, or anything outside `creative-research/`.
- Do not start the Astro app. Do not run `git commit`.
- Web research is allowed (WebSearch/WebFetch). A reference counts as **verified** only if the agent actually fetched or searched the page in this session. If a page can't be fetched, mark it "unverified — from search snippet" or drop it. Never invent URLs, quotes or screenshots. Screenshots are optional: if the chrome-devtools tools are not available, write "no screenshot captured" rather than faking evidence.
