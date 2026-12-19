# Mobile product layouts — 18.1

- Home: `ProductSection` selects `mobileLayout="carousel"`; native RTL horizontal scrolling below 640px with scroll snap and a decorative progress indicator. Four existing products are retained, no autoplay or looping.
- Catalog: `ProductSection` selects `mobileLayout="list"`; below 640px one card per row, image on physical left, details on right. Card rendering and pricing are shared with Home.
- At 640px and above, the original grid remains. Related products and favorites were not changed.
- See comments in `ProductSection.jsx`, `ProductCard.jsx`, and `tests/mobile-layout.browser.mjs`.

Verification: 26 Node unit tests passed. TypeScript transpilation syntax check passed for 102 JS/JSX files. Static component rendering with stub React/Next and icons plus compiled Tailwind CSS was checked in Chromium at 320, 360, 390, 430, 639, 640, 768 and 1440 pixels for Home/catalog. Native RTL scroll to last card and return, geometry, and overflow were checked. React event/hydration, live progress updates, and full Next.js build/lint were not verified in that fixture.

Run actual application tests locally after starting `npm run dev` in a separate terminal:

```sh
node --test tests/*.test.mjs
npm run lint && npm run build
# If Playwright isn't installed: npm install --no-save --package-lock=false playwright
# npx playwright install chromium
MEMORA_BASE_URL=http://localhost:3000 node --test tests/mobile-layout.browser.mjs tests/product-card.browser.mjs tests/product-layout.browser.mjs
```
