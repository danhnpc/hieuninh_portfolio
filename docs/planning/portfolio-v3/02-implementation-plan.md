# Concept 02 implementation plan — Typographic Gravity

Build Concept 02 in the existing Astro app at `creative-research/v3`. Use the [V3 README](./README.md) and [Concept 02 brief](./02-typographic-gravity.md) as acceptance criteria. The working hypothesis is an editorial display whose grid, type, and physical letterform determine the experience.

## 1. Research and choose a direction

Read the installed Vercel Labs `frontend-design` skill in the app and the workspace `web-design-guidelines` skill. Inspect at least three live references spanning a type specimen or foundry, a motion-led editorial composition, and dimensional type or print. Capture the exact views under `evidence/` with a Concept 02 prefix. Document the URL, observed behavior, useful principle, and elements to avoid copying in `research/02-reference-index.md`.

Compare three variations before building: a rigid editorial grid broken by a dimensional H derived from Hiếu; a portrait clipped between shifting title layers; and a kinetic word stack that resolves into the work index. Start from the first hypothesis because the H gives the Three.js scene a personal role and the grid keeps annotations and projects easy to scan. Keep the strongest choice after research. Test the chosen display and body fonts with **Ninh Phan Quang Hiếu**, including the actual italic and weight used, and record the decision. Start with a pale neutral field, near-black type, and one saturated print accent. Use distinct display typography and project composition to differentiate from the sculptural bronze exhibition.

## 2. Wire the routes and shared content

Add `/concept-02/`, `/concept-02/work/`, and three `/concept-02/work/[slug]/` pages. Show Concept 02 as available on the existing switcher at `/`. Use base-aware URLs. Put new style, interaction, and rendering logic in `src/concepts/typographic/`. Reuse the shared catalog, media components, and original 4K intro. Add narrowly scoped layout or intro customization where needed, with existing defaults intact. Verify Concept 01 links and playback after touching any shared code.

Use [the existing audited selection](./research/selected-projects.md) with unchanged titles, descriptions, credits, and local media. Cupid supplies the motion chapter, Neopets Faeries Fragments the paired vertical artwork, and AFK FOREVER the illustrated book and film chapter. Keep the existing localhost and Tailscale Astro settings intact. Leave V1, V2, and the Concept 03 scope alone.

## 3. Build the experience

1. Use the shared opening film, with the same muted autoplay, skip, play/pause, guarded end handoff, and visibility and error behavior. Fit the controls to the new palette if needed. The film should hand off to a quiet editorial field. Keep the original film and controls legible at phone widths.
2. Reveal the actual portrait as a small printed plate or intersecting image strip, then stage the full name in large readable HTML type. Progressively reveal three HTML markers connected to the verified identity notes. Support click, tap, Enter/Space, Escape, visible focus, close/focus return, and a working link to the associated project. Provide readable static notes without JavaScript.
3. Make Three.js render one dimensional letterform that belongs to the identity. Derive its form from the chosen typography or make a purposeful H with bounded geometry. Use GSAP and ScrollTrigger to turn the glyph from edge to face as the title locks to its grid. Pass scroll progress into the scene. Use a small, purposeful fine-pointer response when suitable. Provide a CSS or HTML poster in the same position, lazy-load when near view, cap DPR, reduce render cost on mobile, and stop rendering when hidden or offscreen. Handle unavailable or lost contexts and dispose of renderer, geometries, materials, listeners, and animation contexts.
4. Use a short, reversible scrub for the desktop name and letterform, then compose the work transition through a type edge, rule, or mask. Give the project chapters distinct visual and motion rhythms. On mobile keep normal document flow, simplify cuts, and place annotations inline. Reduced motion must show a complete readable composition without pinning or autoplay. Ensure early skip and keyboard navigation can reach the work directly.
5. Make Cupid a wide film chapter with its original playable video in the detail view, Neopets an uncropped pair of vertical prints, and AFK a spread-led chapter with original stills and film. Build a scan-friendly type-led archive. Every project gets a navigable detail with real media, source context, and navigation. Make at least one a full narrative using verified process imagery.

## 4. Verify and capture

Run the Astro check and production build. In a browser, verify the switcher and both live concept links, desktop and mobile stage composition, intro playback/skip/idle-end/failed media paths, reverse scroll, active/collapsed keyboard and touch notes, and project pages/media. Test WebGL available and unavailable, reduced motion and no JavaScript, and a 320 px viewport without horizontal scrolling. Check console and network output, and run an accessibility review using the Vercel bundled guidelines and automated checks where applicable. Record untested browsers or hardware distinctly.

Save screenshots for the intro, full page, identity/callout, archive, detail, mobile, and fallback plus short recordings for intro-to-identity and one forward/reverse scroll interaction. Use Concept 02-specific filenames. Deliver `02-completion-report.md` with routes, commands, evidence, audit, test results, and a handover note describing what to retain if selected. Link the report from the README after verification. The full comparison is due after Concept 03.
