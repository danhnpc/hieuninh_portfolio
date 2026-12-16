# Portfolio V2 — New Creative Concept Planning Pack (V3)

**Document status:** V3 — Creative research, interactive prototype, and prototype-to-production planning  
**Language:** English  
**Concepts:** 3  
**Technology:** Astro + TypeScript + GSAP + ScrollTrigger + Three.js  
**Production deployment:** Not yet approved; the selected interactive prototype is intended to become the production codebase

## Purpose

This pack defines three new creative directions for Portfolio V2. It is intended to be read alongside the Portfolio V2 Foundation Docs and the original V1 repository.

The goal is to plan, research, brainstorm, and build three high-fidelity interactive browser prototypes that can be compared before a final art direction is selected. The prototypes are not three separate production websites. They are production-minded implementations inside one shared Astro application. After one direction is selected, development should continue from that direction's existing codebase and stack rather than discarding it and rebuilding from scratch.

## Local preview

Run from the repository root:

```powershell
cd creative-research/v3
npm ci
$env:ASTRO_TELEMETRY_DISABLED = '1'
npm run dev
```

Open the local URL printed by Astro and choose **Sculptural Identity Showcase** or **Typographic Gravity**. Both begin with the original V1 intro film and feature the same three projects.

## V3 changes

V3 clarifies that the three interactive prototypes are production-minded and are intended to continue into the final website after one direction is selected. The approved prototype is not discarded. The stack remains Astro + TypeScript + GSAP + ScrollTrigger + Three.js through prototype and production.

## The three selected directions

1. **[Sculptural Identity Showcase](./01-sculptural-identity-showcase.md)** — combines the spatial/object-led thinking of Orbital Atelier with the identity-centered, hotspot-driven composition of Sculptural Identity Showcase. See the [implementation plan](./01-implementation-plan.md) and [completed prototype review](./01-completion-report.md).
2. **[Typographic Gravity](./02-typographic-gravity.md)** — uses expressive typography as the primary visual material, with a purposeful Three.js typographic scene. See the [implementation plan](./02-implementation-plan.md) and [completed prototype review](./02-completion-report.md).
3. **Kinetic Gallery** — turns the selected projects into a spatial, scroll-driven exhibition using Three.js gallery elements.

The three directions must be visually and experientially distinct. They must not become the same template with different colors, fonts, or 3D decorations.

## Locked product requirements

### 1. Original intro video is required

- The new portfolio prototype must begin with the original V1 intro video experience.
- Inspect the V1 repository and reuse the original intro media asset. The current project documentation identifies `Video/map_effect.mp4`; verify the exact path, case, codec, dimensions, duration, and browser behavior before using it.
- Reuse or copy the asset into the V2 prototype workspace. Do not modify the original V1 file or its behavior.
- Preserve a clear way to continue if autoplay is blocked, video loading fails, or the visitor prefers reduced motion.
- The intro must transition intentionally into the post-intro identity sequence; it must not feel like an unrelated video placed before a template.

### 2. Exactly three V1 projects in the prototype

The prototype must showcase only three projects selected from the original V1 portfolio. Do not invent projects or use unrelated stock imagery as substitutes.

Before selecting them, inspect the actual media and project data in V1. Select a balanced set:

- One video-led project (animation, motion, or video work).
- One image-led project (illustration, graphic design, AI artwork, or photography).
- One complementary project chosen for its strongest storytelling, visual identity, interaction, or case-study potential.

Selection criteria:

- Strength and quality of the actual final work.
- Quality and completeness of available media.
- Diversity of media formats.
- Ability to tell a convincing project story.
- Ability to demonstrate the portfolio's multidisciplinary range.

Document the selected projects and the reason for each selection in `research/selected-projects.md`. If the source assets do not support a confident selection, report the gap instead of fabricating content.

Use the exact same three projects, titles, media, descriptions, and available metadata across all three concept prototypes. This is essential for a fair visual comparison.

### 3. Shared post-intro Identity Reveal

All concepts must include the same content sequence, interpreted through their own art direction:

1. Empty or atmospheric visual environment.
2. Personal avatar/portrait appears.
3. Name reveal.
4. Identity points/markers appear progressively.
5. Selecting a point reveals a connected explanatory callout.
6. The identity composition transitions into the three selected projects.

Use real identity content where available. Do not invent skills, experience, credits, or personal claims. Keep text and interactive controls in accessible HTML where practical; Three.js should provide the visual scene, not become the only place where essential text exists.

### 4. Scroll-driven motion is a core requirement

Use **GSAP + ScrollTrigger** as the required motion system. The intended techniques include:

- Scroll-linked or scrubbed timelines.
- Pinned sections where they improve the narrative.
- Parallax between selected depth layers.
- Staggered reveals and object transformations.
- Scroll-aware transitions between distinct sections.

Each section should have a deliberate motion behavior that supports its story. Do not repeat the same parallax effect everywhere. Avoid scroll-jacking: preserve normal browser scrolling and ensure visitors can move backward, skip ahead, and navigate using standard controls.

### 5. Three.js is required, not optional

Every concept prototype must include at least one meaningful, visible Three.js scene that is integral to that concept's art direction. Three.js must not be added merely as a decorative particle background or an unused dependency.

The role of Three.js must differ by concept:

- Sculptural Identity Showcase: a central sculptural/identity object or atmospheric 3D stage that responds to scroll and pointer input.
- Typographic Gravity: a 3D typographic object, dimensional letterform, or typography-led scene that participates in the scroll narrative.
- Kinetic Gallery: a spatial gallery/exhibition scene with 3D media frames or project panels that move, focus, and transition with scroll.

Three.js should enhance the actual portfolio content. Do not build a complex 3D world that makes the projects harder to view.

Performance and fallback requirements:

- Lazy-load the Three.js scene when it approaches the viewport or when needed.
- Keep scene complexity, geometry, texture sizes, lighting, and render resolution controlled.
- Use an appropriate renderer pixel ratio cap and pause rendering when the scene is not visible or the page is backgrounded.
- Dispose of geometries, materials, textures, and event listeners when scenes are removed.
- Provide a visually coherent non-WebGL fallback for unsupported devices or initialization failure.
- Respect `prefers-reduced-motion`; reduce or replace continuous movement and provide a usable static composition.
- On mobile, simplify the scene and interaction rather than shrinking a desktop 3D experience unchanged.

## Locked technology direction

- **Framework:** Astro
- **Language:** TypeScript
- **Motion:** GSAP + ScrollTrigger
- **3D:** Three.js — required in each concept prototype
- **Styling:** Custom CSS with design tokens; do not default to a generic UI kit or template
- **React:** Not part of the default stack. Add it only if a concrete interaction requirement demonstrates a clear need.

Astro should render the primarily content-oriented page structure. TypeScript modules should own browser interactions, GSAP timelines, and Three.js scene lifecycle. Avoid sending JavaScript for static content that does not need it. This is an Astro-first, interaction-rich architecture—not a React SPA by default.

## Required Vercel design skills

Use both skills, with distinct responsibilities:

1. **`frontend-design`** from `vercel-labs/agent-eval`: use during design exploration and prototype implementation to establish a clear, non-generic art direction and create polished interfaces. This skill is published in a Vercel Labs repository; it is separate from the official Vercel Agent Skills directory.
2. **`web-design-guidelines`** from `vercel-labs/agent-skills`: use as a design and implementation review pass for accessibility, interaction, typography, performance, and web interface quality. This skill is listed in Vercel's official Agent Skills directory.

Install commands:

```bash
npx skills add vercel-labs/agent-eval --skill frontend-design
npx skills add vercel-labs/agent-skills --skill web-design-guidelines
```

Read and follow the actual installed skill instructions. Do not merely mention the skills in the final report.

## Required workflow

Follow the established XionTechs-style workflow, adapted for visual exploration:

1. **Plan** — inspect Foundation Docs, V1 assets, project data, technical constraints, and define research questions and deliverables.
2. **Research** — inspect multiple real references per direction. Record URLs, screenshots, the specific section/interaction observed, what can be learned, and what should not be copied.
3. **Brainstorm** — generate and compare variations within each direction. Explain design decisions and resolve weak ideas before committing to a mockup.
4. **Finalize the direction hypothesis** — document the intended art direction, layout logic, visual system, motion language, and role of Three.js.
5. **Build the production-minded interactive prototypes** — implement each direction as a browser-runnable, high-fidelity experience inside the same Astro + TypeScript codebase. These are limited-scope prototypes, but they are not disposable throwaway demos. Use maintainable components, real media, typed interaction logic, and lifecycle-safe GSAP/Three.js implementations.
6. **Review and compare** — test the same content in all three prototypes and report trade-offs, strengths, weaknesses, and a recommendation.
7. **Select one direction and continue to production** — keep the selected concept in the same codebase and continue refining it into the final portfolio. Remove or archive the unselected concept-specific modules, then complete production hardening. Do not switch framework or rebuild the selected experience from scratch unless a documented technical blocker makes a targeted architectural change necessary.

Do not skip research or brainstorming and jump straight to coding. Do not implement the full production scope before a direction is selected. The prototype itself, however, must be structured so it can become the production foundation.

## V3 — Prototype-to-production implementation principle

The interactive prototypes are the first implementation stage of the final product, not throwaway mockups. The same technology stack must be used from prototype through production:

- Astro
- TypeScript
- GSAP + ScrollTrigger
- Three.js
- Custom CSS and design tokens

Build all three concepts inside one Astro application, with separate routes and isolated concept-specific modules. Reuse shared assets and data, but do not force the three visual directions into one generic component system. Keep concept-specific presentation and animation logic independent.

After review, the selected concept becomes the production foundation. Continue in the same repository and stack. Production work should focus on: refining the selected design, completing responsive behavior, expanding content beyond the three-project prototype set, improving accessibility, SEO and metadata, optimizing video and 3D assets, adding robust error/fallback states, testing, and deployment. Remove or archive the two unselected concepts when appropriate. Do not plan a framework migration or a ground-up rewrite.

“Production-minded” does not mean “production-complete”: prototype scope remains limited, and some content or edge cases may be incomplete. It does mean that code should be typed, modular, lifecycle-safe, and maintainable enough to continue.

## Mockup deliverables required for every direction

Each prototype must provide:

- Original intro video and its transition into Identity Reveal.
- Complete Identity Reveal with avatar, name, identity points, interactive callouts, and scroll progression.
- Homepage flow including the three selected projects.
- A project listing/archive view for the same three projects.
- At least one complete project detail experience, with the other two project entries also navigable and represented accurately.
- At least one video-led and one image-led presentation using the actual selected source media.
- Meaningful pointer/hover/click interactions on selected objects, project cards, gallery items, or project media.
- A visible and purposeful Three.js scene.
- GSAP + ScrollTrigger interactions that can be experienced by scrolling in both directions.
- Desktop and mobile layouts, with mobile-specific motion and 3D behavior.
- Reduced-motion and WebGL fallback states.

Create one local preview entry point or comparison page that allows the reviewer to open all three concepts within the same Astro application. A simple concept switcher is preferred. Keep concept-specific CSS, GSAP timelines, and Three.js scenes isolated to prevent cross-concept conflicts, while sharing the audited project data, intro-video asset, and genuinely reusable components.

## Quality gate — static mockups are not sufficient

A concept is not complete if it is only a static HTML/CSS page, a screenshot, or a collection of disconnected sections.

A concept passes only when:

- Its visual identity is distinct from the other two concepts.
- It uses the same real three-project content set as the others.
- The original intro video is present and transitions into the identity sequence.
- The Identity Reveal works as a staged, scroll-aware interaction.
- GSAP + ScrollTrigger drive meaningful section-level motion.
- Three.js contributes a visible, purposeful 3D experience.
- Project cards and selected project/media elements have functional interactions.
- The video-led and image-led content both look intentional.
- Homepage, listing, and detail feel like one coherent design system.
- Desktop and mobile have been reviewed.
- WebGL failure and reduced-motion states remain usable.
- Browser console and network checks show no unresolved critical errors.

Provide screenshots of the full page and key states, plus short screen recordings of the intro-to-identity sequence and at least one scroll-driven interaction per concept.

## Scope boundaries

- Keep V1 unchanged.
- Do not add more than three projects to this exploration prototype.
- Do not invent project content, credits, tools, roles, or outcomes.
- Do not copy the XionTechs landing page's neuron motif, layout, or signature visuals. Scroll-driven storytelling is a technique, not a visual direction.
- Do not treat the provided Zenin reference as a template to copy. Learn from its composition, 3D centerpiece, large typography, hotspots, and callout structure, then create an identity appropriate to this portfolio.
- Do not implement the full production content scope during the exploration phase. The three interactive prototypes must nevertheless use the final intended stack and production-minded code structure. After selection, continue from the chosen prototype instead of replacing its framework or rebuilding the approved experience.

## Research references and official documentation

### Design skills
- [Vercel Agent Skills directory](https://vercel.com/docs/agent-resources/skills)
- [Vercel Labs — frontend-design skill](https://github.com/vercel-labs/agent-eval/tree/main/packages/playground/.agents/skills/frontend-design)
- [Vercel Labs — agent-skills repository](https://github.com/vercel-labs/agent-skills)

### Astro and TypeScript
- [Astro Islands Architecture](https://docs.astro.build/en/concepts/islands/)
- [Astro TypeScript](https://docs.astro.build/en/guides/typescript/)
- [Astro Content Collections](https://docs.astro.build/en/guides/content-collections/)

### Motion
- [GSAP ScrollTrigger documentation](https://gsap.com/docs/v3/Plugins/ScrollTrigger/)

### 3D
- [Three.js manual — Creating a scene](https://threejs.org/manual/pages/creating-a-scene)
- [Three.js documentation](https://threejs.org/docs/)
- [Three.js optimization manual](https://threejs.org/manual/#en/optimize-lots-of-objects)

## Completion report

At the end, provide:

- V1 asset audit and selected-project rationale.
- Reference research index for each concept.
- Brainstorming decisions and rejected approaches.
- Three concept prototypes and preview instructions.
- Screenshots and screen recordings.
- A comparison matrix covering visual identity, storytelling, motion quality, 3D quality, content adaptability, usability, performance, accessibility, and implementation complexity.
- A recommendation with explicit trade-offs.
- A prototype-to-production handover note identifying which code, components, scenes, timelines, data models, and assets should be retained for the selected direction.
- A list of production-hardening tasks and unresolved questions; do not silently invent answers.
- Confirmation that the selected prototype can continue in the same Astro + TypeScript + GSAP + Three.js codebase without a planned framework rewrite.
