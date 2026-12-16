# V3 source audit and selected projects

The app's shared catalog supplies the same three entries to the showcase, archive, and detail pages. Future concepts should import that catalog. Source titles, descriptions, and category values below are from `Editable Portfolio Website_files/js/projects-data.js` at lines 240–282.

| Format | V1 title and description | Prototype media from V1 | Selection rationale |
| --- | --- | --- | --- |
| Motion | **Cupid** · Cupid MV Lyrics · `design` | `Video/cupid.mp4` (1920 × 1080, 70.055 s), `Themenail/Cupid.jpg` (1920 × 1080), `Cupid/{4,11,15}.jpg` (1920 × 1080 each) | The film integrates animated lyrics into illustrated scenes. The V1 presentation includes a moodboard, storyboard, and polished frames, giving the final film a process trail. |
| Image | **Neopets Faeries Fragments** · AI-crafted visuals reimagining Neopets: Faerie Fragments’ magical world. · `AI` | `Neopets/{4,5}.jpg` (2160 × 3840 each) | Two complementary tall compositions read as a pair and establish an image-first viewing experience with no crop. The game logo and call-to-action belong to the artwork. The catalog also lists three motion files. |
| Mixed media | **AFK FOREVER** · AFK FOREVER - FINAL AR BOOK · `design` | `Video/ARK.mp4` (1920 × 948, 48.971 s), `Themenail/afk_forever.png` (1690 × 951), `AFK/{5,22,42}.png` (2000 × 1000 each) | The source includes a character turnaround, composed book spread, and an AR section alongside the finished film. The portfolio can show those artifacts as a case study without inferring individual responsibilities. |

## Media inspection

- The [contact sheet](../evidence/v1-contact-sheet.jpg) shows the auditioned source images. Chromium played the films and decoded inspection frames from [Cupid](../evidence/v1-cupid.jpg), [AFK FOREVER](../evidence/v1-ARK.jpg), and [Heoro](../evidence/v1-heoro.jpg). The source-review command is `node scripts/source-review.mjs` from `creative-research/v3`.
- Heoro has distinctive illustration and character boards, but its long motion output would duplicate the motion and illustration case study roles. Photo Project #1 supplies a strong portrait image, but its generic source description gives less context for an identity link. AI Generated Art #1 provides consistent portrait variants. Neopets gave the two selected stills distinct artwork compositions and directly supports the documented AI service.
- The V1 Neopets MP4s, later Cupid process boards, and the rest of the 49-frame AFK source deck are outside this representative prototype assortment. `Neopets/4.jpg` is the image-led cover and `Neopets/5.jpg` its companion. No illustration stocks or generated media were brought in.
- Catalog fields do not establish dates, individual roles, tools, or outcomes. The AFK source art includes its own printed credits. The prototype leaves those marks in the artwork and makes no additional attribution claims. Some V1 category paths and repeated files affect other candidates, including the duplicate `Heoro/12.jpg` and case variants in `KienTre/`.

## Identity and opening film

- V1 `index.html` identifies Ninh Phan Quang Hieu, uses `icon/avatar.jpg` (960 × 951), and lists Design, Video Editing, and AI. The opening film spells the name **Ninh Phan Quang Hiếu** on screen and in its embedded subtitles and identifies **Video Editor – Motion Designer** and **Vietnam**. The prototype uses the film’s spelling for display and the V1 service headings for callouts.
- Original path `Editable Portfolio Website_files/Video/map_effect.mp4`, byte size **30,026,339**, SHA-256 `B3382A5971C3CD5832485AD3AF09A028F64EE1909B2AD09DEE851FF06FA6600D`. Playback in Edge reported **3840 × 2160**, **16.224542 s**. MP4 sample entries indicate H.264 Main `avc1.4d4033` and AAC-LC `mp4a.40.2`. The [decoded inspection frame](../evidence/v1-map_effect.jpg) shows original burned-in text and subtitles. The prototype uses an unchanged copy and a separately derived still from the film.
- V1’s scroll handler fades the video and sound and pauses it past the first viewport. The earlier owner-approved V2 intro specification supplies the guarded end handoff, muted autoplay, and reduced-motion behavior for V3.

The V2 creative briefs and existing shared audit were available as context. No separate V2 Foundation Docs pack or original Zenin screenshots were identified in this checkout. The V3 brief describes the Zenin structural reference.
