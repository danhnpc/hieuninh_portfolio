# Content fit analysis: Direction 03

Question: how does a neutral, restrained UI (warm off-white, one ink text colour, one accent, type-led) handle the catalogue content? Source: `creative-research/00-shared-content-audit.md`.

| Content | Fit with neutral UI | Risk | Handling in mockup |
|---|---|---|---|
| Neopets Faeries Fragments (saturated AI) | Good if the chrome is near-neutral; the art supplies colour | Saturated thumbnails may fight the accent colour (#A23E22 rust) | Thumbnails framed in the `--sec` tone with no tint; accent used only for text cues |
| Heoro (illustration, 15 frames) | Strong: the neutral frame lets illustration lead | Frame duplication (`heoroList` repeats 12) | Use 1–15 unique, no repeat |
| AI Generated Art #1 (11 PNGs via `aiList1` / `projectAI1`) | Strong for uncropped large display | Low: the data is wired; `AI_2.png` on disk but not in the data list | Shown uncropped in a stack, using the 11 catalogue PNGs; `AI_2.png` not shown |
| Photo Project #1 (9 + 5 images) | Strong: generous margins suit photography | Mixed orientations in a strict grid | Uniform 4/5 card for listing; detail uses natural ratio |
| AFK FOREVER (video + 49 stills) | Medium: framed video needs controls and a caption | Video 4.8–87 MB; autoplay with sound would break the calm | `preload="none"` with poster; controls visible; caption states nothing plays until pressed |
| Kiến Trẻ, TỪ TỪ (Vietnamese diacritics) | Requires font coverage | Missing glyphs or fallback mismatch | Both chosen fonts checked for these characters (see visual-system.md) |
| Cupid, Wedding, Bay Preschool, PMSG, SHEGAN (mixed) | Acceptable as thumbnails | Thumbnail ratio varies (portrait and landscape) | `object-fit: cover` in 4/5 frame; detail shows natural ratio |

## Findings
1. The neutral UI fits illustration and photography well. The main risk is the saturated AI set (Neopets, Call of Duty, Horse Racing), where the frame must stay quiet.
2. Video is the weakest fit with a static-first system. The framed player with visible controls and a caption works, but the page must not autoplay.
3. The 4/5 card crops landscape thumbnails. Acceptable for an archive; detail pages must not crop.
4. Vietnamese titles raise a font-coverage requirement that is met (see visual-system.md).

## Open
- Whether the owner's own copy and roles are available (not in catalogue).
- Whether the catalogue type labels (design, AI, project) should be revised; the listing says they are under review.
