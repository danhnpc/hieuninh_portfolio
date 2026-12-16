# Project-detail pattern library — Direction 04

All three patterns share: the same header band (category, title, description), caption style, the same "Project info" block (catalogue facts only, with placeholders), prev/next navigation, a back-to-archive link, and the same transitions.

## Shared block (all patterns)

| Section | Required | Notes |
|---|---|---|
| Header: category, title (verbatim), description (verbatim) | Required | Title keeps diacritics |
| Back to archive link | Required | Top and bottom |
| Project info: type, medium, media count, role/client/year as "placeholder – to be supplied by owner" | Required | Only catalogue facts are asserted |
| Previous / Next project | Required | Ends show "No previous/next project" disabled |
| Gallery with lightbox (keyboard) | Required when ≥ 2 images | |
| Closing note / credits | Optional | placeholder until owner supplies |

## Pattern A — Video-led + frame sequence

Projects: AFK FOREVER (ARK.mp4 + AFK/1–12 frames, poster Themenail/afk_forever.png), Cupid (cupid.mp4 + Cupid/1–6). Also usable for TỪ TỪ (video only), SHEGAN (videos, once medium confirmed).

Order (reorderable):
1. Header
2. Video player (poster, preload="none", click to play, native controls; no autoplay)
3. Frame sequence (2-column on desktop, 1-column mobile)
4. Project info
5. Prev/next
Optional: a second video block.

Rules: video never autoplays with sound. Reduced motion: frame sequence static, no crossfades.

## Pattern B — Artwork / illustration gallery

Projects: Heoro (heoro.mp4 + Heoro/1–15 unique), AI Generated Art #1 (AI/1/1–11, wired as aiList1 / projectAI1), Neopets (stills 4–5). Listing only: COD, Horse.

Order (reorderable):
1. Header
2. Full-width hero image (first still, or video poster for Heoro)
3. Gallery: masonry-free, 12-col, alternating Feature (full width) and Standard (half) images so the rhythm holds
4. Optional video block (Heoro only, preload="none")
5. Project info
6. Prev/next

Rules: no crop of artwork below 4:3 on desktop; alt text uses the project name and index.

## Pattern C — Photography sequence

Projects: Photo Project #1 (Photos/1/1–9, Photos/2/1–5). Likely also Wedding Days and Kiến Trẻ (to confirm).

Order (reorderable):
1. Header
2. Opening image sequence (3 full-bleed frames)
3. Gallery (2 across, 1 mobile)
4. Project info
5. Prev/next

Rules: images keep their original ratios; no overlays.

## Adding a new project type

1. Confirm the media in the audit (files on disk and a catalogue entry).
2. Pick the closest pattern (A video, B still/illustration, C photo). If none fits, add D as a new section list, not a new page template.
3. Reuse the shared block, transitions, captions and palette tokens.
4. Add its category to the taxonomy only if the medium is different from the three existing public categories.
5. Add one entry to the data object (no template changes). The archive picks it up automatically.

A new type therefore needs one entry and, at most, one new pattern section. No change to the grid, the header, or navigation.
