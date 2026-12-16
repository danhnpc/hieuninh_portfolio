# Concept 02 completion report

Open [Typographic Gravity](http://127.0.0.1:4321/concept-02/) from the [concept switcher](http://127.0.0.1:4321/). Both are available from the existing Tailscale Serve listener for devices on the tailnet.

## Implementation

The original V1 opening film leads into a light editorial grid. The real portrait appears as a small print beside a large two-line name. As visitors scroll, an extruded H rotates face-on and the three fields of work become available as native HTML disclosures. The homepage then opens into wide film, vertical artwork, and book chapters.

The archive and all three details use the same catalog as Concept 01. Cupid shows its original lyric video and process boards, Neopets Faeries Fragments presents both tall artworks without cropping, and AFK FOREVER shows its source character, spread and AR plates with the original film. [Shared V1 selection and audit](research/selected-projects.md)

I used the installed Be Vietnam Pro for both the display and supporting text to preserve the Vietnamese name with a local font. Weight, spacing, scale and composition give the display text its own role. The 3D letter is a custom outlined H made from lightweight beveled geometry, with an HTML letter fallback. [Reference research and alternatives](research/02-reference-index.md)

## Validation

| Check | Result |
| --- | --- |
| `npm run check` and `npm run build` | 27 files checked with zero diagnostics and 11 static pages generated. Vite warned that the lazy Three.js chunk is about 559 kB minified. |
| Intro | Verified original muted 4K playback, Skip Intro, idle end handoff, mocked blocked autoplay with manual retry, and missing-file recovery. |
| Identity | Verified visible Three.js output changed between the initial and revealed poses, type and portrait reversed with scroll, Enter and Escape worked, and touch activated the notes. A direct note link worked with WebGL disabled. |
| Projects and accessibility | Three real details loaded and both project films played. Chromium reviewed 1440 px and 390 px layouts and checked 320 px routes for overflow. Seven automated WCAG A/AA states passed in the production browser review. Native notes and detail links worked with JavaScript disabled. |
| Shared preview | Both concepts returned HTTP 200 locally and through the existing Tailscale Serve host. The intro file matches the original SHA-256. |

Testing used Windows Chromium via Edge with software WebGL and mobile emulation. Physical phones, Safari, Firefox, and screen readers are outside this test pass. Approved alternative captions or full transcripts for the source films and lower-end device performance remain production work. [Vercel interface audit](02-web-design-audit.md)

## Preview and evidence

From the repository root, start the preview:

```powershell
cd creative-research/v3
$env:ASTRO_TELEMETRY_DISABLED = '1'
npm run dev -- --host 127.0.0.1 --port 4321
```

Run `node scripts/typographic-review.mjs` in the app directory to repeat the browser review. Set `PORTFOLIO_PREVIEW` to the production preview address to test the build and pass `--record` to refresh the recordings.

| State | Evidence |
| --- | --- |
| Homepage | [Full page](evidence/typographic-full-page.jpg) · [Opening](evidence/typographic-intro.jpg) · [Identity](evidence/typographic-identity.jpg) · [Callout](evidence/typographic-callout.jpg) |
| Work | [Archive](evidence/typographic-archive.jpg) · [Cupid](evidence/typographic-detail-cupid.jpg) · [Neopets](evidence/typographic-detail-neopets-faeries-fragments.jpg) · [AFK FOREVER](evidence/typographic-detail-afk-forever.jpg) |
| Responsive and fallback | [Mobile](evidence/typographic-mobile.jpg) · [Mobile notes](evidence/typographic-mobile-callout.jpg) · [No WebGL](evidence/typographic-fallback.jpg) |
| Recordings | [Intro to identity](evidence/typographic-intro-to-identity.webm) · [Scroll and callout](evidence/typographic-scroll-interaction.webm). The intro recording seeks to the last 2.7 seconds. |

## Handover

If selected, retain the existing Astro routes, the shared catalog and intro, and the typographic components and styles under `src/concepts/typographic/`. The letter geometry and on-demand render lifecycle live in `letterform.ts`; the reversible ScrollTrigger timeline and disclosure link state live in `motion.ts`. Concept 01 presents identity through a framed portrait. Concept 02 makes the name and letterform dominant and uses smaller portrait and note placements. Compare them with Concept 03 before selecting a production direction.
