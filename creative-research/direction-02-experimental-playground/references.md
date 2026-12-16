# References — Direction 02 (Experimental Digital Playground)

Status key: **Verified** = fetched in this session with WebFetch and the observed behaviour below comes from that page. **Partly verified** = fetched, but the page does not show the behaviour itself. **Unverified** = search snippet only, or fetch failed; not used as evidence.

Scope note: the brief asks for 5–7 references mixing experimental and restrained examples. Only five sources below were fetched and read in this session, and one of them (W3C APG) is an accessibility standard rather than a portfolio. No screenshots or recordings were captured for any reference, so every "observed behaviour" is text-based from the fetched page, not watched by us.

---

## 1. Bruno Simon — personal portfolio (experimental)

- **URL:** https://bruno-simon.com/ — **Verified** (fetched)
- **Creator:** Bruno Simon (creative developer)
- **Observed behaviour:** a 3D driving scene built on Three.js. The visitor drives a small vehicle around a world; portfolio panels are placed inside the world as physical objects.
- **Input method:** keyboard (arrow keys / WASD), touch controls and gamepad, as described on the page.
- **Mobile behaviour:** touch controls are supported (per the page). Not tested by us on a device.
- **Performance cost:** high. Full 3D scene with physics; WebGL required. Not measured by us.
- **Accessibility concern:** the page exposes no reduced-motion option and no screen-reader description of the world; the portfolio content is reachable only by driving to it.
- **Application to V2:** use the *idea* that content sits in a spatial world the visitor moves through, but do not copy the driving mechanic. The brief forbids a game that must be learned before the work is seen. Use Bruno Simon as the "what we are NOT building" reference.

## 2. Corentin Bernadou — portfolio case study (experimental, Swiss-structured)

- **URL:** https://tympanus.net/codrops/2026/03/05/inside-corentin-bernadous-portfolio-swiss-inspired-layouts-webgl-geometry-and-thoughtful-motion/ — **Verified** (fetched on second attempt; first attempt returned ECONNRESET)
- **Creator:** Corentin Bernadou, written up by Codrops.
- **Observed behaviour (per the article):** a Swiss-inspired grid layout with WebGL geometry and motion built with Three.js, GLSL, GSAP and Lenis. The archive has a **List / Overview** switcher and a grid-rules toggle.
- **Input method:** the article describes pointer-driven interaction; the list/overview switch is a control, not a gesture.
- **Mobile behaviour:** not covered by the article.
- **Performance cost:** WebGL plus smooth-scroll library. The article does not give numbers.
- **Accessibility concern:** the article mentions an `aria-label` on the grid-rules toggle, which is a positive sign. It does not discuss reduced motion or keyboard order.
- **Application to V2:** the **List / Overview switcher** is the model for our persistent conventional list toggle. The Swiss grid supports the "base grid with controlled departures" rule in `visual-system.md`.

## 3. Framer Pinboard Canvas — component (experimental, reusable pattern)

- **URL:** https://www.framer.com/marketplace/components/pinboard-canvas/ — **Verified** (fetched)
- **Creator:** third-party Framer marketplace component (author as listed on the marketplace page).
- **Observed behaviour:** a cork-board canvas on which cards are pinned. Cards can be dragged, zoomed and tapped; drawing happens at runtime on a canvas.
- **Input method:** mouse drag, zoom, tap.
- **Mobile behaviour:** tap is listed. Drag and zoom on touch are implied, not confirmed.
- **Performance cost:** runtime canvas drawing; the page does not give figures.
- **Accessibility concern:** the page says it "honours prefers-reduced-motion", which is a stated mitigation. Drag-only navigation is a concern that the page does not address.
- **Application to V2:** the closest match to our **pinboard** metaphor. We reuse the card-on-board idea, but drag is **optional**: cards are reached by Tab and arrow keys, and drag is an extra only.

## 4. Framer ViewSwitch — component (restrained, usability-first)

- **URL:** https://www.framer.com/marketplace/components/viewswitch/ — **Verified** (fetched)
- **Creator:** third-party Framer marketplace component.
- **Observed behaviour:** switches a collection between grid and list views. On desktop, a hover reveals detail; on mobile, a tap does the same.
- **Input method:** hover (desktop), tap (mobile), click on the view switch.
- **Mobile behaviour:** explicit tap fallback for the hover state.
- **Performance cost:** low; a plain layout switch.
- **Accessibility concern:** the page does not mention keyboard use. Hover-only reveal is exactly what the brief bans as the *only* path; we must add a keyboard and tap route.
- **Application to V2:** the plainest form of the grid ↔ list toggle. Its hover-vs-tap split confirms that hover must be an enhancement, never the only way to see a project's title.

## 5. W3C WAI-ARIA APG — Button pattern (accessibility standard)

- **URL:** https://www.w3.org/WAI/ARIA/apg/patterns/button/ — **Verified** (fetched)
- **Creator:** W3C Web Accessibility Initiative.
- **Observed behaviour:** specifies that a toggle button keeps a stable label and expresses state with `aria-pressed`; Space and Enter activate it.
- **Input method:** keyboard, pointer, touch.
- **Application to V2:** governs the **List view** and **Reduce motion** toggles in the mockup. Their labels must not change with state.

## 6. Samia Husari portfolio — restrained-to-playful index (verified on retry)

- **URL:** https://ryanabest.com/samia-design/ (the earlier github.io address redirects here) — **Verified** (fetched on retry in this session; the first attempt on the redirect target returned ECONNRESET)
- **Creator:** Samia Husari (designer)
- **Observed behaviour (per the fetched page):** projects are spread across the page in random order with randomised vertical positions. On load they animate "as if thrown onto a table". Filters show print work, digital work, or About. Each preview links to its project page. Hover reveals a title and a two-sentence description. A drag interaction is used only on text write-ups inside project pages.
- **Input method:** hover to reveal (desktop); click to open; drag on write-ups only.
- **Mobile behaviour:** homepage cards stack vertically and drop the random positions and animation; drag is disabled on write-ups so scrolling works.
- **Performance cost:** not stated.
- **Accessibility concern:** the page does not mention reduced motion, keyboard navigation or screen readers. Hover descriptions and drag rearrangement have no documented non-pointer alternative.
- **Application to V2:** the closest restrained-playful reference for a card index with filters. Its mobile fallback (stacking, dropping random positions) matches our rule that mobile is re-composed, not shrunk. Its missing keyboard route is the gap we must close.

## 7. Codrops studio profile — Lusion (partly verified)

- **URL:** https://tympanus.net/codrops/2026/04/13/lusion-where-digital-craft-meets-ambitious-experimentation/ — **Partly verified** (fetched; the page is a Codrops studio profile, not Lusion's own site)
- **Creator:** Lusion, profiled by Codrops.
- **What the page shows:** Lusion describes itself as making "interactive websites, real time visuals"; its examples are *My Little Storybook* (WebGL, illustrated animation) and *Oryzo AI*. The page is a linear three-project list with no navigation described.
- **What the page does not show:** any site navigation, performance, mobile behaviour or accessibility. Nothing about the live site was observed.
- **Application to V2:** context only. Do not cite it as evidence of interaction design.

---

## Sources tried and excluded

| Source | Status | Reason |
|---|---|---|
| Au-rel.io Codrops case study (tympanus.net/codrops/?p=124965) | **Excluded** | The fetch returned a plugin-withheld response, so its content cannot be relied on. It described a grid with hover-based project reveal and a mobile looping vertical sequence; treat that as unconfirmed. |
| Active Theory (webbyawards.com / activetheory.net) | **Unverified — search snippet only** | Not fetched. Not used. |
| Hello Monday, Read.cv | **Excluded** | No usable results. |

## Gap to close before the mix is balanced

The verified set now covers experimental (Bruno Simon, Pinboard Canvas), rich-but-structured (Corentin Bernadou, Samia Husari), restrained (ViewSwitch), plus the W3C standard. Still missing: a verified **mobile-first** example with a keyboard-accessible index. None was fetched in this session.

## How these references feed the direction

| Pattern | Reference | Used for |
|---|---|---|
| Spatial board with cards | Pinboard Canvas | Homepage pinboard metaphor (drag optional) |
| Persistent list/overview switch | Corentin Bernadou, ViewSwitch | Conventional list toggle, always visible |
| Stable toggle labels, aria-pressed | W3C APG | List view and Reduce motion controls |
| Playful world to avoid | Bruno Simon | Anti-goal: no game to learn first |
