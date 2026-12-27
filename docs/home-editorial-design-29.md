# Step 29 — Compact editorial cards and home about panel

- Reuse existing ArticleCard and ShelfCarousel; no extra carousel package or client state.
- Article slides: 68% width (maximum 256px) on mobile, three on tablets, four on desktop. Article listing shares compact card styles; the archive remains a grid. Existing content and routes are preserved.
- Shorter 2:1 image area (160px cap), tighter padding, two-line excerpt preview, full heading and visible reading link; full copy remains in article detail.
- Home AboutPreview is a separate server component and CSS module. It uses existing brand tokens and existing Memora photography with Next.js responsive lazy image loading. The full about page retains its previous layout.
- No dependencies or lockfile changes.
- Validation: unit tests, production build, changed-file lint, editorial-design browser tests, article carousel regression, editorial routes and home collections.
