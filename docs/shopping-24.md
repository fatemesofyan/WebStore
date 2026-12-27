# Step 24 — Favorites and shopping cart

Historical delivery notes; see `review-25.md` for current behavior changes.

## Behavior and boundaries

- Guest shopping is available without login. Hearts are shared across home, catalog, related products, detail and favorites. Preview-only products can be saved but cannot be purchased. Mobile favorites link is beside the logo; cart count remains in bottom navigation.
- Cart lines are identified by `(productId, variantId)`; adding an existing line increases its quantity, not the number of lines. Stock, valid offer ID and positive integer quantity are checked against the mock catalog. Unknown or unavailable offers cannot be added. Prices/discounts are derived from the current mock catalog, never from browser storage. Stored stale or invalid items are removed and quantities capped to mock stock. No stock reservation occurs.
- Guest IDs and quantities persist in localStorage (same browser/origin). Storage events refresh guest views in other tabs; concurrent writes are last-write-wins, not transactional. Account shopping is isolated by session identity in sessionStorage; guest items merge on login (union favorites, sum quantities capped by stock), guest copy is cleared after successful save. Account data survives refresh in the same tab/session and is cleared on confirmed logout/expiry; it is not a permanent account wishlist. If storage is blocked, memory-only changes may be lost on refresh; transfer across storage areas is best-effort, not a distributed transaction. No personal details, credentials or prices are persisted by this feature.
- No real checkout, shipping calculation, inventory reservation, payment, backend account sync or order creation. Checkout button is intentionally disabled. Replace the shopping service/catalog boundary with authenticated server APIs and server-authoritative totals, stock, merge/idempotency and authorization before launch. Browser storage is untrusted.
- `/cart` and `/favorites` are noindex. No new packages, no changes to hero, global design tokens or auth implementation. Product cards retain their existing click-to-detail behavior; volume selection and adding to cart happen on the product detail page.

## Verification

```sh
npm ci
npm run lint
node --test tests/*.test.mjs
npm run build
NEXT_PUBLIC_MEMORA_AUTH_MODE=demo npm run dev -- --port 3024
# separate terminal; optional browser test dependency (not committed)
npm install --no-save --package-lock=false playwright
npx playwright install chromium
MEMORA_BASE_URL=http://localhost:3024 node --test tests/shopping.browser.mjs
```

Demo credentials: `demo@example.com` / `MemoraDemo123` (development only). Browser test covers guest and login transfer, reload, empty states and stock rejection at 1440, 390 and 320 px. Run all existing browser tests as well before release.
