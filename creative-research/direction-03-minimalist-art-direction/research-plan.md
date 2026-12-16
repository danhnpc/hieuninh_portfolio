# Plan 03 — Minimalist Art Direction

Brief: `docs/03-minimalist-art-direction.md`. Shared facts: `creative-research/00-shared-content-audit.md` (read both first).
Output folder: `creative-research/direction-03-minimalist-art-direction/` (this folder).

## Approach decided up front

Test **a warm off-white base with a single ink-dark text colour and one accent**, plus a second palette variant (dark warm grey). Personality comes from typography (a distinctive display face for the name and project titles, a neutral text face) and from precise, asymmetric spacing rather than decoration. Archive = strict uniform grid with controlled exceptions for 3–4 featured projects. Video gets a framed player with visible controls and caption.

## Tasks (in order)

| # | Task | Output | Depends on |
|---|---|---|---|
| 1 | Read brief + shared audit; recap + open questions | top of this file | — |
| 2 | Research 5–7 references across **different disciplines** (graphic designer, photographer, illustrator, motion designer, art director, studio). Per ref: URL, creator, visual rule, strengths, weaknesses, how personality survives, relevance. Verified vs proposed | `references.md` | 1 |
| 3 | Content fit: how neutral UI handles Neopets saturation, Heoro illustration, AI PNGs, photography, AFK video | `content-fit-analysis.md` | 1 |
| 4 | Brainstorm 2–3 variations (type-led hero vs image-led hero; uniform vs varied archive). Pick one with rationale and say what makes it not a generic template | "Variations" section of `visual-system.md` | 2, 3 |
| 5 | Visual system: type system (display/heading/body/label/metadata, responsive scale, line length, Vietnamese diacritics check), 2 palettes with HEX for bg / secondary / text / muted / accent / border / focus / hover with computed contrast ratios and image-edge cases, grid (columns, gutters, max width, section spacing, card ratios), media framing and caption rules, motion principles incl. when to use none | `visual-system.md`, `moodboard/index.md` | 4 |
| 6 | Build mockup | `mockup/index.html` (+ css/js) | 5 |
| 7 | Interaction notes | `interaction-notes.md` | 6 |
| 8 | Evaluation with 1–5 scores + evidence + limitations + data issues | `evaluation.md` | 6 |

## Mockup spec (hash routes `#/`, `#/work`, `#/work/ai-generated-art-1`, `#/work/afk-forever`)

- Home desktop: identity, featured work (AI Generated Art #1, Heoro, Neopets, AFK FOREVER), archive preview, capabilities, about, contact, footer (non-catalogue copy marked placeholder).
- Home mobile: type scaling and content priority clearly different from desktop.
- Listing: all 14 projects, category controls, labels (type + name + description), **an empty/filtered state** (e.g. a filter combination with zero results shows a message and a reset).
- Detail image-led: AI Generated Art #1 (AI/1/1–11.png at large size, uncropped). Detail motion-led: AFK FOREVER (framed video, poster, visible controls, caption, frames).
- Interactions: nav, filtering, open project, gallery controls (prev/next, keyboard, Esc), restrained feedback only (opacity/underline, ≤200 ms). Reduced-motion: no transitions.
- Palette switcher (light/dark warm) on the mockup so both palettes can be reviewed on the same content.

## Done when

Contrast ratios stated and correct (compute them, don't guess); Vietnamese titles render; mockup runs from disk with no console errors or broken paths; nothing outside this folder changed.

## Open questions to list

Font licensing; whether the owner prefers light or dark; real roles/years for the metadata line.
