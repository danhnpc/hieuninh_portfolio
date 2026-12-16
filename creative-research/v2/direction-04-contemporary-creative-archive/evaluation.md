# Direction 04 review

Open [the archive](index.html) directly or [compare concepts](../index.html). Keep the original media folder in place.

## Chromium evidence

### 1440 pixels

[film](evidence/1440-film.jpg) · [step1](evidence/1440-step1.jpg) · [step2](evidence/1440-step2.jpg) · [step3](evidence/1440-step3.jpg) · [step4](evidence/1440-step4.jpg) · [step5](evidence/1440-step5.jpg) · [annotation](evidence/1440-annotation.jpg) · [motion](evidence/1440-motion.jpg) · [home](evidence/1440-home.jpg) · [listing](evidence/1440-listing.jpg) · [photos](evidence/1440-photos.jpg) · [viewer](evidence/1440-viewer.jpg)

### 768 pixels

[film](evidence/768-film.jpg) · [step1](evidence/768-step1.jpg) · [step2](evidence/768-step2.jpg) · [step3](evidence/768-step3.jpg) · [step4](evidence/768-step4.jpg) · [step5](evidence/768-step5.jpg) · [annotation](evidence/768-annotation.jpg) · [motion](evidence/768-motion.jpg) · [home](evidence/768-home.jpg) · [listing](evidence/768-listing.jpg) · [photos](evidence/768-photos.jpg) · [viewer](evidence/768-viewer.jpg)

### 390 pixels

[film](evidence/390-film.jpg) · [step1](evidence/390-step1.jpg) · [step2](evidence/390-step2.jpg) · [step3](evidence/390-step3.jpg) · [step4](evidence/390-step4.jpg) · [step5](evidence/390-step5.jpg) · [annotation](evidence/390-annotation.jpg) · [motion](evidence/390-motion.jpg) · [home](evidence/390-home.jpg) · [listing](evidence/390-listing.jpg) · [photos](evidence/390-photos.jpg) · [viewer](evidence/390-viewer.jpg)

The five steps sample the actual CSS animations at fixed times. The annotation opens Từ Từ. The gallery path filters to photography, orders A–Z, opens Photo Project #1, advances an image, closes with Escape, visits Kiến Trẻ and returns to the two results. The compact index makes that path short, while three large works separate the first impression from the catalogue. Long galleries still require scrolling, especially on phones.

## Verification

- check.cjs passed at 1440 × 960, 768 × 960 and 390 × 844. It checks intro playback, skip, page width, filtered navigation, accent folding, empty results, reset, keyboard image navigation and reduced motion.
- film-check.cjs passed idle advancement, recent input suppression, late hint and scroll return. All 159 catalogue media paths exist. This does not verify every clip’s playback.
- Vercel Web Interface Guidelines review covered keyboard access, labels, visible focus, touch controls, media sizing, URL state and motion preferences.

## Remaining findings

index.html:13 - opening film has controls but no verified caption track.
archive.js:78 - project players lack verified timed captions. Confirm transcripts before release.

Testing used local files and simulated viewports. Physical phones, Safari, screen readers and network performance remain untested. No deployment or production conversion was performed.
