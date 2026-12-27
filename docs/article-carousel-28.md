# Step 28 — Shared article and product carousel

- Home: six existing articles use the same Swiper-based navigation as product shelves.
- Article details: three related articles use that same carousel. The /blog archive retains its nine-article grid.
- Responsive article cards: one full card plus a preview on mobile, two on tablet and three on desktop; product widths are unchanged.
- ShelfCarousel owns common slide mapping, keyboard support, breakpoints and navigation; shared CSS handles the arrows and hidden edge controls. Feature-specific CSS controls card widths and visual layout.
- Hero pagination uses its existing scoped color variables; the default colors are unchanged.
- No dependency or lockfile changes.

Validation:
- node --test tests/*.test.mjs
- npm run build
- Browser: tests/article-carousel.browser.mjs (navigation, RTL, responsive sizes, mouse/touch interactions, article routes), tests/editorial-27.browser.mjs, tests/home-collections.browser.mjs, and selected regression tests in tests/carousel.browser.mjs.
- Existing repository-wide lint issues in the authentication and hero code are outside this change.
