# Interaction notes: Direction 01 "Cinematic Editorial" (V2 prototype)

Scope (mockup): full detail pages for AFK FOREVER, Heoro and AI Generated Art #1 only. The other 11 projects are thumbnail-only samples labelled "Sample only, no detail in prototype"; a direct URL such as `#/work/cupid` shows a short scope notice.

## Routes (hash router, classic scripts, works from file://)

| Route | Content |
|---|---|
| `#/` | Identity reveal, Selected Works (3 built), archive preview index, capabilities, about, contact |
| `#/works`, `#/capabilities`, `#/about`, `#/contact`, `#/archive` | Scroll to that section of home |
| `#/work` | Archive with filters (14 thumbnails; 3 link to detail) |
| `#/work/afk-forever` | Motion-led: custom video player, 49-frame viewer with filmstrip, lightbox |
| `#/work/heoro` | Illustration-led: 15-frame sheet with lightbox, then the film |
| `#/work/ai-generated-art-1` | Image-led: large plate viewer, thumbnails, lightbox |
| `#/reveal-states` | Storyboard of the 5 reveal states, desktop and mobile |

## Identity reveal (five stages)

1. Quiet stage: dark stage, hairline rules draw in, light only. Visible "Skip to selected works" link from the first frame.
2. Portrait: arched plate rises, amber bloom.
3. Name: four name words slide up from masks.
4. Identity points: four dots on the portrait, leader lines draw to labels (Design, Video Editing, AI, Photography). The Design callout opens automatically.
5. Settled: tagline "It is truly an honor to collaborate with you" and the "Selected works" button appear; scrolling on leaves the sticky stage.

Driven by scroll progress through a 400vh track; transitions are time-based, so quick scrolling cannot leave a half-drawn state. Scrolling back up reverses the stages and closes callouts.

Callouts (desktop): click a dot or label to open; only one open at a time; click the same one, click elsewhere, or press Esc to close (focus returns to the label). Each callout links to real work: Design to AFK FOREVER, Video to Heoro, AI to AI Generated Art #1, Photography to the archive. Corner captions fade when a lower callout opens so text never overlaps.

Mobile (stage narrower than 760px): dots are decorative; four 44px chips open a bottom sheet with the same text and link.

Markers and chips are `inert` until stage 4, so keyboard users never tab into invisible controls.

## Reduced motion

Automatic via `prefers-reduced-motion: reduce`, or manual via the "Reduce motion" button in the nav and menu (`aria-pressed`, persisted as `d01-rm` in localStorage). Result: stage 5 shown immediately, no 400vh scroll track, no transitions or entrance animations, instant scrolling.

## Storyboard

`#/reveal-states` renders the same Reveal component five times per layout, frozen at each stage (state 4 with Design open, state 5 with Video open), scaled with a CSS transform from fixed 1280x800 and 390x780 canvases. Frames are `inert` and read-only.

## Archive filters

Category: All, Design, AI, Photography, Other projects (mapped from the catalogue's own types; Photography only for Photo Project #1, whose description says photography). Media: Any, Has video, Stills only. Chips use `aria-pressed`; the count line is `aria-live`; combinations with no result (e.g. Photography + Has video) show an empty state with a Reset button.

## Video player (AFK FOREVER, Heoro)

`preload="none"`, poster, muted by default, no autoplay. Buttons: play/pause (large overlay and bar), range scrubber with time readout, mute/unmute, fullscreen. Keyboard on the player: space/k play, m mute, f fullscreen. The file is fetched on first play.

## Viewers and lightbox

AFK: large frame, prev/next, filmstrip, left/right arrow keys. AI: large plate, prev/next, thumbnail grid. Heoro: sheet tiles open the lightbox directly. Lightbox: opens from the focused button (Enter), arrows to move, Esc to close, Tab cycles inside it, focus returns to the opener, background regions set `inert` while open, counter "NN / total".

## Archive hover and index

Home index rows preview the real thumbnail beside the pointer (focus also triggers it); sample rows are non-links with a "sample only" tag.

## Prev/next

Cycles through the three built projects only (AFK, Heoro, AI).

## Known interaction limits

- Storyboard desktop frames at thumbnail size show callout copy very small and the top callouts touch the frame top; the live reveal is correct.
- Hover preview is mouse-only (hidden on touch).
