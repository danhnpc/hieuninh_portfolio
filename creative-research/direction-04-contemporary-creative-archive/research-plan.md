# Plan 04 — Contemporary Creative Archive

Brief: `docs/04-contemporary-creative-archive.md`. Shared facts: `creative-research/00-shared-content-audit.md` (read both first).
Output folder: `creative-research/direction-04-contemporary-creative-archive/` (this folder).

## Approach decided up front

Archive structure to build: **strict 12-column editorial grid with three card sizes (feature / standard / compact) assigned by rule, not randomly**, plus a toggle to a curated list/index with large hover/focus previews (the two archive structures the brief asks to compare). Detail pages use **three reusable patterns** that share the same header, caption style, metadata block and prev/next: (A) video-led + frame sequence (AFK FOREVER, Cupid), (B) artwork/illustration gallery (AI Generated Art #1, Heoro), (C) photography sequence (Photo Project #1). Only these three — they are the only types verified by the audit.

## Tasks (in order)

| # | Task | Output | Depends on |
|---|---|---|---|
| 1 | Read brief + shared audit; recap + open questions | top of this file | — |
| 2 | Research 5–7 multidisciplinary portfolios that have BOTH a work index and project pages. Per ref: URL, creator, project types shown, what is consistent vs what varies per project, strengths, weaknesses, application. Capture ≥2 different detail patterns where possible. Verified vs proposed | `references.md` | 1 |
| 3 | Content fit + **archive taxonomy** derived from the 14 audited projects (justify each category; flag projects whose medium is unknown, e.g. PMSG, SHEGAN, Bay Preschool, Kiến Trẻ) | `content-fit-analysis.md`, `archive-taxonomy.md` | 1 |
| 4 | Compare the two archive structures and pick the primary; write card-size rules (which project gets which size and why), spacing, label/metadata rules, hover/focus | "Variations" section of `visual-system.md` | 2, 3 |
| 5 | Visual identity + tokens: palette with HEX and interaction states, type hierarchy, spacing scale, caption rules, motion/transition rules (shared + per-pattern), responsive transformation of each card size to mobile | `visual-system.md`, `moodboard/index.md` | 4 |
| 6 | Project-detail pattern library: for A/B/C the required vs optional/reorderable sections, and how a new project type would be added without a redesign | `detail-patterns.md` | 4 |
| 7 | Build mockup | `mockup/index.html` (+ css/js) | 5, 6 |
| 8 | Evaluation with 1–5 scores + evidence + limitations + data issues | `evaluation.md` | 7 |

## Mockup spec (hash routes `#/`, `#/archive`, `#/work/afk-forever`, `#/work/heoro`, `#/work/photo-project-1`)

- Home desktop: identity, curated Featured Works (visually distinct from archive), archive preview, capabilities, about, contact, footer (non-catalogue copy marked placeholder).
- Home mobile: explicit content order; feature/standard/compact cards collapse into stated mobile patterns.
- Archive (desktop and mobile): all 14 projects, category filters from the taxonomy, grid ↔ index toggle, ordering control, ≥2 card treatments, every project identifiable if its image fails (alt/placeholder title block — test by one deliberately broken image).
- Details: AFK FOREVER (pattern A), Heoro (pattern B), Photo Project #1 (pattern C). Each has previous/next navigation and a back-to-archive link; important info never hover-only.
- Interactions: filter, open/close project (simple fade/slide transition shared across all), prev/next, gallery lightbox with keyboard. Reduced-motion and touch alternatives.

## Done when

Taxonomy table covers all 14 projects with no guessed medium; three detail patterns demonstrably share one identity; mockup runs from disk, no console errors or broken paths; nothing outside this folder changed.

## Open questions to list

Medium of PMSG/SHEGAN/Bay Preschool/Kiến Trẻ videos; owner preference on number of categories; whether Photo Project #2 (Photos/2) is a separate project.
