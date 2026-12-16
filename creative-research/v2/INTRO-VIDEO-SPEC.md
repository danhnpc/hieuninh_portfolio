# Shared opening video intro — used by every V2 concept (owner decision, 2026-12-13)

Same behaviour in all concepts so they compare fairly; only the styling of the controls/hint follows each concept's visual language.

Source behaviour: V1 `Editable Portfolio Website_files/js/background-video.js`, `background-video.css`, V1 `index.html` lines 31–45.

1. Full-screen fixed video `Editable Portfolio Website_files/Video/map_effect.mp4` (29 MB), `object-fit: contain` (document the mobile choice), `preload="metadata"`, `playsinline`.
2. Centred play button + "Scroll down to see more" text. Before any click the video autoplays **muted** (browsers block sound without a user gesture); if autoplay is blocked, show the first frame + play button. Clicking play turns sound on (volume 1).
3. Scrolling through the first viewport fades the video opacity and volume from 1 to 0 with scroll progress while a dark overlay fades in. When fully scrolled past, the video pauses; scrolling back up resumes it.
4. About 3 s before the end a scroll hint appears; clicking it smooth-scrolls one screen down.
5. **Auto-scroll when the video ends (owner decision):** when the first playthrough ends (`ended`, or the loop wraps to 0 on the first pass) and the visitor is still in the intro (scrollY < 0.5 × viewport height) and has not scrolled or interacted with the page in the last ~2 s, smooth-scroll one screen down to the Identity Reveal. Do it once per page load. V1's "auto-scroll 5 s after the hint" is NOT used. After the auto-scroll the video keeps the V1 fade/pause behaviour.
6. Also visible: "Skip intro" (jumps to the reveal) and a mute/unmute toggle, both keyboard reachable.
7. Reduced motion (`prefers-reduced-motion` or the on-page toggle): no autoplay, still frame + play button, no scroll-linked fade, no auto-scroll.
8. After the intro, the page lands on the quiet first stage of that concept's Identity Reveal.

Test: muted autoplay, play with sound, scroll fade (opacity + volume), pause/resume, hint click, auto-scroll after the end, auto-scroll suppressed if the user has scrolled, skip, mute, reduced motion. Video duration can be read from `video.duration`; to test the end quickly, set `currentTime` near the end in the DevTools session.
