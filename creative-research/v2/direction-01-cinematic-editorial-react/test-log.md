# Test log

Environment: `npm run dev` (Vite 8, React 19.3.1) at http://127.0.0.1:5173/, headless Edge driven over CDP (chrome-devtools MCP), 1440x900, 768x1024 and 390x844 (mobile emulation, DPR 2, touch). Date 2026-12-13.

## Build and types
- `npx tsc --noEmit`: no errors. `npm run build`: passes (main JS 278 kB, 90 kB gzip; ProjectPage chunk 16 kB; Storyboard chunk 2.5 kB). Re-run after the last code edit.
- The production build was not opened in a browser (`npm run preview` not run).

## Console, React warnings, network
- Fresh loads and walks through home, archive, three cases, a sample case (`cupid`), an unknown route and the storyboard: no console errors or React warnings in the final run.
- Found and fixed: `Uncaught (in promise)` from the fullscreen request being refused in headless mode.
- Once the app blanked after a hot-reload edit of `Player.tsx` ("useNavigate outside RouterProvider"). A hard reload fixed it and it did not recur on fresh loads; treated as a Vite HMR artefact, not reproduced otherwise.
- Network: no 404 or failed request in the inspected log (306 requests on one session: modules, WebP derivatives, fonts, `Video/map_effect.mp4`, `Video/ARK.mp4` 206/304, originals `AFK/10.png`, `AFK/11.png`, `Heoro/*.jpg` only when the lightbox or heroes asked for them).

## Interactions verified
| Area | Result |
|---|---|
| Intro | Verified earlier against the spec test list: play with sound, skip, sound toggle, scroll fade and pause/resume, hint, first-end auto-scroll. Idle-time suppression of the auto-scroll is implemented but not separately tested |
| Reveal 5 stages | Screenshots desktop and mobile for each stage; callout open on stage 4; no overlap between labels, card, skip and progress at 1440 (bounding-box check) |
| Card to detail morph | Click on reel card: view-transition groups `work-media-afk-forever` and `work-title-afk-forever` created; animation paused at 300ms and captured (`evidence/06-morph-mid-1440.png`); finished on the case page at scrollY 0 |
| Prev/next case | Next went to Heoro, Prev back to AFK FOREVER; transition pseudo-elements present |
| Back to archive | Group/image-pair for the shared names present; landed on `#/work` with 14 cards |
| Player | Play, pause, seek slider (50% gave 0:24 of 0:48), Space toggles, M mutes, ArrowRight +5.3s, K pauses, controls update time. Fullscreen button runs but headless refuses fullscreen, so fullscreen itself is not confirmed |
| Gallery | Right/Left/End/wrap, filmstrip click to frame 10, thumbnail and original names correct |
| Lightbox | Opens as modal dialog with focus on Close, original `10.png` loads, arrows step, Esc/Close/backdrop close and return focus to Full size (after fix) |
| Archive | Filter AI shows 4, Full cases 3 (all links), All 14; search with no match shows empty state and Reset restores 14; search "từ" not re-run after a first query used "tử" (my typo, 0 results is correct for "tử") |
| Mobile menu | Opens at 768 and 390, focus on Close, links 64px high, link navigates and closes, Esc returns focus to Menu |
| Reduced motion | Toggle sets `html.rm`, stores preference, intro video paused, reveal at stage 5, no view-transition animations started on card click. Turned off again to restore |
| Unknown route | Not-found page renders |

## Overflow (`scrollWidth` vs `clientWidth`)
- 1440: no horizontal overflow on `/work`, three cases, a sample case, unknown route, storyboard, home.
- 768: home, archive, three cases: none.
- 390: found 413px on AFK FOREVER and Heoro (player bar and grid min-content) and 408px on the storyboard. Fixed; re-measured 390 on all three. Archive, AI case, sample case, home already 390. Strip lists scroll inside their own container by design.

## Evidence
35 files in `evidence/`: intro (1440, hint, 390), reveal stages 1 to 5 desktop and mobile, home selected works x3 widths, archive x3, three cases x3 widths, mid-morph, lightbox 1440 and 390, mobile menu 768 and 390, storyboard, reduced motion.

## Not verified or not done
- Real mobile devices, Safari, Firefox: not run. Only Chromium (Edge) engine.
- Playing audio: headless cannot confirm the sound is audible; volume/mute values were checked, not heard.
- The mid-morph frame is a paused CSS animation at 300ms, not a free-running capture; directional slide look (nav, next/prev, frames) was verified by pseudo-elements existing, not by frames.
- No screen reader pass. No complete Tab-order walk (only Escape, arrows and focus-return checks).
- Lightbox 768, storyboard 768/390 screenshots, reveal at 768 and intro at 768 not captured.
- OS-level `prefers-reduced-motion` not emulated (tool lacks it); the toggle and CSS media query share the same rules.
- Idle-time suppression of the intro auto-scroll untested.
