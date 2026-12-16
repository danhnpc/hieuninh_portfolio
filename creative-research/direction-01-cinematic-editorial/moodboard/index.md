# Moodboard – Direction 01 (Cinematic Editorial)

No screenshots captured. Every entry below is a link to a source checked in `references.md`, with the verification label used there. No images are embedded, and no quotes are reproduced beyond the wording recorded in `references.md`.

Labels: **verified** = fetched in this session; **interpretation** = a reading of a fetched page, not a direct check; **not verified** = search snippet only.

## Reference boards

### 1. Motion-led editorial (dark frame, large statement type)
- Bisous – official site, **verified**: https://bisous-production.com/
  - Contributes: index / about / contact structure; no visible intro or autoplay on the homepage; 16 projects under `/work/`.
- Bisous – Codrops write-up, **verified**: https://tympanus.net/codrops/2026/06/29/inside-bisous-designing-an-editorial-experience-for-cinematic-cgi/
  - Contributes: full-screen vertical slider, cinematic loader, custom video player. Interpretation for D01: the loader is the element to avoid (no intro in the hero).

### 2. Film-strip listing and hover reveal
- Maria Vasilyeva – official site, **verified**: https://www.mariavasilyeva.com/
  - Contributes: numbered navigation (Notes, Melody, Overture, Jazz), a loader line ("Loading the playlist"), and sound and annotations toggles. Default states of the toggles were not checked.
- Maria Vasilyeva – Codrops write-up, **verified**: https://tympanus.net/codrops/2026/10/20/maria-vasilyeva-portfolio/
  - Contributes: horizontal filmstrip; hover-expanding rows. Quote recorded in `references.md`: "None of these animations are particularly loud." Used to justify low-intensity motion.

### 3. Video grid with native video fallback
- Stefan Vitasović – official site, **verified**: https://stefanvitasovic.dev
  - Contributes: intro link, then Projects and About. No video mentioned on the homepage.
- Stefan Vitasović – Codrops write-up, **verified**: https://tympanus.net/codrops/2025/03/05/case-study-stefan-vitasovic-portfolio-2025/
  - Contributes: welcome screen; WebGL video grid on desktop; native HTML5 video on mobile; 0.5 s crossfade. Interpretation for D01: native video on mobile is the fallback pattern the mockup uses.

### 4. Hover-autoplay thumbnails with reduced motion on mobile
- Naked City Films – Codrops write-up, **verified**: https://tympanus.net/codrops/2026/01/19/naked-city-films-designing-and-building-a-website-that-refuses-to-stand-still/
  - Contributes: hover-autoplay film thumbnails; row height taken from image height; mobile reduced motion. D01 does not adopt hover autoplay (see `interaction-notes.md`), but takes the row-height rule.
- Naked City Films – about page, **not verified**: https://nakedcityfilms.com/about (search snippet only; not fetched in this session).

### 5. Logo moment, grid/list switch with metadata
- House of Yellow – Codrops write-up, **verified**: https://tympanus.net/codrops/2026/09/16/house-of-yellow/
  - Contributes: full-screen logo moment over background video; "Made by Yellow" grid/list switch with client, category and delivery-time metadata. Autoplay, sound and fonts are not stated on the page.
- House of Yellow – Awwwards, **not verified**: https://www.awwwards.com/sites/house-of-yellow (snippet only).

## Concept mapping (what each reference informs)

| D01 element | Taken from | Label |
|---|---|---|
| Hero as statement type, no intro | Bisous (official) | verified |
| Paper base with a dark screening surface | Interpretation of Bisous and Stefan Vitasović | interpretation |
| Alternating large and small featured panels | Maria Vasilyeva (filmstrip rhythm) | interpretation |
| Video behind an explicit play button | Stefan Vitasović (native fallback) | interpretation |
| Row height from image height | Naked City Films | verified (Codrops) |
| Grid/list switch with metadata | House of Yellow | verified (Codrops) |
| Calm motion, no loud animation | Maria Vasilyeva quote | verified |

## Not used
- Template marketplaces (Framer, AtelierIndex) were dropped: they are not design precedents for this brief.

## Notes for the owner
- Several references are Codrops case studies rather than the studios' own sites. The studio sites are linked where verified; where a studio's page was not fetched it is marked "not verified".
- No reference is used to copy a layout. Each contributes a single rule.
