# Memora 18 — Mobile layout

Baseline: Memora-Source-17.2.zip. No package or lockfile changes, no image/data or authentication changes.

- Home: 4 selected products; catalog: all 8 mock products. Two columns on phone widths.
- Mobile hero: photo and text are separate, with shorter entrance animation. Category cards use a compact aspect ratio and the entire card is a link.
- Header: shorter top bar, clear search placeholder, active catalog/category navigation. Bottom navigation retains the safe-area padding.
- Footer: native disclosure groups on narrow screens, original desktop link presentation, compact spacing. Existing placeholder links and newsletter integration are unchanged.
- Product detail: compact gallery and purchase options, four visible short information labels (full accessible labels), sticky offsets retained, compact notes/specifications/reviews, two-column related products.
- Product card mobile name 13px, price 15px, larger media and up to two description lines; readability rather than minimum height.

## Verification

- `node --test tests/*.test.mjs`: 26 passed.
- TypeScript transpilation syntax diagnostics: 102 JS/JSX files passed (not type checking, ESLint or Next.js compilation).
- Chromium layout check: actual component JSX rendered with a lightweight React/Next stand-in, Tailwind CSS 4.1.10 compiled from class names, CSS module selectors scoped, local image/font assets embedded. Icon shapes were stand-ins. Header resize measurement mirrored the existing effect; React event handlers and hydration were not exercised. Three pages (home, catalog, Coco detail) at widths 320, 360, 390, 430, 768 and 1440: 18 passed. Checked document overflow, card count/columns and card height, hero separation, four visible detail tabs, native anchor positioning and native footer disclosure. Measured max card heights at 320/360/390/430/768/1440: 309/293/285/297/309/318 px (rounded up).
- Actual Next.js build and ESLint blocked: `npm ci --offline --ignore-scripts --no-audit --no-fund` failed with ENOTCACHED for zod-validation-error. No full application browser test executed.
- New `tests/mobile-layout.browser.mjs` verifies the actual app when a dev server and Playwright are available. Syntax checked only. Existing card browser test mobile media cap updated from 150.5 to 160.5 px to match the new responsive design; card overall height limits unchanged.

To verify on a machine with dependencies: `node --test tests/*.test.mjs`, `npm run lint`, `npm run build`. With dev server running and Playwright installed separately, run `MEMORA_BASE_URL=http://localhost:3000 node --test tests/mobile-layout.browser.mjs`.
