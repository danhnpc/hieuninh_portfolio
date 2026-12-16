# Plan 02 — Experimental Digital Playground

Brief: `docs/02-experimental-digital-playground.md`. Shared facts: `creative-research/00-shared-content-audit.md` (read both first).
Output folder: `creative-research/direction-02-experimental-playground/` (this folder).

## Approach decided up front

Metaphor to test: **"studio desk / pinboard"** — a 2D layered canvas of project cards that can be dragged slightly and previewed on hover, **but** with a persistent conventional list/archive toggle always visible. No WebGL, no Three.js, no custom cursor by default. Touch: tap = preview sheet, second tap/button = open. Keyboard: Tab through cards, Enter opens, arrow keys move focus. Only 3 projects get interactive treatment (Heoro = character-led reveal, Neopets = colour-collectible hover, AFK FOREVER = frame scrub); the rest stay quiet.

## Tasks (in order)

| # | Task | Output | Depends on |
|---|---|---|---|
| 1 | Read brief + shared audit; recap + open questions | top of this file | — |
| 2 | Research 5–7 references, mix of very experimental and restrained. Per ref: URL, creator, observed behaviour, input method, mobile behaviour, performance cost, accessibility concern, application. Verified vs proposed | `references.md` | 1 |
| 3 | Content fit: which of the 14 projects get interaction, which stay simple, and why | `content-fit-analysis.md` | 1 |
| 4 | Brainstorm 2–3 variations (pinboard, constellation, interactive index). Select one with trade-offs | "Variations" section of `visual-system.md` | 2, 3 |
| 5 | Visual system: base grid + permitted departures, 2 palettes with HEX and states (default/hover/focus/active/disabled), type, media rules, still-image fallbacks | `visual-system.md`, `moodboard/index.md` | 4 |
| 6 | Interaction spec: each interaction as user action → response → state, with keyboard, touch and reduced-motion alternative, plus low-power fallback | `interaction-spec.md` | 4 |
| 7 | Build mockup | `mockup/index.html` (+ css/js) | 5, 6 |
| 8 | Evaluation with 1–5 scores + evidence + limitations + data issues from audit | `evaluation.md` | 7 |

## Mockup spec (hash routes `#/`, `#/work`, `#/work/afk-forever`, `#/work/heoro`)

- Home desktop: identity (name Ninh Phan Quang Hieu), the pinboard of featured cards, visible "List view" toggle and nav that work without any interaction.
- Home mobile: re-composed as a vertical stack of tappable cards with a sticky bottom toggle; no drag required.
- Listing: all 14 projects, category switch, grid ↔ list toggle, every project reachable by keyboard.
- Detail motion-led: AFK FOREVER (poster + click-to-play, frames). Detail illustration-led: Heoro (Heoro/1–15.jpg). Back navigation always visible.
- Prototype interactions: hover preview, click-to-open, filter switching, one spatial behaviour (cards parallax/drag within bounds). Everything has a no-JS-motion fallback via `prefers-reduced-motion` and a "Reduce motion" toggle in the UI.
- Performance: no libraries required; if one is used it must be loaded locally or the mockup must degrade to static. Lazy images, `preload="none"` videos.

## Done when

Every project reachable in ≤2 interactions by keyboard and by touch; mockup runs from disk, no console errors, no broken asset paths; nothing outside this folder changed; evaluation clearly states if the direction is a poor fit for any project.

## Open questions to list

Does owner want 3D at all; appetite for custom cursor; which projects are allowed to be playful.
