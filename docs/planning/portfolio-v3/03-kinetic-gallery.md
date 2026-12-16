# Concept 03 — Kinetic Gallery

**Creative family:** Minimal Spatial Exhibition / Editorial Archive / Scroll-driven Gallery  
**Concept status:** Production-minded interactive prototype direction (V3)  
**Required technologies:** Astro + TypeScript + GSAP + ScrollTrigger + Three.js

## 1. Concept premise

Treat the portfolio as a carefully curated digital exhibition. The visitor does not simply scroll through a conventional grid: selected artworks, video screens, and project frames move through a sequence of gallery-like spaces.

The direction should remain minimal and content-first. Motion creates rhythm and helps the visitor focus on individual works. It should not become a complicated 3D game or an interaction that makes browsing difficult.

## 2. Desired impression

- Curated, contemporary, calm, and spatial.
- Minimal interface with a strong sense of progression.
- A portfolio that feels like visiting a small, well-designed exhibition.
- Different media formats presented with equal care.

## 3. Visual language to research

Research real references covering:

- Digital art exhibitions and spatial galleries.
- Horizontal and vertical scroll-linked galleries.
- Pinned panels and scrollytelling sequences.
- 2.5D and 3D media frame compositions.
- Minimal photography and motion-design archives.
- Interactive project cards and media focus transitions.

Look for references where spatial movement improves the viewing experience. Avoid gallery experiences that hide titles, make hit targets hard to find, or require disorienting camera movement.

## 4. Hero and shared Identity Reveal

The original V1 intro video is mandatory and remains the first experience. It transitions into this direction's gallery-like identity foyer.

Proposed sequence:

1. **Gallery foyer:** a restrained environment with a small number of frames or architectural elements.
2. **Avatar exhibit:** the actual portrait appears as the first curated piece, possibly within a frame or floating panel.
3. **Name as exhibition title:** the owner's name and short identity statement appear as a gallery title or wall typography.
4. **Identity points:** markers appear as exhibit labels or annotations linked to capabilities.
5. **Callouts:** selecting an identity point opens a concise curator-style note or related visual preview.
6. **Transition:** the foyer expands or rearranges into the selected-project exhibition.

The identity sequence must still communicate personal identity clearly; do not let the gallery metaphor obscure the owner's name or role.

## 5. Required Three.js role

Three.js is a core requirement for this direction. Build a visible spatial exhibition scene containing three project frames/panels or a small gallery environment. Use perspective, depth, camera movement, and intentional frame positioning to support the exhibition narrative.

The three selected projects should each have a meaningful role in the 3D gallery:

- A video screen or motion panel for the video-led project.
- An artwork frame or image panel for the image-led project.
- A third exhibit type adapted to the selected project's actual media.

The visitor should be able to focus or select an exhibit. The selected frame may move forward, enlarge, or transition into a DOM-based project detail view. The 3D environment must not become a barrier to opening or viewing the work.

## 6. GSAP + ScrollTrigger motion language

Use GSAP + ScrollTrigger for:

- A pinned gallery stage across a controlled scroll interval.
- Scroll-scrubbed movement of frames along a spatial or editorial path.
- Focus transitions where one project advances while others recede.
- Section transitions that rearrange frames into a listing/archive layout.
- Staggered labels, titles, and exhibit annotations.
- A transition from the 3D gallery into a readable project detail page.

Different sections may use different motion behaviors: vertical reveal, horizontal frame travel, depth movement, or a gallery-to-grid transformation. Do not make every section a pinned horizontal carousel.

Preserve native browser scrolling. Do not hijack the wheel or force a fixed scroll speed. Ensure the experience works in reverse and does not trap the visitor inside a long pinned sequence.

## 7. Selected-project presentation

Use exactly three projects selected from V1 after the shared asset audit. The same three projects must appear in all concept prototypes.

The gallery should demonstrate the strengths of mixed media:

- The video-led project should appear as an actual video-capable screen with a poster and intentional playback controls.
- The image-led project should be displayed at a scale and aspect ratio that respects the artwork.
- The third project should test a complementary format such as sequential illustration, campaign visuals, photography, or another verified asset type.

Do not force all three projects into identical rectangular thumbnails. The exhibition should adapt frame treatment while maintaining a coherent system.

## 8. Project listing and detail hypothesis

**Listing:** a kinetic exhibition that resolves into a clear archive/grid. Visitors must be able to browse all three selected works, understand categories, and open a project without guessing.

**Detail:** a focused viewing room for one project. The 3D gallery may provide the entrance transition, but the detail page should prioritize the project itself: full media, context, role/tools where verified, process, gallery, and final result.

Use actual media aspect ratios and avoid unnecessary cropping. A video must have a poster/fallback and clear playback behavior.

## 9. Interaction principles

- Project frames support pointer hover, keyboard focus, and touch selection.
- Selecting an exhibit clearly identifies the active project.
- Provide direct navigation to project detail; do not rely exclusively on drag gestures.
- Gallery controls should include obvious previous/next or focus affordances where appropriate.
- Avoid excessive cursor-following, camera wobble, and continuous movement that competes with the media.

## 10. Mobile interpretation

Mobile should become a deliberately simplified exhibition, not a compressed desktop 3D room:

- Convert spatial frames into a vertical sequence or lightweight stacked scene.
- Reduce or remove long pinned sections.
- Keep project selection and opening straightforward.
- Reduce scene geometry, texture sizes, render resolution, and continuous animation.
- Keep the actual project media large and readable.

## 11. Risks to investigate

- A spatial gallery may slow down access to the projects.
- Horizontal/pinned sequences can be uncomfortable or confusing on touch devices.
- Three.js frames may compete with the actual artwork or video.
- The concept may feel like a demo rather than a usable portfolio if navigation is not clear.

Test the transition from gallery browsing to conventional project detail early.

## 12. Success criteria

This concept succeeds if visitors feel they are exploring a curated exhibition while still being able to find, understand, and open each work quickly. The 3D gallery should improve scale, focus, and storytelling—not add friction.

Follow all shared requirements, workflow, quality gates, video rules, project selection rules, performance constraints, prototype-to-production continuity rules, and review deliverables in [`README.md`](./README.md).

## 13. Prototype-to-production continuity (V3)

This concept is not a disposable visual demo. Its interactive prototype must be built in the same **Astro + TypeScript + GSAP + ScrollTrigger + Three.js** stack intended for the final portfolio.

Implementation expectations:

- Build this direction as an isolated concept route/module inside the shared Portfolio V2 Astro application. Do not create a separate throwaway app for this concept.
- Keep concept-specific components, styles, GSAP timelines, and Three.js scene code isolated under a clearly named concept area so the selected direction can be retained without carrying unrelated concepts into production.
- Reuse shared foundations where appropriate: the original intro-video experience, the audited three-project content set, media components, accessible controls, and common page utilities.
- Use real selected-project media and working browser interactions. Avoid fake controls, dead-end buttons, placeholder-only media, or interactions that only look functional.
- Keep code readable, typed, modular, and maintainable. Use lifecycle-safe initialization and cleanup for GSAP and Three.js, and avoid leaking animation loops, event listeners, or WebGL resources.
- Keep the prototype scope intentionally limited to the agreed three projects and required views. Do not prematurely implement every future portfolio section or every project from V1.

After a direction is selected, continue development from that direction's existing codebase. **Do not switch frameworks or rebuild the approved experience from scratch as a normal next step.** The selected prototype should be production-hardened through refinement, refactoring, accessibility work, responsive completion, content expansion, SEO, performance optimization, and testing.

A documented technical blocker may justify a targeted architectural change, but a framework rewrite is not part of the planned workflow.

