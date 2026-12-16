# Test log: Concept 02

Method: Microsoft Edge (headless) driven over the Chrome DevTools Protocol from Node 24, opening index.html from file://. Scripts are in tests/ (README.txt). Viewports 1440x900, 768x1024, 390x844 at DPR 2 with touch emulation. The console was captured for every run (errors, warnings, exceptions, failed requests).

## Final results
| Script | Checks | Result |
|---|---|---|
| tests/check-static.js | syntax of 4 JS files, 91 referenced asset paths exist, fonts local, no prohibited fonts, no radial gradients/blur, no remote URLs, no font size under 11 px in CSS | all pass |
| tests/cdp-intro.js | 24 | all pass |
| tests/cdp-reveal.js | 47 | all pass |
| tests/cdp-app.js | 71 | all pass |
| tests/cdp-fonts-sizes.js | 18 min-font-size audits (6 routes x 3 widths) plus Vietnamese glyph render | all pass |
Console: zero errors or warnings in every run. Horizontal overflow: 0 px on home, archive, the three project pages and storyboard at 1440, 768 and 390.

## Intro (INTRO-VIDEO-SPEC.md) tests
Muted autoplay with no click; click Play sets muted=false, volume 1; scroll 50 % gives opacity 0.5, volume 0.5, veil 0.5; scrolled fully past pauses and hides, scroll up resumes; mute toggle both ways; hint appears about 3 s before the end and a click scrolls one screen; **auto-scroll one screen when the first playthrough ends and the visitor is idle (test sets currentTime to 1.2 s before the end)**; auto-scroll happens only once per page load; **auto-scroll suppressed when the visitor scrolled within 2 s; suppressed when already past 50 % of the viewport**; no forced scroll 5 s after the hint click; Skip intro lands on the reveal and focuses the name; Play, Sound and Skip reachable by Tab; reduced motion: no autoplay, still frame, no fade, cut past 50 %, play still works, no auto-scroll; mobile 390: plays muted and object-fit is contain.
Bug found and fixed while testing: after scrolling past the intro and back, playback did not resume for a visitor who relied on muted autoplay (the resume flag was overwritten on the second pause). Also a mobile CSS rule that forced object-fit: cover contradicted the spec and was removed.

## Reveal tests (each at 1440, 768 and 390)
Stages advance 1 to 5 in order; scrollY is unchanged during the sequence (no hijack); Design panel auto-opens at stage 4; Video, AI and Photo panels show their own content via marker (wide) or chip (narrow); Esc closes and returns focus to the trigger; click-away closes; Enter on a marker/chip opens; stage dot 2 jumps back and hides the panel; Replay restarts and settles again; panel CTA links to the project; reduced motion lands directly on stage 5; the on-page Reduce motion toggle works and is reversible.
Mobile layout fixes made during testing: control bar overlapping chips and sheet, large empty gap, Skip pill covering the name, small portrait. The container-query rule cannot style the container itself, so the stage padding for narrow screens is a media query.

## Pages tested
Home sections and anchors, 3 linked tiles; archive preview 14 thumbnails, 3 linked, 11 labelled "Sample only"; archive filters (Design, Photography, Has video, combined empty state, list view, aria-pressed); AFK film (lazy load, play, unmute, pause, seek), flipbook (next, arrows, slider, drag, auto flip and pause, 49 thumbnails, jump, lightbox with focus trap, Esc, focus return), prev/next links; Heoro film, 15-card fan (click, arrows with focus, Prev/Next, lightbox); Neopets stills lightbox, film; unbuilt and unknown project routes; mobile menu dialog (opens, focus inside, Esc closes); storyboard (10 frames, readable at 3 widths); AFK reduced motion (flip-through refuses and announces, page turn is an instant swap).

## Fixes from the design hook (coordinator message)
1. Undersized functional text: tokens below 11 px (.62rem and .68rem on the brand subtitle, stage label, mini cards, archive sample labels and book thumbnails) raised to .6875rem (11 px). A browser audit of every visible text node at 3 widths on 6 routes finds none under 11 px.
2. Organic clip-path: the 10-vertex star shape was replaced with a bordered rounded square; the only clip-path left is a 3-vertex triangle.
After both fixes the overflow and console checks were re-run (cdp-app.js: 0 px overflow, no console output).

## Not verified, or limited
- Only Edge/Chromium was used. Safari, Firefox and real iOS/Android devices were not tested; touch was emulated.
- Audio: the tests read muted/volume state; actual audible output was not heard. Headless Edge allowed muted autoplay; behaviour when a browser blocks autoplay was reasoned from code, not forced.
- Screen readers were not run; roles, labels, live regions and focus order were checked programmatically.
- Auto-scroll timing was tested by seeking the video near its end, not by waiting for a full 15 s playthrough.
- Fullscreen button not exercised. Page-flip drag was tested with synthetic mouse events, not a real finger.
- Contrast ratios were computed from palette hex values, not measured from rendered pixels over photos.
- Owner copy that is not verified (role, client, year, biography, location) is shown as "Placeholder" in the pages.
- Lazy-loaded thumbnails below the fold do not appear in screenshots taken before scrolling; the archive screenshot was retaken after scrolling.
- On a portrait phone the intro film is a letterboxed band (object-fit contain, per spec).
