# MEMORA — Step 19 / Hero and product carousels

Baseline: Memora-Source-18.2.zip. No backend or Redux changes.

## Implementation
- Swiper React 11.2.10, exact dependency in package.json. Hero uses Navigation, Pagination, Mousewheel, A11y. Products use Navigation, Scrollbar, Mousewheel, Keyboard, A11y. No autoplay; drag/swipe, arrows, horizontal trackpad, RTL.
- Three clickable hero banners; six WebP assets composed from the existing MEMORA images with separate crops and Persian text/CTA. Desktop 2400x800; mobile 1200x600. `picture` + `getImageProps`, mobile breakpoint 768px. First image eager/high, later images lazy; browser decides when to fetch nearby lazy images. Visible H1 remains in the home product section. Link text is supplied by the banner alt. Gift banner currently links to the existing catalog; finder links to `/perfumeFinder`.
- Home has 16 slides. Existing catalog had eight entries; eight additional explicitly preview-only records have no verified photos, prices, ratings, stock or purchasable variant. Existing detail routes still resolve, preview detail pages are noindex, and preview entries are excluded from related-product suggestions. Catalog keeps its existing responsive grid/list with 16 entries.
- No fabricated product photos or prices. Replace preview-only records with real catalog data before release.
- Existing primary palette and other page sections are retained. The hero animation stylesheet was removed because it is no longer referenced.

## Install and run
From project root, after applying the patch or extracting the full source:

```sh
npm install
npm run lint
node --test tests/*.test.mjs
npm run build
npm run dev
```

`package-lock.json` is intentionally still the original baseline: npm registry DNS was unavailable in the preparation environment. `npm install` is required to resolve the pinned Swiper version and regenerate the lockfile. Do not run `npm ci` before that. No dependency other than Swiper was requested.

For browser verification (in another terminal, with the Next.js server running):

```sh
npm install --no-save --package-lock=false playwright
npx playwright install chromium
MEMORA_BASE_URL=http://localhost:3000 node --test tests/carousel.browser.mjs tests/mobile-layout.browser.mjs tests/product-layout.browser.mjs
```

Use the actual server port (e.g. 3001 if 3000 is occupied). Check mobile touch, desktop drag, arrow and trackpad movement, correct `currentSrc` in Network, and LCP/CLS in Lighthouse. Native lazy loading may fetch adjacent slides early. No runtime or performance guarantee is made without browser measurement.

## Verification in preparation environment
- Executed Node unit tests: 27 passed, 0 failed.
- npm install: blocked by EAI_AGAIN resolving registry.npmjs.org.
- ESLint and Next build: attempted; unavailable executables because dependencies were not installed.
- Playwright browser test: attempted; package unavailable. Browser behavior, rendering and performance remain unverified.
