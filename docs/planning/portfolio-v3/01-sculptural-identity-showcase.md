# Concept 01 — Sculptural Identity Showcase

**Creative family:** Spatial / Sculptural / Cinematic Minimalism  
**Concept status:** Production-minded interactive prototype direction (V3)  
**Required technologies:** Astro + TypeScript + GSAP + ScrollTrigger + Three.js

## 1. Concept premise

Present the portfolio owner's identity as a carefully art-directed digital sculpture or spatial installation. The experience should feel minimal on the surface, but rich in depth, lighting, materials, and movement.

This direction consolidates the strongest ideas from **Orbital Atelier** and the earlier **Sculptural Identity Showcase** proposal. They share a central 3D identity object, a spatial environment, and connected information points; keeping them separate would create two overlapping directions.

The inspiration is structural rather than literal: a strong central object, oversized typography behind or around it, atmospheric layers, and interactive hotspots connected to concise information cards. Do not copy the supplied Zenin product page, its product object, mountain landscape, branding, exact layout, or color treatment.

## 2. Desired impression

- Refined, confident, mysterious, and memorable.
- Minimal interface chrome with a strong sculptural focal point.
- Cinematic depth without turning the whole site into a dark 3D game.
- A personal identity that feels designed, not like a conventional résumé hero.

## 3. Visual language to research

Research real references covering:

- Sculptural product showcases and dimensional art direction.
- Minimal 3D portfolio experiences.
- Editorial typography layered behind 3D objects.
- Interactive hotspots and annotation systems.
- Spatial exhibitions and art installations.
- Portrait presentation and identity-led portfolio heroes.

For every reference, record the exact page/section and the observed behavior. Separate useful principles from visual details that should not be copied.

## 4. Hero and shared Identity Reveal

The original V1 intro video must play first. After it completes or the visitor proceeds, transition into this concept's identity environment.

Proposed sequence:

1. **Atmosphere:** a restrained 3D environment appears—subtle depth, sculptural surfaces, controlled lighting, and negative space.
2. **Avatar object:** the real portrait enters as a framed, dimensional, or integrated sculptural object. Do not invent a 3D likeness of the person without an approved asset; a real portrait in a designed frame is acceptable.
3. **Name:** the owner's name appears as large editorial typography, layered with or positioned behind the central object.
4. **Identity points:** markers appear around meaningful parts of the composition. Each marker represents a verified capability or identity topic.
5. **Callouts:** selecting a marker reveals a connected information card with a concise explanation and, where suitable, a relevant project preview.
6. **Transition:** the central object and its surrounding elements reconfigure into the selected-project presentation.

The marker-to-callout relationship should be clear. Use HTML controls for accessible hit targets and information; Three.js should render the 3D scene and spatial visual elements.

## 5. Required Three.js role

Three.js is a core part of this concept, not an optional enhancement.

Build one high-quality identity scene containing a central sculptural element or stage. It may use a designed portrait frame, abstract material object, floating media frame, restrained environment geometry, and intentional lighting. The scene should respond to scroll progress and may respond subtly to pointer movement.

The 3D object must support the narrative: identity, capabilities, and the transition into creative work. Avoid generic particle fields, random floating cubes, or excessive orbital spheres unless the research justifies them.

## 6. GSAP + ScrollTrigger motion language

Use GSAP timelines controlled by ScrollTrigger to coordinate:

- The intro-to-identity handoff.
- Avatar entrance and spatial settling.
- Name reveal and depth relationship.
- Sequential marker appearance.
- Callout activation and dismissal.
- Camera/object movement during the pinned identity sequence.
- Transformation from identity scene to selected projects.

A pinned stage may be used for a defined scroll interval. Preserve native scrolling and provide a clear exit from the pinned sequence. The animation should reverse coherently when the visitor scrolls upward.

## 7. Selected-project presentation

Use exactly three projects selected from V1 after an asset audit. The three projects must be identical across all concepts.

This direction should present projects as curated sculptural media objects:

- The video-led project may appear as a large framed screen with a poster and deliberate playback behavior.
- The image-led project may appear as a dimensional artwork panel or framed composition.
- The third project may use a mixed-media object or a connected callout if its source material supports it.

The 3D presentation must never make project titles, descriptions, controls, or media difficult to access.

## 8. Project listing and detail hypothesis

**Listing:** a restrained gallery of dimensional frames, with one clear focus at a time. On scroll, selected frames can move in depth or align into an editorial grid. Filtering must remain easy to understand.

**Detail:** open a project into a more focused presentation. Use a dominant media area, concise metadata, process images, and final output. Three.js may create a scene transition or a single project-specific visual moment, but the actual project media remains the main subject.

## 9. Interaction principles

- Hotspots work by click/tap and keyboard, not hover alone.
- Callouts must not obscure essential content or trap the visitor.
- Project frames provide clear hover/focus states and an obvious open action.
- Pointer parallax is subtle and disabled where unsuitable.
- Do not require a custom cursor to discover basic actions.

## 10. Mobile interpretation

Do not shrink the desktop 3D composition unchanged. On mobile:

- Recompose the avatar and name into a vertical arrangement.
- Reduce scene geometry and post-processing.
- Move callouts into a readable stacked or bottom-sheet pattern when needed.
- Shorten pinned scroll distances.
- Ensure touch targets are comfortably usable.

## 11. Risks to investigate

- The scene may feel like a product landing page instead of a personal portfolio.
- Too many hotspots may turn the hero into an information dashboard.
- Heavy 3D assets may delay the first meaningful content.
- A central 3D object may compete with the actual portfolio work.

Research and prototype must test these risks explicitly.

## 12. Success criteria

This concept succeeds if the visitor quickly understands who the owner is, remembers the identity reveal, can explore the callouts without confusion, and naturally reaches the three selected projects. The 3D scene should add meaning and atmosphere—not merely visual weight.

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

