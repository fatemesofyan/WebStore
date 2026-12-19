# MEMORA — Step 20 / Scoped carousel architecture

Baseline: `Memora-Source-19.zip`. No new dependencies, backend, Redux, image or design-token changes. The 3 hero banners, 16 home products (8 preview-only), catalog grid/list, art direction, image priority, RTL, navigation, horizontal wheel, drag and swipe remain as in Step 19.

## Ownership

- `src/components/ui/Carousel/Carousel.jsx`: thin Swiper React wrapper. Shared A11y, Mousewheel, Navigation, RTL, grab cursor, watch overflow and common CSS. Additional Swiper modules and props remain configurable. Consumers must pass direct `SwiperSlide` children, not wrappers around slides.
- `Carousel.module.css`: only shared controls, brand defaults, focus, reduced motion. All vendor selectors are scoped under the local `.carousel` class. No hero/product rules.
- `HeroSection/HeroSection.jsx` and `HeroSection.module.css`: hero pagination, rewind, image selection and priority, banner aspect ratios, hero-only control positioning and mobile arrow visibility. The private `HeroBanner` renders the image link. No product dependency.
- `ProductSection/ProductSection.jsx` and `ProductSection.module.css`: product-specific scrollbar, keyboard, breakpoints, card sizing, product selection and rendering. `layout`, `headingAs`, `showCatalogLink`, `products`, `title`, `description`, `limit` and `carouselClassName` can be set independently. `useId` avoids duplicate heading IDs when reused. Home explicitly selects carousel + H1; catalog defaults to list + H2, as before.
- `src/app/globals.css`: existing brand tokens remain the source of truth.

## Customization

Use local CSS Modules, not unscoped global Swiper selectors. Common CSS consumes optional custom properties with token-based fallbacks. For example, inside a section's own CSS Module:

```css
.specialCarousel {
  --carousel-navigation-color: var(--text-inverse);
  --carousel-control-bg: var(--brand-primary);
  --carousel-control-border: var(--brand-primary);
  --carousel-control-size: 48px;
  --carousel-scrollbar-drag-bg: var(--accent-gold);
  --product-scrollbar-height: 6px;
}
```

```jsx
<ProductSection
  layout="carousel"
  title="پرفروش‌ترین‌ها"
  products={bestSellers}
  limit={16}
  carouselClassName={styles.specialCarousel}
/>
```

`bestSellers` is the caller's product array, not a new data source. This example does not add a section to Home. Hero-specific overrides belong in `HeroSection.module.css` (`--hero-bullet-size`, `--hero-pagination-space` or the common control variables). Product-specific sizing and scrollbar position belong in `ProductSection.module.css`. Keep the hero picture/CSS breakpoint and product spacing/CSS widths aligned. No autoplay was introduced. The existing Keyboard module is viewport-scoped; if multiple product carousels are added to the same viewport, consider focus-scoping keyboard navigation before shipping them.

## Install and verify

```sh
npm install
node --test tests/*.test.mjs
npm run lint
npm run build
npm run dev
```

Step 19's lockfile lacks Swiper. The registry remains unreachable here, so `npm install` must update it before `npm ci` can be used. Do not treat this as a verified production build. With the server running, install Playwright separately if needed and run `node --test tests/carousel.browser.mjs tests/mobile-layout.browser.mjs tests/product-layout.browser.mjs` (see Step 19 instructions for the port and browser install). A new browser test checks CSS variable isolation between hero and product controls.

## Verification in preparation environment

- Node 22.16.0: 27 existing unit tests passed, zero failed.
- Static syntax and local-import resolution: 114 JS/JSX/MJS files, 152 local references; all 4 CSS Modules parsed. All custom Swiper selectors in the three carousel CSS Modules are locally scoped.
- CSS-only Chromium fixture (simulated CSS Module class names and representative vendor selectors, not a running Swiper/Next app): 7 viewport scenarios (320, 390, 640, 768, 1024, 1280, 1440) passed for banner aspect ratio, mobile arrow visibility, local control color/size, scrollbar height and no style leak to other fixture sliders.
- npm install attempted: EAI_AGAIN for registry.npmjs.org. ESLint and Next build attempted: executables not installed. Actual browser tests blocked: Node Playwright dependency not installed. No claim of successful Next.js build, runtime integration or performance measurement.
