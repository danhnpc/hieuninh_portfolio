# References — Direction 01 Cinematic Editorial

Task 2 of `research-plan.md`. Research done in-session on 5 creators/studios, using WebFetch.

**Verification key**
- **verified (fetched)** — the page was fetched in this session and the observation comes from the fetched text.
- **interpretation** — my own design reading of a verified observation. Not a fact from the source.
- **not verified** — came only from a search snippet, or from a page that could not be fetched. Not used as evidence below.

**Screenshots:** no screenshot captured. The chrome-devtools tools were not used for references in this session. All evidence is from fetched text.

**Source caveat:** most Codrops pages are third-party write-ups by the studio that built the site. Where a creator's own site was also fetched, I cite it as the primary source. Fetched text is a summary by a small model; quotes are short and checked against the fetch output. Fields the fetch did not show are marked "not stated" rather than guessed.

---

## Ref 1 — Bisous (Bisous Production)

- **URLs**
  - Official site: https://bisous-production.com/ — verified (fetched)
  - Case study: https://tympanus.net/codrops/2026/06/29/inside-bisous-designing-an-editorial-experience-for-cinematic-cgi/ — verified (fetched)
- **Creator:** Bisous Production, a 3D and CGI studio. The Codrops article says the site was designed by Beaucoup, an interactive studio. Individual designers are not named.
- **Observed pattern**
  - Official site (verified): homepage shows image thumbnails and the "Bisous" title. Navigation is a "Menu" label leading to Index, About and Contact. The footer repeats navigation. No intro sequence, autoplay video or hero video is visible in the fetched text. The project list has 16 linked projects under `/work/`.
  - Case study (verified): a cinematic loader shows a sequence of visuals that becomes the homepage slider. The homepage is a full-screen vertical slider. Project detail pages use the same four-column grid, and each project ends in a continuous transition into the next.
  - Motion (verified): GSAP drives transitions. Titles fade in with randomised letter-by-letter opacity. Video is provided through a custom Vimeo player. The article does not say whether it autoplays.
- **Why it works (interpretation):** the cinematic feel comes from a sequence of full-bleed frames and continuous transitions, not from a long intro that the visitor has to sit through. Its homepage shows visuals straight away. Fits the direction's aim of cinematic pacing without an intro.
- **Limitation (verified):** the article lists no limitations. Performance, accessibility and mobile behaviour are "not discussed". Playback and autoplay settings for the Vimeo player are not stated.
- **Application to this portfolio (interpretation):** use one continuous, scroll-paced sequence of frames on the detail pages (AFK FOREVER frames 1–12) with no full-screen intro. Do not copy the vertical slider or the letter-by-letter hover effects. The mockup uses explicit prev/next controls instead.

## Ref 2 — Maria Vasilyeva (Sr. Visual & Interactive Designer)

- **URLs**
  - Official site: https://www.mariavasilyeva.com/ — verified (fetched)
  - Case study: https://tympanus.net/codrops/2026/10/20/maria-vasilyeva-portfolio/ — verified (fetched)
- **Creator:** Maria Vasilyeva. Surya Aditya, a web developer, co-built the site (Codrops article).
- **Observed pattern**
  - Official site (verified): nav is numbered: (01) Notes, (02) Melody, (03) Overture, (04) Jazz (external link). The site has an "Index"-style label set: "Selected", "All", "Thoughts". A loader reads "Loading the playlist" with a percentage. Sound and Annotations each have on/off toggles. The tagline is "Visual & Interactive Designer".
  - Case study (verified): Notes shows project images in a horizontal filmstrip with a playhead that follows scroll progress. Melody expands the hovered project and adjusts neighbouring row heights. Each project has its own soundscape, and sound can be turned on and off.
  - Motion (verified): trails on scroll, MSDF headings, loader with WebGL cover, and sound-bar-inspired page transitions. The author says "None of these animations are particularly loud."
- **Why it works (interpretation):** hover-to-expand gives one project focus without losing the rest of the list. The row-height adjustment keeps the whole index visible.
- **Limitation (verified):** the article has no trade-offs section. The author says "Some work better than others." `OffscreenCanvas` loader steps apply only "where supported". Performance and mobile are not discussed. Video autoplay is not stated.
- **Application (interpretation):** an expanding-row index could work for the listing hover state (with the title and type always visible, so focus and touch users get the same information). Hover-only expansion must not be the only way to read a title. The sound toggle idea is useful, but the mockup must keep audio off by default.

## Ref 3 — Stefan Vitasović (Creative Developer, Stockholm)

- **URLs**
  - Official site: https://stefanvitasovic.dev — verified (fetched)
  - Case study: https://tympanus.net/codrops/2025/03/05/case-study-stefan-vitasovic-portfolio-2025/ — verified (fetched)
- **Creator:** Stefan Vitasović, a creative developer based in Stockholm. Official site describes him as "Design-driven creative developer focusing on motion and interactivity" (verified).
- **Observed pattern**
  - Official site (verified): top links are Intro, Projects and About. The homepage has a "Loading" word and an "Intro" link, but the fetch does not show whether an intro plays. No video is mentioned in the fetched text.
  - Case study (verified): the homepage is a "welcome screen" that the visitor scrolls past to reach the projects. The projects page is an overview grid of videos. The main typographic motif is split letters assembling into words through masked horizontal motion. Page changes are crossfades of 0.5 s. Videos are used as WebGL textures on desktop, and mobile uses native HTML5 video.
  - Swiss-print influence (verified): the article describes offset grid layouts, generous empty space and typography as a focus.
- **Why it works (interpretation):** a "welcome" screen that is scrolled past keeps the homepage simple and lets the work appear quickly. The desktop/mobile split (WebGL on desktop, native video on mobile) is a clear example of mobile being lighter rather than scaled.
- **Limitation (verified):** the article has no limitations section. It states only that the mobile version omits the WebGL layer, "which keeps it lighter but means it isn't a full match for the desktop experience." Project detail pages are not described.
- **Application (interpretation):** the mobile version of this mockup should use native `<video>` with `preload="none"` and a poster, not a custom WebGL layer. The mockup's home should keep its hero simple, without an intro. Stated the same way as the source: detail-page structure is not evidenced here, so detail layout comes from other references.

## Ref 4 — Naked City Films (film and motion production collective)

- **URLs**
  - Case study: https://tympanus.net/codrops/2026/01/19/naked-city-films-designing-and-building-a-website-that-refuses-to-stand-still/ — verified (fetched)
  - Not fetched, so not used as evidence: https://nakedcityfilms.com/about (appears in search results only).
- **Creator:** Naked City Films, a film production collective. The Codrops article names the studio and the site build.
- **Observed pattern (verified, Codrops)**
  - Homepage and project index: layouts respond to content, and each project has its own spatial arrangement. Image height sets each row's height. Editors reorder projects by drag and drop (Sanity.io CMS).
  - Video: film thumbnails start a short autoplay on hover, with buffer time so video loads during a CRT-style shader transition. The article does not state the buffer duration.
  - Motion: transitions are "editorial-style cuts rather than fades". All animation uses one requestAnimationFrame loop.
  - Mobile (verified): uses reduced motion, a stronger touch focus and simplified views.
- **Why it works (interpretation):** hover-to-play with a short transition hides load time and makes the video feel like part of the page. The row-height logic lets portrait and landscape media share one index without cropping everything to one ratio.
- **Limitation (verified):** the article has no limitations section. It gives no performance metrics. Hover-to-play is the opposite of this direction's rule on video: the brief requires an explicit play button, and autoplay is only allowed when muted, not with sound.
- **Application (interpretation):** keep the row-height logic on the listing (image height sets the row). Do not copy the hover-to-autoplay video. The mockup uses an explicit play button, and the video is paused when it leaves view.

## Ref 5 — House of Yellow (creative content agency, Eindhoven)

- **URL**
  - Case study: https://tympanus.net/codrops/2026/09/16/house-of-yellow/ — verified (fetched)
  - Not fetched, so not used as evidence: https://www.awwwards.com/sites/house-of-yellow (search snippet only).
- **Creator:** House of Yellow, a creative content agency in Eindhoven working across film, photography, animation and branded content. Brand identity and web design by Ronald de Groot; creative development by Mees Verberne (Codrops, verified).
- **Observed pattern (verified, Codrops)**
  - Homepage: a full-screen logo moment plays over background video. GSAP changes the logo shapes so they interact with the footage.
  - "Made by Yellow" section: a visual grid for browsing, with a switch to a list view. The list view shows category, client, views and delivery time.
  - Custom video players rather than standard embeds. Videos are served through Vimeo.
  - Motion: Lenis for smooth scroll, GSAP with ScrollTrigger, MorphSVG. Stated aim: "The motion follows the visitor rather than fighting them."
- **Why it works (interpretation):** the grid/list switch lets a visitor scan quickly or read metadata. Metadata (category, client, delivery time) appears in the list view, so text is readable without hover.
- **Limitation (verified):** no stated limitations. Autoplay, sound, preload and font names are not stated. Mobile behaviour is not described.
- **Application (interpretation):** the listing should offer a grid/list toggle as a possible variation. Only catalogue metadata (name, type, description) appears there. Do not show client or delivery time, because the audit has none of these.

---

## Summary against the brief

| # | Reference | Creator type | Verified pages | Used for |
|---|---|---|---|---|
| 1 | Bisous | CGI studio | Codrops + official | Continuous sequence, no intro |
| 2 | Maria Vasilyeva | designer | Codrops + official | Hover-expanding index, sound toggle |
| 3 | Stefan Vitasović | creative developer | Codrops + official | Simple homepage, mobile is lighter |
| 4 | Naked City Films | film collective | Codrops | Row-height logic, hover-play to avoid |
| 5 | House of Yellow | agency | Codrops | Grid/list switch, metadata in list |

**Gaps (not verified):** no reference was checked for a project detail page with a long narrative. The Stefan official site and Bisous detail pages were not fully visible in the fetch. Detail-page structure relies on the brief, not on a verified reference. Also not verified: any real font used by these sites. The Bisous and Stefan fetches did not expose font names.

**Dropped:** template marketplaces and the Framer and AtelierIndex template pages from the first search. They are not creators' own sites, and the brief asks for real portfolios.
