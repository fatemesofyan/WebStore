# Step 22 — Refined carousel controls

Baseline: Memora-Source-21.zip. No changes to the shared Carousel API, header, routes, data, image art direction, design tokens or dependencies.

- Hero: smaller 6px inactive and 8px active cream/beige dots with 24px hit targets, translucent compact background, no visible play/pause icon. Autoplay remains 5000ms, resumes after manual navigation, pauses on hover, and honors reduced motion. A text-only pause/resume button is visually hidden until keyboard focus and remains available to assistive technology; the normal visual design has no play/pause control. A permanent visible pointer/touch pause control would be preferable for full accessibility; no WCAG conformance is claimed.
- Products: thin chevrons in 40px circular white controls, vertically centered, using existing design tokens. Swiper's own disabled/lock classes hide unavailable arrows only in the product CSS module. In RTL, the right/previous arrow is hidden at the beginning, both are shown in the middle, and the left/next arrow is hidden at the end. Both are hidden when all items fit. No new state or event listeners are required. No product scrollbar or autoplay.
- Existing browser tests updated to cover beginning/middle/end, return navigation, and the keyboard-only autoplay control.

Verification: `node --test tests/*.test.mjs`; `npm install`, `npm run lint`, `npm run build`; with Playwright and a running Next server, `node --test tests/carousel.browser.mjs`. The inherited package-lock lacks Swiper. The npm registry lookup failed with EAI_AGAIN in the editing environment, so full Next/Swiper runtime checks remain blocked.
