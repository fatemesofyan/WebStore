# Memora 18.2 — Mobile visual fixes

Baseline: Memora-Source-18.1.zip. This revision supersedes the mobile hero and catalog image placement documented in 18 and 18.1.

## Changes

- Hero: below 640px use a 5:4 image frame and left-centered crop, keeping the complete vertical extent of the original photograph. The responsive image source size is 143vw on narrow screens to account for the width of the covered image, not just its visible box. Desktop hero styling and the separate mobile text/actions are retained.
- Catalog: in RTL, the image is physically right and the product details are physically left. The Home carousel, desktop catalog grid, favorite action, prices, and detail links are unchanged.
- Categories: mobile restores the desktop 3:4 image proportions, gradient, description and outlined "مشاهده" action. Two columns, reduced mobile padding and smaller typography are retained. The whole category card remains a single link, and text is visible without hovering.
- Archive repair: restore the three Finder banner filenames containing U+200C that the 18.1 archive represented literally as #U200c. This repairs the existing banner URL in a fresh extraction without changing image bytes. The changes-only package does not overwrite image files.
- Correct the existing carousel test's end-of-scroll assertion for the 4px scroll-snap padding; the carousel implementation is unchanged.

## Verification

- npm ci: succeeded, original package-lock.json and package.json unchanged.
- npm run lint: passed.
- npm run build: passed, Next.js 16.2.9; pre-existing metadataBase warning remains.
- node --test tests/*.test.mjs: 26/26 passed.
- Production server + Playwright/Chromium: 7/7 browser tests passed (mobile-layout, product-card, product-layout). Tests include 320/360/390/430px, category 639/640/1440px, and desktop product grids/links. The existing Node MODULE_TYPELESS_PACKAGE_JSON warning appears during browser tests.
- Final screenshots captured from the actual production build at 390px. Desktop inspection at 1440px confirmed the hero is centered, four category cards remain in a row, and catalog cards are vertical.
- No physical mobile device was tested, no backend changes were made, no remote commits/push.

## Local verification

```sh
npm ci
npm run lint
node --test tests/*.test.mjs
npm run build
npm run dev
# In another terminal, with Playwright separately installed:
# npm install --no-save --package-lock=false playwright
# npx playwright install chromium
MEMORA_BASE_URL=http://localhost:3000 node --test tests/mobile-layout.browser.mjs tests/product-card.browser.mjs tests/product-layout.browser.mjs
```
