# Memora 16.1 — Compact cards and catalog regression

- Desktop media: 160 CSS px; tablet: 156; phones: clamp(112px, 32vw, 164px).
- The card grows with content and uses an aligned bottom price; no fixed total height or clipping.
- Product details are driven by the existing slug/service/adapter. The two additional perfume profiles are based on the manufacturer's descriptions. No accord intensities were invented.
- Missing product photography is intentional: six catalog SKUs still have no verified product-specific images. Keep `image: null, images: []` until a matching, authorized photograph is supplied. Then set both the legacy primary URL and the gallery entry in `src/features/products/mocks/products.js`. The card and detail will both display that image. Do not copy an image from a different fragrance or variant.

## Reference profiles and photo references

- Miss Dior Blooming Bouquet: https://www.dior.com/en_us/beauty/products/miss-dior-blooming-bouquet-C099700103.html
- Coco Mademoiselle Intense: https://www.chanel.com/us/fragrance/p/116650/coco-mademoiselle-eau-de-parfum-intense-spray/
- Photo reference for Miss Dior: https://tr.dior.com/en/products/miss-dior-blooming-bouquet
- Photo reference for Coco Intense: https://www.sephora.fr/p/coco-mademoiselle---eau-de-parfum-intense-P3283049.html
- Photo download was unavailable; reference photos are not bundled. Confirm usage rights and exact SKU for any commercial use.

## Verification

`node --test tests/*.test.mjs` — 19 tests passed on Node 22.16.0, including all eight slug models and four separate perfume profiles.

Actual Chromium layout measurement on a static rendering of the project ProductSection and ProductCard JSX, using Tailwind 4.1.10 (available offline), with Next Image/Link and React state/icon substitutes. This is **not** a running Next.js application. All eight card links were distinct; no horizontal card overflow; both actual local product photos decoded. Maximum card heights (CSS px):

| Viewport | v16 | v16.1 |
| --- | ---: | ---: |
| 1311 | 417 | 336 |
| 1440 | 417 | 336 |
| 768 | 466 | 328 |
| 390 | 302 | 283 |
| 320 | 311 | 288 |

A first attempted correction measured 352px at 1311px and failed the 350px threshold; the subsequent change passed all five viewport checks.

`npm ci --offline --ignore-scripts --no-audit --no-fund` failed (ENOTCACHED); DNS for npm registry was also unavailable. Actual Next build/lint and browser route interaction have not been executed. The separate `tests/product-card.browser.mjs` is written for the running Next application and is not included in the unit-test wildcard. Run it after starting Next and installing Playwright separately, as documented at the top of the test file.
