# Concept 3 — Minimalist Art Direction

Deliver a standalone [interactive preview](index.html) beside the other V2 concepts. Keep the original research mockup and V1 intact. Production Astro work follows direction approval.

## Inputs and design decisions

Use the [brief](../../../docs/planning/portfolio-v2-creative-concepts-en/03-minimalist-art-direction.md), [catalogue audit](../../00-shared-content-audit.md), [visual study](../../direction-03-minimalist-art-direction/visual-system.md) and [shared intro requirements](../INTRO-VIDEO-SPEC.md). The opening film is required. Retain all 14 projects so visitors can compare media formats.

Follow the black film stage with warm paper, generous margins, a framed portrait, serif display type and small numbered captions. A framed crop leaves room for annotations without obscuring the face. Let the artwork supply the strongest colour changes.

## Build sequence and acceptance criteria

1. **Content.** Resolve original media relative to the preview. Check the shared portrait and discipline labels against sibling concepts. Preserve Vietnamese spelling. Omit or explicitly mark missing credits, dates and owner copy.
2. **Film.** Load map_effect.mp4 inline with metadata preload and muted autoplay. Contain the entire frame even on narrow screens, accepting letterboxing. Keep sound opt-in. If playback fails, retain accessible play and skip actions. Keep project videos deferred.
3. **Transition.** Divide scroll distance by viewport height and clamp to 0–1. At halfway expect half opacity and half audible volume. Pause beyond the boundary and resume on return unless manually paused. Offer a hint in the last three seconds. Advance on first completion only if idle for two seconds and above the midpoint. Remove playback when navigating away.
4. **Identity.** Begin with quiet space, reveal the portrait, introduce the full name, add numbered controls and settle into Selected Works. Open explanations by keyboard or touch. Stack them on mobile. Skip must work immediately. Reduced motion disables autoplay, scroll fades and automatic movement and shows the complete identity.
5. **Browsing.** Follow featured work with archive preview, capabilities, about, contact and footer. Exercise category switching, accent-insensitive search, no matches and reset. Open AFK FOREVER for motion and AI Generated Art #1 for an uncropped sequence. Verify gallery arrows, Escape, focus return and navigation back to the listing.
6. **Review.** Test local Chromium at 1440, 768 and 390 CSS pixels. Capture opening, expanded identity, archive and representative details. Check overflow, wrapping and control visibility. Seek near the end to compare idle advancement with recent input. Record limitations alongside evidence.

Before production, confirm final biography, project credits and contact details. Compare ease of reaching the first project and legibility of annotations across concepts.
