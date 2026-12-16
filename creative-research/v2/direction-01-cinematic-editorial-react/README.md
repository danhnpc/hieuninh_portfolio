# Direction 01, Cinematic Editorial (React 19.3 + View Transitions)

High-fidelity React prototype of the Ninh Phan Quang Hieu portfolio. Three projects are built in full (AFK FOREVER, AI Generated Art #1, Heoro). The other 11 catalogue projects appear as archive samples, labelled "sample only".

## Run

```bash
npm install        # only inside this folder
npm run dev        # http://127.0.0.1:5173/
npm run build      # tsc --noEmit, then vite build into dist/
npm run preview    # serve the production build
npm run thumbs     # optional: regenerate WebP derivatives (sharp) into src/assets/thumbs
```

Media is read from the existing `Editable Portfolio Website_files/` folder through Vite `publicDir` (`build.copyPublicDir: false`, so the build does not copy it). Originals are never modified. Previews in the UI are WebP derivatives in `src/assets/thumbs`; full-size originals load only in the lightbox.

## Routes (hash router)

`#/` home (video intro, identity reveal, selected works, archive preview, capabilities, about, contact) / `#/selected` / `#/work` archive / `#/work/afk-forever` / `#/work/ai-generated-art-1` / `#/work/heoro` / `#/reveal-states` storyboard of the 5 reveal stages.

Needs a browser with View Transitions (Chromium 125+, Safari 18.2+, Firefox 144+). Elsewhere it works without animation.

See `visual-system.md`, `interaction-notes.md`, `web-design-audit.md`, `test-log.md`, `evaluation.md`. Screenshots are in `evidence/`.
