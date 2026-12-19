# Step 21 — Sticky header and carousel controls

Baseline: Memora-Source-20.zip. No changes to routes, design tokens, product data, banner images, or the shared Carousel API.

- `HeaderPublic/components/AnnouncementBar/AnnouncementBar.jsx`: server-rendered, full-width link to the existing catalog. Editable sample copy (no unverified discount or shipping claims). Uses `brand-primary-hover` and `text-inverse` from globals.css. The bar is present on all public-layout pages, including mobile. No third-party advertisement or external tracking.
- `HeaderPublic`: owns the single sticky header. Desktop navbar no longer has its own fixed/sticky positioning, transparency, scroll listener, or backdrop blur. White `surface-elevated` background, as on mobile. Header height participates in normal flow; existing product information navigation measures actual header height via ResizeObserver.
- `HeroSection`: 5-second Swiper Autoplay, rewind, clickable pagination, drag/swipe, no arrows. Autoplay continues after manual interaction, pauses on mouse hover, supports a pause/play button, and stops when reduced motion is requested. User can explicitly resume. Pagination and pause/play are over the image, with scoped styles and existing global color tokens. Responsive art direction and image priorities unchanged.
- `ProductSection`: removes the Scrollbar module and configuration; keeps arrows centered vertically at the edges, keyboard, touch and mouse drag, 16 home items, existing slide widths and catalog layout. No product autoplay.

## Verification

Run `npm install` (the inherited lockfile lacks Swiper), `npm run lint`, `npm run build`, `node --test tests/*.test.mjs`. With Playwright installed and Next running, run `node --test tests/carousel.browser.mjs tests/mobile-layout.browser.mjs tests/product-layout.browser.mjs`. Browser tests now cover the new controls, sticky header, and autoplay. The npm registry was unreachable in the editing environment, so full build/lint and real Swiper browser tests remain unverified.
