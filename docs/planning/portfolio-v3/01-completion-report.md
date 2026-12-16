# Concept 01 completion report

Open [Sculptural Identity Showcase](http://127.0.0.1:4321/concept-01/) in the shared Astro app. The opening film leads to Hiếu’s portrait in a Three.js bronze relief, followed by three linked identity notes and the selected work. The archive and all three project details are available from the same app.

## Local preview

```powershell
cd creative-research/v3
npm ci
$env:ASTRO_TELEMETRY_DISABLED = '1'
npm run dev -- --host 127.0.0.1 --port 4321
```

The comparison entry is `/`, with Concept 01 at `/concept-01/` and its archive at `/concept-01/work/`. The switcher lists future previews for Typographic Gravity and Kinetic Gallery. Local review used Node 24.19.0. The telemetry environment variable lets Astro start in the managed Windows workspace without writing to AppData.

## Source and design decisions

- **Cupid** presents the original lyric film and process boards. **Neopets Faeries Fragments** uses the two uncropped vertical artwork files. **AFK FOREVER** follows the original character turnaround, final book spread, AR chapter, and accompanying film. The shared catalog preserves all three V1 titles and descriptions. [V1 audit and selection](research/selected-projects.md)
- The original opening is 16.224542 s at 3840 × 2160, with H.264 and AAC-LC. The copied MP4 and V1 file match byte-for-byte by SHA-256. The contained player leaves its embedded subtitles visible. Muted playback follows the scroll fade, and a first-playthrough handoff only runs when the opening is still in view and idle.
- The carved frame was chosen over glass and orbiting artifacts. It keeps the real portrait readable at phone widths and translates to an HTML image inside a CSS frame. Apple informed the edge lighting, NASA informed the anchored selections, and Cleveland’s museum catalog informed the object-to-label hierarchy. [Research, screenshots, and alternatives](research/01-reference-index.md)

## Verification

| Check | Result |
| --- | --- |
| `npm run check` and `npm run build` | 21 files checked with zero diagnostics. Six static pages built. The `/studies` test build prefixed navigation, script, and media URLs. Vite reported one size warning for the lazy Three.js chunk (564 kB minified, 115 kB Brotli when compressed locally). |
| Intro | Original hash, metadata, muted autoplay, play/pause, mute, scroll fade, viewport pause, early skip, guarded idle end, recent-interaction suppression, mocked blocked autoplay, missing-file recovery, and manual reduced-motion playback. |
| Identity and media | Pinned, reversible reveal and visible scroll-dependent frame movement. Pointer changes the rendered sculpture. Hotspots worked by keyboard and touch, including Escape, close focus return, and a direct `?point=ai#identity` link. The archive and its three details loaded their real media and links. |
| Fallback and responsive states | Chromium at 1440 × 900 and 390 × 844, plus 320 px width across routes. Tested reduced motion, no JavaScript, missing WebGL, and explicit WebGL context loss. The normal desktop flow produced zero uncaught JavaScript errors, console errors, or HTTP errors. |
| Accessibility | Axe passed eight states with zero WCAG 2.0/2.1 A/AA findings in its automated rules. Manual keyboard checks covered visible focus, opening and closing callouts, and access to project links. [Vercel interface review](01-web-design-audit.md) |

To repeat the production preview review, start `npm run build` and `npm run preview -- --host 127.0.0.1 --port 4322` in the app directory. Run the suite in a second terminal, using the same directory. The review runner uses installed Edge on this Windows machine. Override `PLAYWRIGHT_EXECUTABLE` for another Chromium binary if needed.

```powershell
$env:PORTFOLIO_PREVIEW = 'http://127.0.0.1:4322/'
npm run review
```

## Evidence

| View | Capture |
| --- | --- |
| Entry and full page | [Concept index](evidence/sculptural-concept-index.jpg) · [Full page in reduced motion](evidence/sculptural-full-page.jpg) |
| Intro and identity | [Original opening](evidence/sculptural-intro.jpg) · [Rendered portrait](evidence/sculptural-identity.jpg) · [Keyboard-focused callout](evidence/sculptural-callout.jpg) |
| Selected work and details | [Archive](evidence/sculptural-archive.jpg) · [Cupid](evidence/sculptural-detail-cupid.jpg) · [Neopets](evidence/sculptural-detail-neopets-faeries-fragments.jpg) · [AFK FOREVER](evidence/sculptural-detail-afk-forever.jpg) |
| Mobile and fallback | [Mobile portrait](evidence/sculptural-mobile.jpg) · [Mobile callout](evidence/sculptural-mobile-callout.jpg) · [WebGL unavailable](evidence/sculptural-webgl-fallback.jpg) |
| Recordings | [Film end and identity handoff, 5.3 s](evidence/sculptural-intro-to-identity.webm) · [Scroll forward, reverse, and open a hotspot, 5.1 s](evidence/sculptural-scroll-interaction.webm). The first recording seeks to the final 3.2 s of the original clip. |

## Production handover

Keep `src/shared/catalog.ts`, the shared `Intro.astro` and `intro.ts`, `ProjectFilm.astro`, `Artwork.astro`, and the local audited media. If Concept 01 is selected, keep `src/concepts/sculptural/` for the layout, annotation rails, ScrollTrigger choreography, and the lazy portrait renderer, and continue at its existing Astro routes. The sculpture has no external model. Its HTML image provides both the texture source and the accessible fallback.

1. Verify physical iOS Safari, Android Chrome, Firefox and screen-reader behavior. Browser evidence here is Windows Chromium via Edge with a software WebGL renderer and mobile emulation.
2. Source full transcripts or equivalent text and accessible captions for the original motion media. The opening has burned-in subtitles and all three films have text descriptions. The two project films currently have no separate timed tracks.
3. Profile first-visit media on a slow connection and GPU cost on a lower-end phone. Preserve the original intro while evaluating responsive project poster outputs and bandwidth budgets. The registry reports four moderate dependency entries in Astro’s SVG optimization chain, with no high or critical entries after upgrading Astro for this prototype. Recheck package advisories before public production.
4. Confirm final project attribution and roles with the owner and extend the catalog after a direction is selected. The source does not establish these details for all three projects.

The selected prototype can continue in the existing Astro, TypeScript, GSAP, and Three.js codebase. Production deployment requires a separate decision.
