# Interaction notes

## Intro (per `../INTRO-VIDEO-SPEC.md`)
Muted looping map video plays behind the page, with a play-with-sound button centred, "Skip intro" bottom-left and a Sound on/off control bottom-right. Pressing play restarts with sound. Scrolling fades the video (opacity and volume together, written to refs in a rAF handler, no per-frame React state) and pauses it when fully faded; scrolling back resumes it. About 3 seconds before the first end a "scroll" hint appears; once, at the first end, the page auto-scrolls to the reveal if the visitor is still near the top and has been idle for over 2 seconds. Reduced motion pauses the video, shows "Motion reduced. Press to play".

## Identity Reveal (scroll-driven, 300svh track, sticky stage)
Five stages at progress 0 / .05 / .2 / .36 / .56: 1 quiet stage, 2 portrait, 3 name, 4 identity points, 5 settled. "Skip to selected works" and a stage progress label are always present. Wide layout: dots on the portrait, hairline leaders, a label list and one fixed-slot callout card. Narrow layout: 2x2 chips (at least 48px high) and the same card. Only one callout is open at a time, so callouts cannot overlap. "Design" auto-opens at stage 4. Click or tap a label toggles; Esc or tapping away closes and returns focus to the label. The card content swaps with a keyed view transition (`fade-in`/`fade-out`). Each callout links to real work in the archive.

## Card to detail morph (signature)
Reel cards (home) and archive cards share names `work-media-<slug>` and `work-title-<slug>` with the case hero and the case title. Links add transition type `nav-forward`; Back adds `nav-back`. Media uses `.morph`, the title uses `.text-morph` (old raster hidden, new text drawn at full resolution). Previous/next case tiles cycle the three built cases with `.next`/`.prev` slides. Archive filters and search run in `startTransition` with list-identity transitions on cards. Gallery frames use `.frame-next`/`.frame-prev`. Browser back/forward carries no type, so only the untyped morph plays.

## Case pages
- AFK FOREVER: custom player (Space/K play, M mute, F fullscreen, arrows seek 5s, seek slider, Unmute/Fullscreen buttons), then 49 frames: viewer (Left/Right/Home/End, wraps), pager, filmstrip, Full size lightbox.
- Heoro: player, then 15 illustrations in the same gallery.
- AI Generated Art #1: 11 plates shown uncropped, cover shares the morph, Full size loads the original PNG.
Role, client, year and credits are shown as dashed "Placeholder: owner to confirm" boxes.

## Lightbox and menu
Native `<dialog>` with `showModal()`: focus trap, Esc, inert background, backdrop click closes, arrows step, focus returns to the Full size button. Mobile menu is a native dialog; links close it and navigate.

## Archive
Filters All / Full cases / Design / AI / Photography / Other projects with counts and `aria-pressed`; search by name or description (deferred value); live count; empty state with Reset. The 11 non-built projects are static articles marked "Sample only, no detail in prototype".

## Reduced motion
Header toggle stored in `localStorage` (`d01r:prefs`), mirrored as `html.rm`, plus the OS media query. Both zero the VT durations; the intro video stays paused; the reveal is shown at stage 5 with no scroll track.
