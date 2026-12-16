# Creative Direction 02 — Experimental Digital Playground

**Status:** Research hypothesis — not an approved design direction  
**Project:** Portfolio V2 — Ninh Phan Quang Hieu  
**Primary purpose:** Research and create a realistic mockup that tests an expressive, interactive portfolio while keeping the actual creative work easy to discover and appreciate.

---

## 1. Direction hypothesis

Experimental Digital Playground treats the portfolio as an exploratory digital environment. Interaction, spatial composition, unusual navigation, responsive visual behavior, and selective 2D/3D elements can make the site memorable.

The website may feel playful and surprising, but it must not become a game that visitors have to learn before seeing the work. The portfolio's projects remain the main content. Interactions should reveal, connect, or enrich those projects.

**Core idea:** Invite people to explore the work through a small number of meaningful, carefully designed interactions.

This is a hypothesis to validate. It does not mean the final site must use Three.js, WebGL, 3D objects, or a custom cursor.

## 2. Known portfolio content to consider

The current project context lists 14 projects:

1. AFK FOREVER
2. Cupid
3. TỪ TỪ FINAL ANIMATION
4. Heoro
5. AI Generated Art #1
6. Neopets Faeries Fragments
7. Call of Duty
8. Horse Racing Solitaire
9. PMSG
10. Wedding Days
11. Bay Preschool
12. SHEGAN
13. Photo Project #1
14. Kiến Trẻ

Initial observations from the supplied screenshots and project context:

| Project | Evidence currently available | Potential relevance to this direction |
|---|---|---|
| AI Generated Art #1 | Visible image-led project card. | Could test image exploration, subtle depth, variations, or a responsive gallery interaction. |
| Neopets Faeries Fragments | Visible colorful campaign/game-world visual; description refers to AI-crafted visuals. | Could test a playful, collectible visual presentation, provided the interaction serves the actual work. |
| Heoro | Visible illustrated characters and an animation/storytelling description. | Could test character-led navigation or a sequence-based reveal. |
| AFK FOREVER | Current gallery visibly contains a video player and animation frames. | Useful stress test: a playful site must still present a conventional video case study clearly. |
| Cupid | Card label says “Cupid MV Lyrics”. | Could test motion preview or synchronized visual sequencing after inspecting the media. |
| TỪ TỪ FINAL ANIMATION | Card description says “Video animation storytelling through art.” | Useful for testing whether an experimental interface can support linear storytelling. |
| Remaining listed projects | Only project names are currently confirmed. | Inspect media before assigning an interaction or medium. |

Do not assume that every project benefits from a playful interaction. A static, quiet presentation may be more appropriate for some work.

## 3. Research objectives

Research real portfolios, digital artists, interactive studios, experimental web experiences, and creative developers. Prioritize examples where interaction helps explain or explore the work rather than existing only as decoration.

Investigate:

- Experimental navigation that remains understandable.
- Image clouds, spatial grids, layered cards, or other non-standard work indexes.
- Hover-to-preview and click-to-open behavior.
- Character-led, object-led, or artwork-led interaction patterns.
- Motion systems that work with touch devices as well as mouse input.
- How a conventional project-detail route can coexist with experimental homepage navigation.
- Accessibility alternatives for hover, cursor, drag, and motion interactions.
- Performance costs of canvas, WebGL, video backgrounds, and large animation libraries.

### Reference research requirements

- Find **at least 5–7 relevant, real references** for this direction.
- Include both highly experimental examples and more restrained examples that preserve usability.
- Prefer official creator/studio websites and documented case studies.
- Capture screenshots or recordings of the actual interaction where possible. A static screenshot alone is not proof of an interaction.
- Record URL, creator/studio, observed behavior, input method, mobile behavior, performance considerations, accessibility concerns, and possible application.
- Separate verified behavior from proposed behavior.

## 4. Design questions to resolve

1. What is the central exploration metaphor, if any: gallery, constellation, studio desk, interactive archive, or something else?
2. Can a first-time visitor understand how to reach all projects within a few seconds?
3. Can the interface work without hover, custom cursor, dragging, or WebGL?
4. How can a user move from an experimental project teaser to a readable project-detail page?
5. Which actual projects benefit from interactive treatment, and which should remain visually simple?
6. What is the minimum set of interactions needed to make the concept distinctive?
7. What happens on low-powered devices, reduced-motion settings, and narrow screens?

## 5. Visual system to explore

### Composition and spatial behavior

Explore a clear base grid with selected experimental departures. Define how projects are positioned, grouped, layered, or revealed. The design must maintain visual hierarchy and avoid random placement.

### Typography

Typography can be expressive, but essential navigation, project names, categories, and metadata must remain immediately readable. Define display and text faces, font scale, weights, line-height, and fallback behavior.

### Color and surfaces

Do not assume neon colors or a dark background. Derive the palette from the moodboard and test it against the actual project imagery. Specify HEX values and contrast behavior for default, hover, focus, active, and disabled states.

### Media treatment

- Test thumbnails, animated previews, image sequences, and video entry points.
- Keep source artwork visually accurate.
- Avoid cropping important subjects merely to fit a decorative shape.
- Provide a still-image fallback where motion preview is unavailable or undesirable.

### Motion and interaction

Describe each interaction as a user action → interface response → resulting state. Specify keyboard and touch alternatives. Use reduced-motion alternatives. Avoid scroll hijacking, mandatory dragging, flashing, and persistent cursor tricks that obstruct reading.

## 6. Required mockup preview

Create a high-fidelity, reviewable concept preview. This is **not** production implementation.

Use the same project set and media as the other three directions.

### Required screens

1. **Homepage — desktop:** show the central interactive idea, but make identity, featured work, and navigation clear without interaction.
2. **Homepage — mobile:** show how the same concept becomes touch-friendly; do not simply shrink or remove the main experience without a considered alternative.
3. **Project listing — desktop and mobile:** demonstrate how users browse all work, understand categories, and switch between projects.
4. **Project detail — motion-led example:** use AFK FOREVER or TỪ TỪ FINAL ANIMATION if verified.
5. **Project detail — image/illustration-led example:** use AI Generated Art #1, Heoro, Neopets Faeries Fragments, or another verified project.
6. **Interaction prototype:** implement a small, representative set of interactions such as hover preview, click-to-open, filter switching, or one spatial exploration behavior.

### Prototype constraints

- No backend, CMS, production routing system, or full asset pipeline is required.
- Do not build a complete WebGL world merely to demonstrate a concept.
- Use lightweight HTML/CSS/JavaScript or a design prototype where practical.
- If a 3D interaction is proposed, provide a static/touch-accessible fallback.
- Make the primary navigation and project access testable with keyboard and touch.

## 7. Fit test against the current portfolio

This direction is successful only if:

- The visual richness of AI Generated Art #1 and Neopets Faeries Fragments can be explored without obscuring the artwork.
- Heoro's illustrated storytelling can be presented through interaction without turning characters into unrelated decoration.
- AFK FOREVER, Cupid, and TỪ TỪ FINAL ANIMATION remain easy to play and understand.
- Projects that are more restrained or image-led are not forced into an interactive format.
- Every project can still be reached through a conventional, understandable archive or navigation path.

## 8. Risks and anti-goals

Avoid:

- Interaction for interaction's sake.
- A homepage that behaves like a game menu with no clear route to the work.
- Requiring a mouse, hover, drag, or custom cursor.
- Heavy 3D or WebGL effects that delay content or exclude mobile devices.
- Hiding project titles, categories, or navigation behind animation.
- Applying the same playful treatment to every project regardless of content.
- Making project detail pages difficult to access or navigate back from.

## 9. Evaluation criteria

Score the concept from 1–5 on:

- Distinctiveness and memorability.
- Discoverability of projects.
- Fit with the verified project catalogue.
- Quality of touch and keyboard interaction.
- Project-detail clarity.
- Responsive behavior.
- Accessibility and reduced-motion support.
- Performance feasibility.

Explain the evidence behind each score. A highly novel interaction does not compensate for poor content access.

## 10. Execution workflow — follow the Portfolio V2 process

Follow the agreed workflow used for the previous landing-page project. The difference in this phase is that the expected outcome is a **reviewable mockup/prototype**, not production implementation.

### Step 1 — Plan

- Read the Portfolio V2 Foundation Docs and this direction brief.
- Inspect the current repository, `project-context.md`, `projects-data.js`, and the real media files.
- Create a short research and production plan with tasks, outputs, dependencies, and open questions.
- Complete or consume one shared content audit so all four directions use the same verified project facts and representative asset set.
- Identify the tools available for source research, screenshot capture, and mockup/prototype creation. Do not assume Figma access if it is unavailable.

### Step 2 — Research multiple sources

- Research at least 5–7 relevant real-world references for this direction.
- Inspect more than the homepage: review project indexes, individual project pages, and actual interactions where possible.
- Capture source URLs and screenshots/evidence. Explain what was observed rather than copying the reference.
- Compare the references against the actual portfolio content and record mismatches as well as opportunities.

### Step 3 — Brainstorm and refine the direction

- Based on research, develop 2–3 design variations within this direction (for example, alternative Hero treatments, archive compositions, or detail-page storytelling approaches).
- Use the same representative portfolio projects when comparing variations.
- Discuss the trade-offs: project fit, hierarchy, clarity, visual distinctiveness, mobile behavior, motion, and feasibility.
- Select the strongest variation for the mockup, with a written rationale. If research shows that this direction is a poor fit, state that clearly rather than forcing it.

### Step 4 — Create the mockup preview

- Build the required desktop and mobile mockups and representative project-detail experiences specified in this brief.
- Prefer editable design files or a lightweight, standalone browser prototype that can be opened and reviewed locally.
- Make key interactions clickable when they materially affect the design decision.
- Use actual portfolio assets. Clearly label any temporary placeholder that cannot be avoided.
- Keep the preview isolated from the V1 repository and do not build the production Astro application.

### Step 5 — Review and hand off for cross-direction decision

- Test the mockup at the specified desktop and mobile widths.
- Check project discoverability, media behavior, responsive layout, keyboard/touch usability, and reduced-motion alternatives.
- Complete the evaluation section with evidence and known limitations.
- Hand the result to the lead reviewer for comparison with the other three directions.

**Production implementation is out of scope for this phase.** Astro implementation begins only after the owner has reviewed the four mockup previews and approved a direction or a clearly defined hybrid direction.

---

## 11. Expected output

Save the research and mockup under a dedicated direction folder, for example:

```text
creative-research/
└── direction-02-experimental-playground/
    ├── research-plan.md
    ├── references.md
    ├── content-fit-analysis.md
    ├── moodboard/
    ├── visual-system.md
    ├── interaction-spec.md
    ├── mockup/
    └── evaluation.md
```

Do not modify the existing V1 or begin production Astro implementation in this phase.
