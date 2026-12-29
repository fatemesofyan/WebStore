# Step 32 — Clean code and performance

Baseline: supplied `Memora-Latest-Source-a2b55bf.zip` (develop snapshot).
Scope: internal refactoring only; the UI, CSS, route names, authentication contract,
cart rules, storage keys, product content and dependency versions were preserved.

## Changes
- Auth: initialize a per-provider auth runtime lazily and purely with `useState`;
  defer browser storage and service construction until a request. Preserve the
  session refresh coordinator and mutation lock. Fix the React refs-in-render lint error.
- Shopping: retain a stable store context, use primitive count snapshots for
  navbar badges, and subscribe to the full cart only in consumers that use the
  full shopping hook. Product favorite and purchase controls retain scoped
  snapshots. All snapshots reject stale account scopes.
- Cart: index normalized offers by static mock product object in a WeakMap;
  copy returned variant values, normalize each line once per summary, and
  preserve references for no-op quantity and removal operations (no publish/write).
- Product card: resolve primary media in ProductCard; give ProductImage explicit
  media props instead of the entire product. Preserve empty-gallery behavior.
- Hero: make alt text explicit and remove the obsolete lint suppression.

## Measurements (local, Node 24.24.0, Next 16.2.9)
Cart microbenchmark: 4 valid cart lines (1/101 ×2, 2/102 ×1, 5/105 ×1,
7/107 ×2), assert identical summary output, warm both implementations 2,000
times, 7 alternating rounds of 10,000 calls each in the same process.

| Metric | Baseline | Updated |
|---|---:|---:|
| Median getCartSummary time, 10,000 calls | 61.94 ms | 15.61 ms |
| Home referenced JS, gzip, bytes | 250,519 | 250,637 |
| Home HTML, gzip, bytes | 31,386 | 31,386 |
| Product detail HTML, gzip, bytes | 23,982 | 23,891 |
| About referenced JS, gzip, bytes | 210,872 | 210,969 |

JS measurement sums gzip sizes of distinct JS files referenced directly in the
static page's script tags. HTML measurement gzips the prerendered HTML file.
Neither measures network transfer in a real browser, Core Web Vitals, or
end-to-end production latency. Cart microbenchmark is local and indicative only.

An experimental server ProductSection reduced compressed JS but increased
home HTML from 324,117 to 430,752 raw bytes; it was reverted rather than
introduce a larger initial HTML payload. The current carousel architecture
and its client boundary remain intact.

## Verification and limitations
- All 64 Node unit tests passed (61 baseline plus 3 regression tests).
- ESLint passed with no code diagnostics, production build passed.
- New regression tests cover count scoping, no-op update notifications/persistence,
  and mutation isolation of cached variant values.
- The WeakMap index assumes the bundled immutable demo catalog. When replacing
  mock data with a live catalog, use freshness-aware data access/invalidation;
  server-side cart prices and stock must remain authoritative.
- Browser demo authentication is not live backend integration. Missing existing
  routes (e.g. /search, /brands and /checkout) are outside this refactor.
- No dependency upgrades, redesign, real production load testing, or claimed
  security certification.
- Chromium production regression: 5 tests passed (home collections, catalog cards,
  article carousel including touch, and footer navigation). Demo development:
  account flow, shopping flow at 1440/390/320 px, and favorite hydration passed.
  The account and shopping retry used an isolated copy with the Next.js development
  indicator disabled to avoid it intercepting mobile navigation clicks; no config
  change is shipped. The shopping test now targets the existing gallery favorite
  control, not the previously removed purchase-panel heart.
- Development console still reports existing logo aspect-ratio, catalog image
  LCP and metadataBase warnings. These are separate follow-ups, not covered by
  the clean ESLint result.
