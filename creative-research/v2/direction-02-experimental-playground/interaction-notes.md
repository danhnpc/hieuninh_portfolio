# Interaction notes: Concept 02

## Intro (follows ../INTRO-VIDEO-SPEC.md)
- map_effect.mp4 fixed full screen, object-fit contain, preload metadata. Autoplays muted; "Play with sound" (yellow circle) sets muted=false and volume 1. Sound only after that click.
- Scrolling the first viewport fades video opacity and volume together while a blue veil fades in; fully past = pause and hide the layer; scrolling back up resumes.
- Hint card appears about 3 s before the end; click smooth-scrolls one screen.
- Auto-scroll: once per page load when the first playthrough ends (ended, or loop wrap on the first pass), only if scrollY < 0.5 x viewport height and no scroll/wheel/touch/key/pointer activity for 2 s. Not under reduced motion. Never 5 s after the hint.
- Controls: Sound on/off toggle (aria-pressed), Skip intro (jumps to the reveal and focuses the name). Reduced motion: still frame at 0.5 s, no autoplay, no fade (cut at 50 %), hint always visible.
- Mobile: object-fit contain kept (the clip is 16:9 with text near the left edge); portrait phones show a letterboxed band on the ink backdrop and the play button sits below it.

## Identity reveal (5 stages, no scroll hijack)
Starts once when 45 % of the stage is visible. 1 quiet stage, 2 portrait flips in, 3 name tiles snap in, 4 four markers orbit the portrait and Design opens, 5 settled with tagline, Selected works button and peeking tiles. Stage dots jump to any state, Replay reruns, Skip jumps to Selected Works. Panel: one shared panel; open by clicking/tapping/Enter/Space a marker (desktop) or chip (narrow), close with x, Esc (focus returns to the trigger) or click-away. Narrow containers use chips plus a bottom sheet. The route #/reveal-states renders all five stages at desktop and mobile size with the same component, frozen.

## Pages
- Home: intro, reveal, pinboard of the 3 built projects (pointer tilt on mouse only), archive preview (14 thumbnails, 3 linked, 11 "Sample only"), capabilities, about, contact.
- Archive: category, media and view filters (aria-pressed, live count, empty state); Pinboard or List; only 3 links.
- AFK FOREVER: click-to-play film (preload none) plus a 49-spread page-flip book: Prev/Next, slider, arrow keys, drag, Flip through (auto), all-spreads sheet, lightbox.
- Heoro: film plus a fan of 15 frames: click, arrow keys, Prev/Next, lightbox; becomes a swipeable strip on narrow screens.
- Neopets Faeries Fragments: key art, two portrait stills as a sticker pair, click-to-play film, lightbox.
- Lightbox: focus trap, Esc, arrows, background inert, focus returns to the opener.
- Player keys: K play, M mute, F fullscreen, arrows seek.
- Unbuilt project URLs show "Sample only, no detail in prototype". Unknown project URLs show Not found.
