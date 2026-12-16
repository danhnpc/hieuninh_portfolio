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

### Shared homepage moment: post-intro identity reveal

All four creative directions must explore this same underlying homepage sequence. It is a **shared experience requirement**, not a requirement to make all four concepts look alike. The visual treatment, typography, composition, and motion must be adapted to this direction.

The supplied reference screenshots show a quiet, atmospheric stage followed by the reveal of a central object, a large headline, and connected point markers with explanatory callouts. For this portfolio, the central object is a visual representation of Hieu (the existing portrait/avatar), not a product. Treat the screenshots as an interaction and pacing reference only; do not copy the reference brand, product content, or exact visual styling.

#### Required reveal sequence

1. **Transition from the opening intro:** As the visitor scrolls beyond the opening video or intro scene, transition into a deliberately quiet visual stage. The opening video itself is still subject to creative-direction evaluation; this requirement does not force a recreation of V1's intro.
2. **Avatar appears first:** Reveal Hieu's portrait/avatar as the first main focal element. Explore a framed square portrait, masked crop, portrait plate, or another direction-appropriate treatment. The avatar must appear before the name. Do not assume a custom 3D avatar is available; use the real portrait asset where possible and keep any 3D treatment optional.
3. **Name appears second:** Reveal “Ninh Phan Quang Hieu” after the avatar has established the focal point. The name may overlap, sit behind, align beside, or appear below the avatar depending on the concept, but the reveal order must remain clear.
4. **Identity points and callouts appear:** After the avatar and name, reveal a small set of meaningful point markers. Each marker should connect to a concise label and a short explanation. These points should communicate useful personal/creative information—not be decorative hotspots. Potential topics include creative disciplines, capabilities, working approach, selected tools, or links to representative work. Use only verified information from the portfolio or information confirmed by the owner; do not invent credentials, clients, experience, or skills. The current site's Design, Video Editing, and AI groupings may be evaluated as starting points, not automatically accepted as the final taxonomy.
5. **Resolve into the next section:** Once the identity points have been introduced, the composition should settle and guide the visitor naturally toward Selected Works. Do not trap the visitor in a long animation or prevent normal scrolling.

#### Interaction and content rules

- Keep the sequence understandable when viewed as a static final state; motion must enhance, not carry, the entire meaning.
- Explore scroll-progress or staged section reveals, but do not use scroll hijacking. Visitors must be able to continue naturally or skip the sequence.
- Point markers may use hover, click, or focus to reveal details on desktop. Essential information must not be hover-only.
- On touch devices, markers must be tappable, readable, and easy to dismiss or switch between. Avoid tiny hit targets and overlapping callouts.
- Test a restrained number of points (normally 3–4); do not surround the avatar with excessive labels.
- Use the same verified avatar image and the same factual point content across all four concepts so the visual directions can be compared fairly. The framing and motion may differ.
- Include keyboard focus, accessible names, sufficient contrast, and a reduced-motion alternative.
- Consider loading and performance: do not require WebGL or a custom 3D asset to make the basic sequence work.

#### Direction-specific visual interpretation — Experimental Digital Playground

Treat the avatar as a spatial focal object that can respond subtly to scroll or pointer movement. Explore point markers that orbit, connect, or reposition around the portrait, with each marker opening a clear explanatory panel. The interaction should invite exploration without becoming a puzzle. Keep the avatar-to-point relationships legible, provide click/tap alternatives to hover, and demonstrate a lightweight 2D implementation path; do not make WebGL or a custom 3D avatar mandatory.

#### Required mockup evidence for this shared sequence

For this direction's mockup, show at least these states as a storyboard or connected prototype:

1. Quiet background/stage immediately after the opening intro.
2. Avatar reveal, before the name appears.
3. Name reveal with the avatar remaining visible.
4. Identity points appearing with at least one expanded explanatory callout.
5. Settled state that leads into Selected Works.

Show the sequence on desktop and mobile. Include at least one active/expanded point state, a touch-friendly mobile state, and a reduced-motion/static alternative. Reuse the same factual content and portrait asset across the four directions.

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

The post-intro identity reveal defined in Section 1 is mandatory in this concept preview. Show its complete five-stage progression on desktop and mobile, including an expanded point/callout state and a reduced-motion alternative. Use the same verified portrait and factual identity content as the other three directions.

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

### Mockup fidelity and interactive prototype quality standard — mandatory

The initial mockup output produced for this direction was too static and did not communicate the intended visual quality or experience. Treat those files only as rough exploration material, not as approved designs or delivery-quality prototypes. Review them, retain any useful research or isolated ideas, and improve the concept at the level of art direction, composition, layout, typography, media treatment, and interaction. Do not merely add a few decorative animations to the existing pages.

The expected result is a **high-fidelity visual design presented through a reviewable interactive prototype**. A static HTML/CSS page with generic cards, placeholder rectangles, basic typography, and no meaningful interaction is not sufficient. HTML, CSS, and browser JavaScript are acceptable tools; the limitation is the quality and completeness of the design, not the choice of implementation language.

#### A. Visual fidelity

- Create a fully art-directed composition, not a wireframe or generic portfolio template.
- Establish a clear hierarchy, distinctive typography, considered spacing, grid/composition, image crops, media scale, surfaces, color, and detail treatment.
- Use real portfolio imagery, thumbnails, video posters, and other assets from the existing project wherever available. Do not substitute unrelated stock or generic AI imagery for actual work.
- Avoid empty placeholder blocks, lorem ipsum, fake project credits, invented biography, invented tools, or fabricated process documentation.
- Each direction must have a recognizably different design language. Changing only the palette, font, or background while keeping the same layout and interactions does not count as a distinct direction.
- The page must remain visually credible when viewed as a static screenshot. Motion must enhance a strong composition, not conceal a weak one.

#### B. Required preview coverage

Each direction must include the following minimum design coverage:

1. **Homepage — desktop:** a complete page showing navigation, the shared post-intro identity reveal, Featured Works, project/archive preview, capabilities, about, contact, and footer.
2. **Homepage — mobile:** an intentionally composed mobile experience, not a compressed desktop layout.
3. **Project listing/archive — desktop and mobile:** real project cards, meaningful category/filter controls, clear hierarchy, and relevant hover/focus/touch states.
4. **Project detail — motion/video-led:** one complete example using a verified animation or video project such as AFK FOREVER, Cupid, or TỪ TỪ FINAL ANIMATION, subject to asset inspection.
5. **Project detail — image/illustration-led:** one complete example using a verified image-led project such as AI Generated Art #1, Heoro, or Neopets Faeries Fragments, subject to asset inspection.
6. **Responsive states:** at minimum, review desktop at approximately 1440px, tablet at approximately 768px, and mobile at approximately 390px. Adjust exact widths where the layout requires it.
7. **Interaction states:** include both default and active/open states for the key interactions, not just screenshots of the initial page.

The same verified representative project set, portrait/avatar, and factual identity-point content must be used across all four directions. This is necessary for a fair visual comparison. If an asset or project fact is unavailable, record the gap and use a clearly labelled temporary placeholder only where unavoidable.

#### C. Interactive browser prototype

Provide a locally reviewable prototype, not only exported screenshots. A lightweight standalone HTML/CSS/JavaScript prototype or an editable design tool with a working prototype is acceptable. Do not build the production Astro application in this phase.

The prototype must make the following interactions testable where they are relevant to the concept:

- Primary navigation and section navigation.
- Project category/filter switching.
- Opening a project from a card and returning to the archive.
- Previous/next project navigation where shown.
- Gallery thumbnail selection and next/previous media navigation.
- Video playback using verified media or a clearly labelled poster fallback.
- Identity-point callouts opening and closing by click/tap; hover may be an enhancement but must not be the only way to access information.
- The direction's signature interaction, if any, with an understandable fallback.

Add a simple **concept switcher/preview index** so reviewers can open Direction A, B, C, and D from one entry point without manually finding and running four unrelated folders or servers. Keep each direction isolated so that its visual system does not leak into the others. A common preview shell is acceptable, but the concepts themselves must remain visually distinct.

Use CSS animation and browser JavaScript where appropriate. GSAP may be used if it materially improves timeline or scroll-based behavior, but it is not mandatory. Three.js/WebGL is optional and must not be introduced solely to make a concept appear sophisticated.

#### D. Shared post-intro identity reveal — visual and motion quality

The five-stage sequence in Section 1 is mandatory in every direction:

1. Quiet/empty visual environment after the opening intro.
2. Avatar appears first.
3. Name appears second.
4. Identity points and explanatory callouts appear.
5. The composition resolves and transitions naturally into Selected Works.

Show the sequence as a working, scroll-aware experience as well as a set of reviewable visual states. The motion language must be direction-specific: do not reuse the same animation choreography across all four concepts. The portrait/avatar and factual identity content remain consistent for comparison, while composition, framing, typography, lighting, transitions, markers, and callout styling can differ.

The sequence must not hijack scrolling, block access to content, or force visitors to wait for a long animation. Provide a reduced-motion/static state that still communicates the same identity and information.

#### E. Motion and interaction must be purposeful

Define the motion language for this direction, including entrance/reveal behavior, scroll-linked behavior, hover/focus feedback, project opening/closing, gallery transitions, and any signature interaction. Explain what each important motion communicates. Do not animate every element or add effects only for decoration.

The prototype should demonstrate at least one complete interaction path from the identity reveal to a project detail and back to the archive. Record or capture the key sequence so it can be reviewed without guessing how it is meant to work.

#### F. Accessibility, responsive behavior, and performance

- Support keyboard navigation and visible focus states for all interactive controls.
- Ensure identity points, navigation, filters, and gallery controls work with touch and do not depend on hover.
- Respect `prefers-reduced-motion`; reduce or replace scroll-linked and decorative motion when requested.
- Maintain readable text contrast and avoid placing essential text over busy media without adequate treatment.
- Prevent layout overflow and overlapping callouts on mobile.
- Avoid unnecessary large video downloads, autoplay with sound, and heavy WebGL dependencies.
- Ensure the main content remains understandable if animation or video playback is unavailable.

#### G. Review evidence and completion gate

The direction is not ready for cross-direction comparison until its handoff includes:

- A working local preview entry point that links to all four directions (or, during independent work, a clearly documented route that can later be included in the shared preview index).
- Full-page desktop homepage screenshots.
- Mobile homepage screenshots.
- Desktop and mobile project-listing screenshots.
- Full-page screenshots of both the motion/video-led and image/illustration-led project details.
- A short screen recording or equivalent step-by-step capture of the identity reveal and at least one project interaction path.
- A brief list of tested viewport sizes, working interactions, known limitations, and missing assets.
- An evaluation with evidence, not a self-declared completion statement.

**Fail the quality gate** if the output is still a static generic layout, if the four directions are merely palette variations, if actual portfolio media is absent without explanation, if the identity reveal is only described rather than demonstrated, or if the project detail pages do not show how different media types are handled. Do not advance to production implementation until the owner has reviewed the concepts and approved a direction or a clearly defined hybrid.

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

- Build the required desktop and mobile mockups and representative project-detail experiences specified in this brief, meeting the mandatory mockup fidelity and interactive prototype quality standard in Section 6.
- Deliver a high-fidelity, locally reviewable interactive prototype (or an editable design file with equivalent working prototype behavior); static screenshots alone are not sufficient.
- Make the required navigation, identity points, project filters, project opening, and representative gallery/media interactions testable. Follow the mandatory quality standard in Section 6.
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
