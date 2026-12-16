# Content fit — which projects get interaction, which stay simple

Source of truth: `creative-research/00-shared-content-audit.md` and the files on disk under `Editable Portfolio Website_files/`. Only catalogue names, descriptions, types and media are used. Roles, clients, years and credits are not in the catalogue and are shown as "placeholder – to be supplied by owner".

## Rule applied

Interaction is given to a project only when its media is the thing the interaction reveals (motion frames, characters, saturated artwork). Otherwise the project gets a quiet card and a conventional detail page. The brief's fit test (Section 7) sets the rule: AFK FOREVER, Cupid and TỪ TỪ must stay easy to play; restrained or image-led work must not be forced into an interactive format.

## Per-project decision

| # | Project (catalogue type) | Media on disk (audit set) | Treatment | Why |
|---|---|---|---|---|
| 1 | AFK FOREVER (design) | `Video/ARK.mp4` (20.5 MB), poster `Themenail/afk_forever.png`, frames `AFK/1–12.png` (of 49 in data file) | **Interactive: frame scrub** on a conventional detail page. Video is click-to-play, `preload="none"`. | Motion-led; a frame scrubber lets the visitor see the sequence without autoplay. The video stays primary. |
| 2 | Cupid (design) | `Video/cupid.mp4` (28.3 MB), `Cupid/1–17.jpg` | **Quiet**: standard detail page, video click-to-play, stills below. | Video-led MV; a playful layer would compete with the lyrics/video. Brief says keep it easy to play. |
| 3 | TỪ TỪ FINAL ANIMATION (design) | `Video/tutu.mp4` (50.6 MB) only; poster `Themenail/tutu.png` | **Quiet**: detail with poster and click-to-play video. | Linear animation storytelling. No stills in the data file, so no gallery is possible without inventing media. |
| 4 | Heoro (design) | `Video/heoro.mp4` (42.4 MB), `Heoro/1–15.jpg` | **Interactive: character-led frame reveal** (frames fade in on scroll when motion is allowed; static grid otherwise). | Illustrated characters are the content; reveal serves them. Duplicate `12.jpg` and missing `13.jpg` in data file are not used. |
| 5 | AI Generated Art #1 (AI) | `AI/1/1–11.png` (wired as `aiList1` → `projectAI1`); poster `Themenail/ai-project-1.png`; `Themenail/AI_2.png` exists on disk but is not in the catalogue list | **Quiet image gallery**, no motion. Label "Wired catalogue media (aiList1, 11 images)". | Artwork must not be obscured. The audit's "empty `aiList1`" note is stale: the data file populates and wires it. |
| 6 | Neopets Faeries Fragments (AI) | `Themenail/neopets.jpg`, `Neopets/4.jpg`, `Neopets/5.jpg`; videos `Neopets/1–3.mp4` (22–91 MB) | **Quiet** in the listing; detail uses stills. Videos not embedded. | Saturated colour is the appeal, so a colour-collectible hover was considered and rejected: it would tint artwork that is already vivid, and the videos are too heavy for a prototype. Candidate for a later test. |
| 7 | Call of Duty (AI) | `Themenail/cod.jpg`, `COD/1.jpg`, `COD/2.mp4` (20.3 MB) | **Quiet**. | Game-capture imagery; the game metaphor would double up. |
| 8 | Horse Racing Solitaire (AI) | `Themenail/horse.jpg`, `Horse/2.jpg`, `Horse/1.mp4` (44 MB) | **Quiet**. | Same as above. |
| 9 | PMSG (project) | `Video/pmsg.mp4` only; poster `Themenail/pmsg.png` | **Quiet** video entry. | Catalogue description is about interiors, supervision and construction. Playful treatment would mismatch that tone. |
| 10 | Wedding Days (project) | `Video/wedding.mp4` (56 MB), `Wedding/1–4.jpg`; png for 2–4 also on disk | **Quiet**, still-led. | "Elegant design" tone. Restraint is the content. |
| 11 | Bay Preschool (project) | `Video/BayPreschool.mp4` (35 MB), `BayPreschool/1,2,3,5,6.jpg` | **Quiet**. Flag: description looks copy-pasted; do not rely on it. | Data-quality flag; no treatment should depend on its copy. |
| 12 | SHEGAN (project) | `Video/shegan1–3.mp4` (5–12 MB), poster `Themenail/shegan.png` | **Quiet** video entry. | Vegan cosmetics: calm, healing tone. |
| 13 | Photo Project #1 (project) | `Photos/1/1–9`, `Photos/2/1–5`; note `Photos/1/4.png` is a PNG of about 18 MB | **Quiet, lazy-loaded gallery**. Photographs are not cropped to shapes. | Photography test. Images must stay accurate, so no decorative masks. |
| 14 | Kiến Trẻ (project) | `KienTre/1-min.jpg … 11-min.jpg` (mixed .jpg/.png/.JPG); thumb `Themenail/KienTre.jpg` | **Quiet**. Vietnamese title must render correctly. | Classroom photography; restrained. |

## Count

- Interactive treatment (detail page): **2** — AFK FOREVER (frame scrub), Heoro (character reveal).
- Playful on the board only (hover preview, click-to-open): all 14 on the pinboard, because the board is the same for everyone. The board's motion is not project-specific.
- Quiet detail pages: **12**.

## Where the fit is weak

- **Neopets Faeries Fragments** is the brief's strongest candidate for a playful treatment, but the prototype shows it quietly. The colour-collectible idea was not built because it would need the heavy videos to be fair.
- **AI Generated Art #1** has 11 stills wired through `aiList1`. The audit still says the list is empty; that note is out of date and is recorded as an audit issue.
- **Projects that are restrained by content** (PMSG, Wedding, Kiến Trẻ, Photo Project #1) gain nothing from the concept. The direction is a poor fit for them and the evaluation says so.

## Data issues this analysis depends on

1. The audit (`00-shared-content-audit.md`, lines 16 and 31) says `aiList1` is empty. `projects-data.js` (lines 147–164) populates it with 11 entries and wires it as `projectAI1` (AI Generated Art #1, `data: projectAI1`). The mockup uses those 11 wired files. The audit note needs updating.
2. Heoro duplicate `12.jpg`, missing `13.jpg`. Mockup uses 1–15 unique.
3. `.JPG`/`.png` vs disk `.jpg` (KienTre, BayPreschool, Wedding). Mockup uses disk names.
4. Wedding png 2–4 unused.
5. Large videos. All use `preload="none"` with posters.
6. Roles, years, clients and tools are not in the catalogue. Shown as placeholders.
7. Vietnamese diacritics in TỪ TỪ and Kiến Trẻ. See `visual-system.md` (font check pending).
