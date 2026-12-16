# Visual system, Direction 01 Cinematic Editorial (React)

## Direction statement
A screening room for one person's work. Projection-black surfaces, cool reel grey, one signal orange sampled from the portrait's trousers, with the denim of the jacket as a secondary cue. Headlines are condensed heavy sans in capitals (Archivo, width 62%), set against a single italic serif word (Noto Serif Display italic) for voice. Labels are mono (JetBrains Mono) like film slates and timecode. Content is framed like a programme: "Reel 01", "Case 01 / 03", "Frame 12 / 49". The signature move is the shared-element morph from a reel/archive card to the case hero and title.

No cream or beige UI surfaces (the cream seen in screenshots is artwork inside Heoro and AFK). No radial halos or glow, no gradients (the film sprocket is solid shapes). No Inter, Roboto, Fraunces, Geist, Plus Jakarta Sans or Space Grotesk. Smallest text is 12px. All three families ship Vietnamese subsets (self-hosted woff2).

## Improvement over the previous Concept 1
The previous mockup was a static paper-base page with serif statements, no browser run, and click-to-play only. This build changes:
- It is a real React app with routes, a verified intro, a scroll-driven identity reveal, morph transitions and keyboard-complete galleries.
- Dark screening surfaces are the default, so video and art sit on neutral black; a cool grey "reel" band is used for the archive (not paper or cream).
- Detail pages are typed (motion-led player, illustration viewer with filmstrip, uncropped AI plates with lightbox) instead of one template.
- The previous run recorded no screenshots; this one has 35 browser screenshots and a test log.

## Palette (HEX, contrast computed by `scripts/contrast.mjs`)
| Token | HEX | Use |
|---|---|---|
| ink-0 | #090C0E | page, header, player |
| ink-1 | #11171B | selected-works section |
| ink-2 | #1A2229 | raised panels |
| line-d | #2B363E | hairlines on dark |
| reel / reel-2 | #D8DDE0 / #E7EBED | archive band |
| paper | #F3F5F6 | archive page (cool white-grey) |
| line-l | #AEB8BE | hairlines on light |
| txt-d / mut-d | #EDF0F1 / #A3B1B9 | text on dark |
| txt-l / mut-l | #0B1013 / #43525B | text on light |
| signal | #FF6A2B | accent on dark, buttons |
| signal-deep | #A93A0A | accent on light |
| denim / denim-lt | #2D4D74 / #9DB9DA | secondary |

| Pair | Ratio |
|---|---|
| txt-d on ink-0 | 17.13:1 |
| txt-d on ink-1 | 15.78:1 |
| mut-d on ink-0 / ink-1 / ink-2 | 8.92 / 8.21 / 7.32:1 |
| signal on ink-0 / ink-1 | 6.86 / 6.32:1 |
| ink-0 on signal (button) | 6.86:1 |
| txt-l on paper | 17.49:1 |
| mut-l on paper | 7.40:1 |
| signal-deep on paper | 5.82:1 |
| white on signal-deep (badge) | 6.37:1 |
| denim-lt on ink-0 | 9.70:1 |
| line-d on ink-0 (non-text) | 1.59:1 |
| line-l on paper (non-text) | 1.85:1 |

All text pairs pass AA (4.5:1). The hairlines are decorative dividers and fall below 3:1; interactive boundaries (buttons, inputs) use the lighter text colours or the focus ring (signal), not these hairlines alone. That is a deliberate, stated trade-off.

## Type scale
`--t-hero` clamp(3.4rem, 11vw, 10.5rem); `--t-1` clamp(2.6rem, 6.4vw, 6rem); `--t-2` clamp(1.9rem, 3.6vw, 3.4rem); `--t-3` clamp(1.35rem, 2.1vw, 1.85rem); `--t-body` clamp(1rem, 1.05vw, 1.0625rem); `--t-cap` 0.75rem (12px, mono labels). Case title uses clamp(3rem, 8.4vw, 8.2rem).

## Grid
Wrap max 1360px; side padding clamp(1.1rem, 3.2vw, 3rem). Case body is 8fr/4fr (7fr/5fr for the AI case) collapsing to one column under 960px. Archive grid 3, 2, 1 columns. Reveal stage is a 16:9 frame sized in `cqw` on wide containers and a stacked column on narrow ones. Header 56px.

## Motion tokens, mapped to view-transition classes
| Token | Value | Classes |
|---|---|---|
| duration-exit | 150ms | `.nav-*`, `.fade-out`, `.pop-out` |
| duration-enter | 210ms | `.nav-*`, `.fade-in` |
| duration-move | 400ms | `.nav-forward`, `.nav-back` slide (60px) |
| sequence move | 460ms, 120px | `.next`, `.prev` (project to project) |
| frame move | 300ms, 36px | `.frame-next`, `.frame-prev` (gallery) |
| duration-morph | 620ms | `.morph` (media), `.text-morph` (titles) |
| list | 420ms / 280ms | `.card`, `.card-in`, `.card-out` |
| ease / ease-io | cubic-bezier(.2,.7,.1,1) / (.65,0,.25,1) | all |

Reduced motion: `prefers-reduced-motion` or the on-page toggle (`html.rm`) sets view-transition durations to 0, pauses the intro video and shows the reveal fully composed.
