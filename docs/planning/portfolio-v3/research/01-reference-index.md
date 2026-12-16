# Concept 01 design research

| Reference and observed section | Decision carried into the prototype |
| --- | --- |
| [Apple Vision Pro](https://www.apple.com/apple-vision-pro/), “Take a closer look”. The front-lit glass edge defines its silhouette before adjacent detail frames show the band and fit. [Browser capture](../evidence/reference-apple.jpg) | Define depth with one warm side light and raking highlights along the portrait frame. Product photography, Apple’s card layout, and purchase controls stay with the reference. |
| [NASA Eyes on the Solar System](https://eyes.nasa.gov/apps/solar-system/#/home), overview. A dark spatial field carries ring markers, while a separate panel holds readable story text. NASA’s [JPL walkthrough](https://www.jpl.nasa.gov/news/explore-the-solar-system-with-nasas-new-and-improved-3d-eyes/) shows selection leading to a closer view. [Browser capture](../evidence/reference-nasa.jpg) | Bring text and hit targets into the foreground, give the chosen marker a single active state, and move its explanation into a stable side column. Omit orbit lines, star fields, and simulation controls from the visual language. |
| [Cleveland Museum of Art, Helmet Head](https://www.clevelandart.org/art/1958.470), object view. The title and structured measurements occupy one column, while media and “Additional Views” own the other. The main image panel was blank in the browser capture. The museum’s image description documents the dark cavity, bronze patina, and polished highlights. [Browser capture](../evidence/reference-cleveland.jpg) | Use separate space for the object and its interpretive label. A dark opening and layered bronze edge will suggest a portrait recess. Museum branding, the collection UI, and the artwork itself stay with the reference. |

## Brainstorm and direction

1. **Carved bronze portrait frame.** An arched layered form gives the real photograph a readable silhouette, a point of interest under subtle pointer motion, and a straightforward static CSS rendering. Use this direction.
2. **Translucent suspended portrait.** Layers of glass were promising as a texture study. Refraction and repeated edges would obscure the outdoor portrait and require a higher rendering budget.
3. **Orbiting object display.** Dispersed artifacts would make each service feel spatial. They would add navigation load and compete with the separate Kinetic Gallery direction.

The space starts in charcoal with a warm lit center. The screen cuts from the opening film to a portrait inside a recessed bronze relief, with oversized Newsreader type running alongside it. Editorial labels in Be Vietnam Pro provide a human scale against the portrait. The three identity markers correspond to the V1 service labels. Amber becomes the active state and the edge light. The selected works transition to a warm paper gallery and retain their source colors. Cupid reads as a broad moving frame, Neopets as two tall prints, and AFK as a wide spread with film and labeled source boards.

Test four risks in the browser. The actual portrait and full name should outweigh hardware cues. Three markers and one open explanation should prevent a dashboard effect. A bounded scene and a visible fallback should bring content up before WebGL. The work gallery should exit the pinned stage decisively and keep its media larger than the portrait.

The [Vercel Labs frontend-design skill](https://github.com/vercel-labs/agent-eval/tree/main/packages/playground/.agents/skills/frontend-design) was installed under `creative-research/v3/.agents/skills/frontend-design/` and read before the exploration choices. Apply the bundled `web-design-guidelines` rules from the repository during implementation and final review.
