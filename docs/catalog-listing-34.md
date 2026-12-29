# Step 34 — Catalog listing and navigation

- The brand link is removed from desktop and mobile navigation; the existing brand page and brand search are retained.
- Product, category, collection and search pages share a server-rendered catalog listing. The existing ProductCard and the homepage carousel remain unchanged.
- URL query parameters represent applied filters and sorting. Native GET forms and links preserve collection/category/search scope, support reload and avoid storing duplicate catalog state on the client.
- Desktop: right filter column, three product cards per row, sort selector at the right of the result toolbar. Mobile: filter disclosure above the existing horizontal cards.
- Price filters use the mock catalog's displayed unit (toman). Before live integration use the backend IRR contract and explicit conversion at the boundary.
- Best sellers and recommendations are mock curated collections, newest prioritizes existing NEW badges, not verified dates. Special offers use validated discounts; unknown prices sort last.
- No change to the finder, cart, authentication, product card visuals, homepage carousel or dependencies.
- Checks: run `node --test tests/*.test.mjs`, `npm run lint`, `npm run build`. Browser scenario: `MEMORA_BASE_URL=http://localhost:3000 node --test tests/catalog-listing.browser.mjs` with Playwright installed separately. Local dependency cache is incomplete, so real browser/Next build checks remain unverified in this environment.
