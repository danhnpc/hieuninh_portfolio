# Evaluation: Direction 01 "Cinematic Editorial" V2 prototype

Self-assessment by the builder, 1 (poor) to 5 (strong). It is not independent review; scores lean on evidence in `evidence/` and `test-log.md`. Scope: mockup with 3 fully built projects (AFK FOREVER, Heoro, AI Generated Art #1); 11 others are labelled thumbnail samples.

| # | Criterion | Score | Evidence | Honest limitation |
|---|---|---|---|---|
| 1 | Art direction and distinctiveness | 4 | Arched portrait plate, four-word serif name, leader-line callouts anchored to the photo, palette sampled from the avatar, three different detail compositions (video-led, image-led, illustration-led). See `reveal-5-settled-1440.png`, `heoro-1440-full.png`. | Below the reveal, home sections (capabilities, about, contact) are competent but more conventional than the hero. |
| 2 | Identity reveal (five stages, scroll-aware) | 4 | Stages 1 to 5 verified at 1440 and 390 by scroll position; callout opens, closes by click, Esc, click-away; mobile chips and sheet work. Skip link visible from stage 1. | Timing was judged from screenshots and state reads, not by watching motion in real time; no frame-rate measurement. Storyboard desktop frames are cramped. |
| 3 | Typography and Vietnamese support | 4 | Newsreader, Be Vietnam Pro, IBM Plex Mono self-hosted with vietnamese subsets; diacritics render ("TỪ TỪ", "Kiến Trẻ", credits in Heoro frame 2). None of the banned fonts. | Newsreader is a fairly common editorial serif; italic accent words are used heavily. |
| 4 | Colour and contrast | 5 | Computed ratios in `visual-system.md`; all text pairs at 5.5:1 or higher, most above 7:1; the one failing accent (3.95:1) was replaced. No cream/beige pages. | Computed by script, not tested with colour-blindness simulation. |
| 5 | Interaction quality (filters, viewers, lightbox, player) | 4 | Filters incl. empty state; AFK 49-frame viewer, AI plate viewer, Heoro sheet; lightbox with focus trap and focus return; custom player play/scrub/mute verified on two videos. | Fullscreen and k/m/f shortcuts not exercised in tests. Hover preview is mouse-only. |
| 6 | Accessibility | 3 | Skip links, semantic headings, `aria-pressed`, live regions, `inert` on hidden controls, 44px targets on mobile, visible focus rings, reduced-motion by media query and toggle (both tested). | No screen-reader or automated audit run. Reveal depends on scroll position, so keyboard users rely on the Skip link or reduced-motion mode to reach stage 4 quickly. |
| 7 | Responsive (1440 / 768 / 390) | 4 | 18 full-page captures, zero horizontal overflow; mobile reveal uses a separate chip layout. A found bug (huge thumbnails at 768/390) was fixed and re-measured. | Tested only in emulated Edge. 768 gets the desktop reveal layout (stage width above 760) and was reviewed less closely than the others. |
| 8 | Content integrity and delivery readiness | 4 | Only catalogue facts used; role, client, year, credits, captions, biography labelled placeholder; sample projects labelled; 165 asset paths verified; no writes outside the folder. | Performance is heavy (AI PNGs about 42 MB total; AFK video 19.6 MB, not preloaded). Bay Preschool's catalogue description looks like copied placeholder text and is flagged but that entry is a sample only. Not a production build. |

Overall: a convincing, tested prototype of the direction for its three built projects, not production-ready.

## What does not work or is unverified

- Fullscreen button and keyboard shortcuts on the player: untested.
- No assistive-technology or cross-browser testing.
- Storyboard desktop thumbnails: callout copy is tiny and top callouts touch the frame edge.
- Home full-page screenshots show the sticky reveal track as a dark block (screenshot artefact; viewport captures are the reveal evidence).
