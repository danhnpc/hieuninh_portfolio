# Concept 3 browser review

Open [the prototype](index.html) directly from this workspace. Keep the original media directory in place. Use the footer storyboard to inspect each stage independently.

| Chromium viewport | Film | Expanded portrait | Archive | Motion | Stills |
| --- | --- | --- | --- | --- | --- |
| 1440 × 960 | [View](evidence/1440-intro.jpg) | [View](evidence/1440-identity.jpg) | [View](evidence/1440-work.jpg) | [View](evidence/1440-afk-forever.jpg) | [View](evidence/1440-ai-generated-art-1.jpg) |
| 768 × 960 | [View](evidence/768-intro.jpg) | [View](evidence/768-identity.jpg) | [View](evidence/768-work.jpg) | [View](evidence/768-afk-forever.jpg) | [View](evidence/768-ai-generated-art-1.jpg) |
| 390 × 844 | [View](evidence/390-intro.jpg) | [View](evidence/390-identity.jpg) | [View](evidence/390-work.jpg) | [View](evidence/390-afk-forever.jpg) | [View](evidence/390-ai-generated-art-1.jpg) |

## Results

- Local Chromium decoded the 3840 × 2160 film, approximately 16.2 seconds long. Muted start, play with sound, mute and skip worked. Halfway through the viewport, volume and opacity both measured 0.5 at each width.
- Seeking near completion advanced the idle page. Recent keyboard input suppressed advancement. Clicking the end hint advanced the page. Returning to the top after skipping resumed playback.
- At all three widths the Video Editing point opened, category selection changed, Kien found Kiến, empty search reset worked and both project types opened. The gallery handled ArrowRight and Escape and restored focus. Reduced motion prevented autoplay.
- No horizontal page overflow at the captured states. All 14 project routes resolved their local media paths. This checks file availability, not decoding of every project clip.

## Repeating the checks

With Playwright and its Chromium browser available to Node, run node review.cjs and node film-check.cjs from this folder. The former refreshes the screenshots. These checks use local files and simulated viewports. Physical devices, Safari, assistive technology and network delivery remain untested.
