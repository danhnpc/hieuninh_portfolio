# Concept 01 web interface review

## `src/shared/Layout.astro` and `src/shared/base.css`

✓ Pass. Semantic landmarks, document language, focus styling, keyboard skip link, local font preload, and theme colors.

## `src/shared/Intro.astro` and `src/shared/intro.ts`

✓ Pass. Visible play/pause, mute, skip, named group, status announcements, motion preference, playable source, and readable in-frame subtitles.

`creative-research/v3/src/shared/Intro.astro:12` — Add a full text equivalent or separately selectable timed captions for the original speech during production hardening. The video retains burned-in subtitles and has a descriptive alternative.

## `src/concepts/sculptural/`

✓ Pass. Buttons and links preserve their browser semantics. Buttons expose `aria-expanded`, maintain visible focus, dismiss with Escape, and restore focus on close. The selected note can be opened from a URL. All three modes preserve the HTML text and portrait alt text. The mobile layout provides 44 px or larger action heights and avoids horizontal overflow at 320 px.

The initial axe run found a visible-name mismatch in the wordmark and work-card links. The wordmark now includes the visible label in its accessible name, and cards use their visible text as the accessible link name. Repeated automated checks passed.

## `src/shared/Artwork.astro` and `src/shared/ProjectFilm.astro`

✓ Pass for dimensions, lazy loading, native playback, and meaningful image alternatives. All artwork frames used in detail pages preserve the complete image.

`creative-research/v3/src/shared/ProjectFilm.astro:12` — Add approved transcripts or timed tracks for the original project films before public production. The text descriptions cover key visual content.

## `src/pages/`

✓ Pass. One page heading, layered headings, navigable cards, and three project routes verified. Archive cards use links with visible hover and focus states. Their image wells fit the complete source artwork.
