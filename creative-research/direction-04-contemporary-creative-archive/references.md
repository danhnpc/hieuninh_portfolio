# References — Direction 04 (Contemporary Creative Archive)

Status key: **verified** = page fetched or searched in this session. **partial** = some views verified, others not. **article-verified** = only a write-up was fetched. Nothing here is a screenshot; no screenshots were captured.

| # | Creator | URL(s) checked | Status | Project types shown | Index / project pages |
|---|---|---|---|---|---|
| 1 | Pentagram | https://www.pentagram.com/work ; https://www.pentagram.com/work/la-jolla-playhouse | verified | Mixed: identity, architecture, digital, film | Index has sector and discipline filters, search, "Load more" pagination; cards show title, description, sector tags. Project page: hero with tags, sections, credits (client, sector, discipline, office, partner, team), no year, one Next Project card, no previous link. |
| 2 | Sagmeister & Walsh | https://www.sagmeisterwalsh.com/work/ ; https://www.sagmeisterwalsh.com/work/all/beauty-book/ | verified | Mixed: film, identity, books, installations | Index: three cards labelled Video or Thumbnail, no filters. Project: 16-image gallery, "Project info +" toggle, credits, no client/year/discipline, Previous/Next links, related projects. |
| 3 | Chems.Studio | https://www.chems.studio/ ; https://www.chems.studio/projects/the-summit | verified | Campaign, production design, video | Archive with All / Campaign / Production Design / Video toggles; entries show title, client, services. Project page is a horizontal narrative. |
| 4 | Chems.Studio (process write-up) | https://tympanus.net/codrops/2026/08/08/designing-a-flexible-digital-archive-for-chems-studios-creative-practice/ | article-verified | as above | Three-column archive; horizontal project narrative; Swup.js page transitions. Read as a Codrops write-up; not a live check of behaviour. |
| 5 | Au-rel.io (write-up only) | https://tympanus.net/codrops/2026/11/09/au-rel-io/ | article-verified | Creative portfolio | 12-column square module; curated index; cursor label showing title, category, year; slide-up detail transition; mobile looping vertical sequence. **Live site https://au-rel.io/ failed to load (ECONNRESET) — not verified live.** |
| 6 | Dondre Green | https://www.dondregreen.com/ ; case study https://tympanus.net/codrops/2025/01/07/case-study-dondre-green/ | partial | Art direction, photography | Homepage verified; a card grid of work was seen on the homepage. Project URLs follow /art-direction/… and /photography/…; **a project detail page was not fetched**. Case study verified as article. |

## Dropped

- Experimental Jetset: homepage fetch returned only a fragment; no index confirmed. Not used.

## Observed patterns (from verified pages only)

- **Consistent across sites:** one typographic voice, stable caption/metadata styling, consistent navigation between projects (Pentagram, Sagmeister & Walsh, Chems.Studio).
- **Varies by project:** card treatment (video vs still on S&W; tag set on Pentagram) and detail composition (gallery, horizontal narrative, single hero).
- **Metadata placement:** credits sit in a secondary panel or footer block, not on cards (Pentagram, S&W). This supports keeping cards minimal.
- **Filters:** Pentagram and Chems.Studio use category toggles; S&W does not filter. Filters are a choice, not a given.

## Proposed adaptations (not observed; our design decisions)

- Strict 12-column grid with three card sizes (from Au-rel.io's square module and Chems.Studio's archive, observed in write-ups only).
- Grid ↔ curated index toggle (proposed; no reference verified this exact toggle).
- Shared detail header and prev/next block across three patterns (matches Pentagram and S&W, verified).

## Known gaps

- No screenshots captured. Chrome DevTools screenshots were not taken in this phase.
- Au-rel.io and Dondre Green detail pages not verified live.
