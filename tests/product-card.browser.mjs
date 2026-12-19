// Run against the actual Next.js dev server or production build.
// Install Playwright separately: npm install --no-save --package-lock=false playwright
// npx playwright install chromium
// MEMORA_BASE_URL=http://localhost:3000 node --test tests/product-card.browser.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { mockProducts } from '../src/features/products/mocks/products.js';
import { getProductDetailBySlug } from '../src/features/products/services/productDetailService.js';
import { ROUTES } from '../src/config/routes.js';

const base = process.env.MEMORA_BASE_URL || 'http://localhost:3000';
const viewports = [1311, 1440, 768, 390, 320];

test('catalog cards fit the viewport and all links open the correct product', { timeout: 240_000 }, async () => {
  const browser = await chromium.launch();
  try {
    for (const width of viewports) {
      const page = await browser.newPage({ viewport: { width, height: 900 } });
      try {
        const response = await page.goto(`${base}/products`);
        assert.ok(response?.ok(), `Catalog HTTP ${response?.status()}`);
        await page.locator('[data-product-card]').first().waitFor();
        await page.evaluate(() => document.fonts.ready);
        const cards = page.locator('[data-product-card]');
        assert.equal(await cards.count(), mockProducts.length);
        const sizes = await cards.evaluateAll(elements => elements.map(card => ({
          slug: card.dataset.productCard,
          height: card.getBoundingClientRect().height,
          imageHeight: card.querySelector('[data-product-media]').getBoundingClientRect().height,
          href: card.querySelector('h3 a').getAttribute('href'),
          overflow: card.scrollWidth > card.clientWidth + 1,
        })));
        for (const size of sizes) {
          assert.ok(size.height <= (width >= 768 ? 350 : 325), `${width}px / ${size.slug}: ${size.height}px`);
          assert.ok(size.imageHeight <= (width < 640 ? 160.5 : 150.5), `${width}px / ${size.slug}: media too tall`);
          assert.equal(size.href, ROUTES.PRODUCT_DETAIL(size.slug));
          assert.equal(size.overflow, false, `${width}px / ${size.slug}: horizontal overflow`);
        }
        assert.equal(new Set(sizes.map(({ slug }) => slug)).size, mockProducts.length);
        if (width !== 1311) continue;
        for (const product of mockProducts) {
          const detail = await getProductDetailBySlug(product.slug);
          const card = page.locator(`[data-product-card="${product.slug}"]`);
          if (!product.isPreviewOnly) assert.ok(product.images.length > 0, `${product.slug}: missing image`);
          if (product.images.length) {
            const image = card.locator('[data-product-media] img');
            await image.scrollIntoViewIfNeeded();
            await image.evaluate(img => img.decode());
            assert.ok(await image.evaluate(img => img.naturalWidth > 0));
            if (product.id > 2) assert.equal(await card.getByText('تصویر نمونه', { exact: true }).count(), 1);
          } else {
            assert.equal(await card.locator('[data-product-media] img').count(), 0);
          }
          await card.locator('h3 a').click();
          await page.waitForURL(url => url.pathname === ROUTES.PRODUCT_DETAIL(product.slug));
          assert.equal((await page.locator('#product-title').innerText()).trim(), detail.content.displayName);
          if (product.images.length) {
            const main = page.getByRole('region', { name: 'گالری تصاویر محصول' }).locator('img').first();
            await main.evaluate(img => img.decode());
            assert.equal(await main.getAttribute('alt'), detail.product.images.find(i => i.isPrimary)?.alt ?? detail.product.images[0].alt);
            if (product.images.length > 1) {
              const thumbs = page.getByRole('group', { name: 'انتخاب تصویر محصول' }).getByRole('button');
              await thumbs.nth(1).click();
              assert.equal(await thumbs.nth(1).getAttribute('aria-pressed'), 'true');
              assert.equal(await main.getAttribute('alt'), detail.product.images[1].alt);
            }
          } else {
            assert.equal(await page.getByRole('region', { name: 'گالری تصاویر محصول' }).locator('img').count(), 0);
          }
          await page.goto(`${base}/products`);
          await page.locator('[data-product-card]').first().waitFor();
        }
      } finally { await page.close(); }
    }
  } finally { await browser.close(); }
});
