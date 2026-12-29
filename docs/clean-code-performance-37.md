# Step 37 — focused clean code, test code and performance review

Baseline: uploaded archive Memora-Latest-Source-41c1173.zip. No UI, CSS, dependencies, backend contracts or authentication changes.

## Changes
- Shared Persian/Latin search normalization in `src/lib/searchText.js`: normalize once per record rather than once per search term; cap input query (150 characters), not searchable record text. Normalize whitespace including half-space.
- Product and magazine search reuse the helper; magazine no longer imports the product catalog service merely for normalization.
- Catalog filtering uses a single pass, builds brand options from all records, and rejects unrelated brand/type/audience/stock before computing prices. Existing sorting and price semantics remain.
- Five regression tests for normalization, long searchable content, actual catalog and magazine records, deferred price reads and combined filters.

## Verification
- Node.js v22.16.0, `node --test tests/*.test.mjs`: baseline 74/74; final 79/79.
- `git diff --check`: passed.
- `npm ci --include=dev`: did not complete within execution window. `npm run lint` and `npm run build`: blocked, executables absent. Browser tests and Lighthouse not run.
- Optimization is scoped to search/catalog, not a measured improvement to whole-site load time. No production readiness claim or full semantic audit of all files.
