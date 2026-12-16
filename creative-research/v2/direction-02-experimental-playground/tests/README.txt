Prototype checks (Node 24 + Microsoft Edge, no npm packages). Run from this folder:
  node check-static.js        syntax, asset paths, forbidden fonts/glows, min font size
  node cdp-intro.js           intro video behaviour (24 checks)
  node cdp-reveal.js          identity reveal at 1440/768/390 (47 checks)
  node cdp-app.js             home, archive, three detail pages, storyboard, menu (71 checks)
  node cdp-fonts-sizes.js     min 11px text audit at 3 widths, Vietnamese glyph check
Edge path is hard-coded in cdp.js. Screenshots are written to ../evidence/.
