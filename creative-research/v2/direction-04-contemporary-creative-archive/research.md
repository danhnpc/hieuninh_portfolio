# Concept 4 — Contemporary Creative Archive

**Recommendation — exhibition wall and compact index.** A visitor can judge Hieu’s range from three images and still locate any of the 14 projects by title or medium. Give each project a permanent catalogue number so its identity survives filtering, view changes and the transition into a detail page.

## Three directions compared

| Approach | What visitors see | Strength | Cost |
|---|---|---|---|
| **A. Exhibition wall and index** | A wide animation still, a book spread and a tall photograph compose the opening selection. The complete archive follows with thumbnails and consistently aligned names. | Strong opening for an unfamiliar visitor. Returning visitors can jump directly to the index. | The three features need individually chosen crops. Use one record per project in both places. |
| B. List with a changing proof | Focus a named row to place its preview beside the list. Mobile rows include thumbnails and open with one tap. | Fast title comparison, particularly useful for repeat visits. | A visitor who scans pictures sees one large work at a time. A changing preview can distract keyboard users. |
| C. Chapters by discipline | Animation, image-making and photography each introduce an ordered sequence with a large lead work. | Clear path for someone commissioning one specific type of work. | An illustrated AR book with a video crosses chapters. Repetition and uneven chapter lengths weaken a small collection. |

A combines the visual range of C and the quick lookup of B. Try it with **Từ Từ**, **AFK Forever** and **Photo Project #1**. Keep the film legible at 16:9, pair the book art with the portrait, and let mobile visitors see the three works in the same reading order.

## Six reference sites

The observations below come from retrieved page content, links and control labels. The last column describes proposals for Hieu. External site animations and breakpoints were not tested, and external screenshots were unavailable.

| Reference | Observed structure | Useful adaptation and limit |
|---|---|---|
| [Order — Work](https://order.design/), [Index](https://order.design/index), [Salt Lick on Salt Creek](https://order.design/project/salt-lick-on-salt-creek) | Work and Index share navigation. The index has discipline links. A packaging and identity case opens with images and repeats its disciplines. | Give the visitor separate paths for viewing and lookup. A handful of medium filters suffices for this catalogue. |
| [Dondre Green — Work](https://www.dondregreen.com/work), [Resonance](https://www.dondregreen.com/short-films/resonance) | Gallery and Grid sit alongside photography, art direction and short films. A film page exposes Back, a player and credits. | Use medium-appropriate details under stable navigation. Hieu’s catalogue lacks comparable credits, so leave those fields out. |
| [Chems Studio](https://www.chems.studio/), [The Summit](https://www.chems.studio/projects/the-summit) | A short archive menu appears on the video page alongside credits, sound and playback controls. | Keep a clear path back to the selected category. A brief contact link suffices for this preview. |
| [Pentagram — Work](https://www.pentagram.com/work), [La Jolla Playhouse](https://www.pentagram.com/work/la-jolla-playhouse) | The index offers search across several dimensions. Individual identity projects have room for narrative and credits. | Use familiar searchable project titles. Omit sectors, years and office filters that have no supporting data here. |
| [Studio Mut](https://www.studiomut.com/) | The studio pairs practice areas such as festivals, digital products and exhibitions with groups of examples. | Connect each discipline on the profile plate to an example. A practice-only navigation would bury hybrid projects. |
| [Studio Lenzing — Work](https://www.studiolenzing.com/work) | Compact entries carry project name, year and deliverables. Selected works add descriptive context for apps and brand projects. | Separate the brief selection from the fast index. Use verified media counts in place of unknown years. |

## Proposed visual and interaction rules

- Retain the [opening film](../INTRO-VIDEO-SPEC.md). Reveal the square portrait before the large sans-serif name. Attach three or four discipline labels to the portrait and let each open an example by click, keyboard or tap. Show the settled plate directly for reduced motion.
- Use warm grey paper, dark type, tabular numerals and one orange selection marker. Pair colour with an underline or a printed selection mark. Let photographs, book spreads and film posters carry the remaining colour.
- Build the archive from the [shared audit](../../00-shared-content-audit.md). Filter by available media when the creative discipline is uncertain. A project with a video and images can appear under either filter. Keep names visible when an image fails. Avoid guesses about client, date and role.
- Keep the title, medium, return path and previous/next positions stable. Give Từ Từ a player, AFK Forever a process sequence and Photo Project #1 an uncropped still gallery. Preserve filters and return focus to the originating entry. On touch screens, a single tap opens each project.
- Check that visitors can skip the film, discover each feature, find Kiến Trẻ without accents if search is present, step through filtered results and return to their place. Repeat at 1440, 768 and 390 CSS pixels.
