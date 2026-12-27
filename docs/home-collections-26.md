# Memora step 26 — Home collections and articles

## Scope
- The product gallery is the only favorite button in the main detail area. Product cards and navigation favorites are unchanged.
- Category hover is selected by any available hover-capable pointer (including hybrid devices). Touch-only devices use press feedback, keyboard focus stays supported, and tapping still navigates. A touchscreen does not have persistent mouse hover.
- All four product shelves reuse ProductSection / ProductCard / Carousel; only data, headings and destinations differ. Keyboard navigation is enabled for the focused shelf so a keypress cannot move several visible shelves at once.
- Home order: hero, categories, Memora products, best sellers, finder, recommendations, gift banner, gift sets, benefits, magazine.
- The main catalog remains 16 products; the two editorial mock lists contain four each and gift sets contain two. Some products appear in multiple shelves intentionally. Gift sets are filtered by catalog category; preview-only entries are excluded from new shelves.
- A short collection does not show navigation arrows when all its cards fit. More backend records will automatically make it scrollable.
- The collection service is currently a mock boundary. Best sellers are a **demo ordering, not real sales statistics**; recommendations are editorial and not personalized. Replace the service with backend lists when available. Do not publish these as actual rankings before integration.
- Collection links use /products?collection=best-sellers|recommended|gift-sets. The existing homepage gift category query also resolves to the gift collection. The catalog route now reads searchParams and is dynamically rendered; homepage and blog remain pre-rendered.
- Articles: three original editorial drafts, existing local illustrations with lazy loading, mobile native horizontal snap-scrolling, desktop three-column grid, complete blog index and detail pages with metadata. No CMS or backend integration yet.
- No changes to package.json or package-lock.json. No new runtime dependency.

## Verify locally
```bash
npm ci --include=dev
node --test tests/*.test.mjs
npm run build
NEXT_PUBLIC_MEMORA_AUTH_MODE=demo npm run dev -- --port 3025
```

With Playwright installed separately:
```bash
npm install --no-save --package-lock=false playwright
npx playwright install chromium
MEMORA_BASE_URL=http://localhost:3025 node --test tests/home-collections.browser.mjs tests/review-25.browser.mjs
```
For a system Chromium binary, set MEMORA_CHROMIUM_PATH for home-collections.browser.mjs.

Global lint baseline is not fully clean: AuthContext.jsx has an existing react-hooks/refs error and HeroSection.jsx has existing warnings. They are outside this UI change and have been preserved. Changed JS/JSX/test files pass ESLint.
