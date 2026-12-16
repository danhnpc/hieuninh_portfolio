# Concept 02 — Typographic Gravity

**Creative family:** Minimal Editorial / Kinetic Typography / Dimensional Type  
**Concept status:** Production-minded interactive prototype direction (V3)  
**Required technologies:** Astro + TypeScript + GSAP + ScrollTrigger + Three.js

## 1. Concept premise

Make typography the primary identity and navigation material. The site should feel minimal and editorial, but not static: type moves, scales, changes depth, clips into media, and guides the visitor through the portfolio.

The direction should avoid relying on large amounts of decoration. Its visual richness comes from typographic scale, precise composition, carefully selected typefaces, image placement, and a small number of memorable motion moments.

## 2. Desired impression

- Intelligent, refined, contemporary, and expressive.
- Minimal in interface elements, bold in typographic hierarchy.
- A strong relationship between words and the creative work they introduce.
- Motion that feels intentional and typographic rather than ornamental.

## 3. Visual language to research

Research real references covering:

- Kinetic typography and type-led title sequences.
- Editorial and Swiss-inspired layout systems, including contemporary interpretations.
- Oversized typography used as a visual frame or image mask.
- Dimensional typography and 3D type installations.
- Minimal motion portfolios with carefully art-directed transitions.
- Variable fonts, display/body font pairing, and responsive type systems.

Do not assume a specific font or palette before research. Avoid defaulting to generic sans-serif combinations or overused AI-generated visual conventions.

## 4. Hero and shared Identity Reveal

The original V1 intro video remains the first experience. It then transitions into this concept's typographic identity stage.

Proposed sequence:

1. **Open field:** create a quiet visual field with intentional negative space.
2. **Avatar:** reveal the actual portrait as a typographic counterpoint—inside a letterform, between type layers, or in a deliberately offset frame.
3. **Name:** reveal the owner's name through large-scale typography, clipping, line-by-line movement, or controlled overlap.
4. **Identity points:** introduce numbered or symbolic markers aligned to words, letterforms, or short identity labels.
5. **Callouts:** selecting a marker reveals concise supporting information in a carefully designed annotation panel.
6. **Transition:** the main words fragment, slide, scale, or recompose into the selected-project section.

The layout must remain readable. Avoid making the visitor decode essential information from animated or obscured text.

## 5. Required Three.js role

Three.js is a required part of this concept. Build a meaningful typographic 3D scene, such as:

- A dimensional word or letterform that acts as the hero's spatial anchor.
- A sculptural typographic object with controlled lighting and material.
- A layered 3D word plane that reveals, masks, or frames the real portrait/media.
- A typographic object that transforms in response to scroll progress.

The 3D type must be tied to the concept's message or identity. Do not add an unrelated 3D shape simply to satisfy the technology requirement. Essential copy, navigation, identity callouts, and project metadata must remain accessible as HTML.

## 6. GSAP + ScrollTrigger motion language

Use GSAP timelines and ScrollTrigger to coordinate:

- Line-by-line, word-by-word, or character-group name reveal.
- Controlled scale and position changes across typographic layers.
- Type clipping or mask transitions into selected media.
- Scroll-scrubbed dimensional type movement.
- Pinned typographic scenes where a deliberate transformation needs time and space.
- Staggered project titles and media introductions.

The motion should emphasize hierarchy and narrative. Avoid animating every paragraph or making the page difficult to scan. Provide coherent reverse behavior when scrolling upward.

## 7. Selected-project presentation

Use exactly three projects selected from V1 after the shared asset audit. Reuse the same projects and source assets in all concepts.

Typography should help identify and frame each project without overpowering it:

- The video-led project can use a large title that reveals or frames the video poster/player.
- The image-led project can use a restrained title and generous media canvas so the artwork remains dominant.
- The third project can test a different typographic/media relationship based on its actual content.

The three projects should feel like distinct editorial chapters, not identical cards with different titles.

## 8. Project listing and detail hypothesis

**Listing:** use an editorial index with large project titles, controlled image/video compositions, and clear category metadata. Explore asymmetric alignment, overscaled numbering, or type/media overlap, but preserve scanning and filtering clarity.

**Detail:** treat each project as an editorial chapter. Use a strong title treatment, one dominant media area, concise project context, process imagery, and final outputs. Typography may create transitions between sections, but must not delay access to the work.

## 9. Interaction principles

- Project titles and media can respond to pointer hover/focus with restrained transformations.
- Identity markers reveal callout content on click/tap and keyboard activation.
- Media windows have obvious play/pause and navigation controls.
- Interactive type must retain readable labels and accessible hit targets.
- Avoid interactions that require precise pointer movement over complex letterforms.

## 10. Mobile interpretation

- Reflow large typography intentionally; do not simply scale desktop sizes down.
- Prevent clipping from hiding important words or controls.
- Replace complex multi-layer masks with simpler transitions when needed.
- Keep the 3D typographic scene legible and low-cost.
- Convert dense annotations into stacked, readable content.

## 11. Risks to investigate

- Oversized type may reduce space available for actual artwork.
- Motion may become repetitive if every section uses the same type reveal.
- Experimental display fonts may reduce readability or support for Vietnamese characters.
- 3D type may be visually impressive but disconnected from the owner's work.

Test font coverage, especially Vietnamese diacritics, at the beginning of the design process.

## 12. Success criteria

This concept succeeds if typography creates a distinct and memorable identity while the actual creative work remains the main content. Visitors should be able to scan, understand, and open projects without fighting the design.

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

