# Visual system: Concept 02, Experimental Digital Playground

## Direction statement
A portfolio treated as a toy table: solid, saturated surfaces, thick ink outlines, hard offset shadows, tiles and stickers that tilt, flip, snap and orbit. Playful through objects and motion, never through glow, blur or gradient atmosphere. Each of the three built projects gets one tactile signature interaction (flip the book, pick a card from the fan, sticker pair).

## How it differs from Concept 1 (cinematic editorial)
Concept 1 is image-led and quiet (editorial type, film-like pacing). Concept 02 is object-led and loud: flat colour blocks instead of photography as atmosphere, 3 px outlines and 6 px hard shadows instead of hairlines, a variable grotesque with tight tracking instead of an editorial serif voice, motion that is bouncy (spring easing) instead of slow dissolves. Navigation is a floating pill; work is a pinboard of tilted tiles; the reveal is letter tiles plus orbiting markers.

## Palette (hex, contrast computed by script with WCAG relative luminance)
| Token | Hex | Role |
|---|---|---|
| --ink | #1A1238 | text, outlines, shadows, intro backdrop |
| --paper | #F3F0FF | page surface (a cool lilac white, not cream) |
| --white | #FFFFFF | cards, tiles |
| --blue | #2459D9 | reveal stage, project headers |
| --violet | #6B35D9 | AI accent |
| --pink | #FF5FA2 | Video accent, highlights |
| --yellow | #FFD43B | primary buttons, Design accent |
| --green / --mint | #2FB457 / #9BE8B4 | Photo accent, tags |
| --mut | #4A3F7A | secondary text |
| --line | #CFC6F2 | grid-paper hairlines |

Contrast ratios in use: ink on paper 15.76, ink on white 17.68, ink on yellow 12.41, ink on pink 6.24, ink on mint 12.29, ink on green 6.56, white on blue 5.99, white on violet 6.70, white on ink 17.68, yellow on ink 12.41, mut on paper 8.20, mut on white 9.20. Pairs deliberately not used for text: white on pink 2.83, white on green 2.70, ink on blue 2.95, yellow on blue 4.20 (only used for non-text focus rings).
No cream or beige, no black plus neon, no radial gradients or halo glows. The only gradient in the code is the hairline grid-paper background made of two linear-gradients (a ruled pattern, not a glow). The pale beige tones visible in some cards come from the owner's own thumbnails.

## Typography (all self-hosted woff2 in fonts/, 472 KB, Vietnamese subset included)
- Display: Bricolage Grotesque 700-800, tight tracking (-0.01 to -0.03em). Chosen for character and a real Vietnamese subset; it is not on the prohibited list.
- Text: Lexend 400-700, very legible at body sizes, Vietnamese subset.
- Labels: DM Mono 500, uppercase with tracking, for counters, kickers and timecodes. DM Mono has no Vietnamese subset, so it is used only for Latin labels (no Vietnamese text is set in it).
Scale: hero clamp(2.8, 9.5vw, 8.5rem); h-xl clamp(2.5, 7vw, 6.2rem); h-lg clamp(2, 4.6vw, 4rem); h-md clamp(1.5, 2.6vw, 2.2rem); lede clamp(1.05, 1.5vw, 1.3rem); body clamp(.95, 1.05vw, 1.05rem); smallest functional text .6875rem (11 px), audited in a browser at 1440/768/390.

## Grid, shape, spacing
- Container min(1280px,100%), side padding clamp(1.1rem, 3.4vw, 3rem). Boards are a loose 12-column feel with tilted tiles (--rot per tile).
- Radius 20 px cards, pill buttons 999 px, outline 3 px, shadow 6 px 6 px 0 ink. Touch targets at least 44 px.
- Shapes use border-radius and borders only; clip-path is limited to one simple triangle.

## Motion tokens and what each communicates
- --d-fast .15s: press feedback (a button moving into its shadow).
- --d-med .4s: panels, stage text fading in.
- --d-slow .8s: page-turn leaf, reveal object entrances.
- --spring cubic-bezier(.3,1.55,.5,1): overshoot on tiles and stickers, meaning "this is a physical object".
- --ease cubic-bezier(.2,.8,.2,1): everything else.
- Reveal timeline 0 / 0.6 / 1.7 / 3.0 / 5.6 s with a 2.6 s orbit; no scroll hijack. Reduced motion (OS setting or the on-page toggle) jumps to the settled state, swaps instead of flips, disables flip-through and the intro auto-scroll.
