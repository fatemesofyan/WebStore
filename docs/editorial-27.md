# Memora step 27 — Editorial and About

- Nine original editorial draft articles, six displayed on the homepage and all nine available in /blog. Existing three slugs remain unchanged.
- Detail pages remain statically generated. Responsive text/image hero, breadcrumbs, reading time, categories, anchor-linked contents, reading column, takeaway, product link and three related articles. Related articles prefer matching category, exclude the current article and do not duplicate records.
- Article cards use the existing component and existing local imagery; no external image sources or new library.
- /about now renders a brand introduction, story, values and links to the product collection and magazine. A short homepage introduction links to it; footer About, Story and Magazine links are functional. The previous nonfunctional contact placeholder was replaced by the magazine link; no unverified address, telephone, founding date, certifications or operational promises were added. Article text and brand narrative are draft editorial content to review before public launch.
- No changes to dependencies or product/auth/cart business logic. Full project lint retains the baseline AuthContext error and Hero warnings, outside this scope.

## Verification
```bash
node --test tests/*.test.mjs
npm run build
NEXT_PUBLIC_MEMORA_AUTH_MODE=demo npm run dev -- --port 3025
```

With Playwright installed separately:
```bash
MEMORA_BASE_URL=http://localhost:3025 node --test tests/editorial-27.browser.mjs tests/home-collections.browser.mjs
```
Optional MEMORA_CHROMIUM_PATH points to an installed Chromium binary.
