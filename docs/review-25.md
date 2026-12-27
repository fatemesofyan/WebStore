# Step 25 — Storefront review

Baseline: user-provided Memora-Latest-Source.zip. No package or lockfile change.

- Product media height and carousel card widths increased by approximately 5 CSS pixels. Mobile horizontal catalog layout retained.
- Removed the mobile header favorite shortcut; desktop shortcut and account/category access retained.
- Category descriptions reveal on desktop hover, keyboard focus and touch press; touch tap still navigates. Reduced motion respected.
- Shared favorite control for catalog and detail gallery; primitive external-store subscriptions limit updates to affected controls. Initial server snapshot and readiness handling avoid the previously reported native disabled-attribute mismatch pattern. Browser reproduction is still required.
- Shared storefront layout, consolidated duplicate CSS, pricing computations and account/cart/favorites utilities; lazy-load below-fold imagery.
- Coalesced session reads, invalidated stale responses across auth transitions, stable auth actions, loading guard and logout handling; demo profile edits preserved. Real session and account API contracts remain unverified.
- Demo mode is not production authentication. Account addresses and favorites/cart are demo/local; orders and payment require backend integration. Password recovery, real registration, dashboard authorization and other placeholder flows require separate implementation/verification.

## Verification
Baseline 48 unit tests passed. Updated unit suite and syntax/import scan executed. Browser regression tests prepared but not executed: npm registry resolution/cache unavailable, next/eslint/playwright not installed. No Lighthouse, runtime rendering or actual backend integration measurements. Static scan and manual review of key flows are not a complete semantic audit of every line.

Run from project root:

```sh
npm ci
node --test tests/*.test.mjs
npm run lint
npm run build
NEXT_PUBLIC_MEMORA_AUTH_MODE=demo npm run dev -- --port 3025
```
