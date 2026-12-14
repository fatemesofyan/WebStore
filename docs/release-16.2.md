# Memora 16.2 — catalog images and product pages

Baseline: packaged Memora-Source-16.1.zip (not the user's local working tree). This is a complete source ZIP, not a patch. No dependency or lockfile changes. No GitHub writes.

## Changes
- All eight mock catalog entries have their own bundled primary image, shared by card, detail gallery and recommendations. Six new WebP images under public/images/products/preview are AI-generated illustrations, not official product photos; two of these are cropped concept views (gift box/atomizer and sample vial). The card and gallery disclose their preview status. Replace with exact, authorized SKU photography before publishing. Original gallery images for the first two products are unchanged.
- Six remaining details now have dedicated descriptions and model data (four perfume profiles plus four gift/sample pages in total). Gift/sample profiles reference a corresponding fragrance for demonstration only; exact version, volume and packaging remain unconfirmed. Unknown accord strengths are not invented. Notes lacking verified illustrative assets render as text chips, not empty image slots.
- Media heights: 108–150px. Card spacing tightened, related card grid compact, preview assets loaded eagerly in the eight-item mock list and limited related/notes sections. No global styling or component restructuring.
- Existing mock commercial values remain unchanged; no live purchase integration.

## Verification
- Node 22.16.0: `node --test tests/*.test.mjs` — 20/20 passed.
- Chromium: rendered actual component JSX through a local static harness (React/Next and icons stubbed, Tailwind 4.1.10 available globally, not the project's installed version). All 8 catalog images and images on 8 detail pages decoded, catalog widths 1311/1440/768/390/320 passed media and card height limits and no horizontal overflow. Detail pages checked at 1311 and 390. Max catalog heights: 318, 318, 309, 267, 276 px respectively. This is not a full Next.js application or interaction test.
- `npm ci --offline --ignore-scripts --no-audit --no-fund` blocked by ENOTCACHED (zod-validation-error). Real Next.js build, ESLint, and browser E2E suite against a running application not executed here.
- On user's machine: `npm run lint && npm run build`, `node --test tests/*.test.mjs`, then `npm run dev`. Optional E2E instructions in tests/product-card.browser.mjs.
