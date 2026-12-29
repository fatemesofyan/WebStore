// Run separately with Playwright available and a Next.js server running.
import test from 'node:test';
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
const base = process.env.MEMORA_BASE_URL || 'http://localhost:3000';

test('RTL catalog sidebar, functional filters and sort preserve URL state', { timeout: 90000 }, async () => {
  const browser = await chromium.launch();
  try {
    for (const width of [1440, 390, 320]) {
      const page = await browser.newPage({ viewport: { width, height: 900 } });
      try {
        await page.goto(`${base}/products`);
        const filters = page.getByRole('complementary', { name: 'فیلتر محصولات' });
        const cards = page.locator('[data-product-layout="list"] [data-product-card]');
        await cards.first().waitFor();
        assert.equal(await cards.count(), 16);
        if (width >= 1024) {
          const [sidebar, first] = await Promise.all([filters.boundingBox(), cards.first().boundingBox()]);
          assert.ok(sidebar.x >= first.x + first.width - 1);
          assert.equal(await page.getByRole('navigation', { name: 'ناوبری اصلی' }).getByRole('link', {name:'برندها',exact:true}).count(), 0);
        }
        await filters.locator('select[name="brand"]').selectOption('Dior');
        await filters.getByRole('button', { name: 'اعمال فیلترها' }).click();
        await page.waitForURL(url => url.searchParams.get('brand') === 'Dior');
        await page.locator('[data-product-card]').first().waitFor();
        assert.ok(await cards.count() < 16);
        await page.locator('#catalog-sort').selectOption('price-asc');
        await page.waitForURL(url => url.searchParams.get('sort') === 'price-asc' && url.searchParams.get('brand') === 'Dior');
        await page.getByRole('link', { name: 'حذف فیلتر برند' }).click();
        await page.waitForURL(url => !url.searchParams.has('brand') && url.searchParams.get('sort') === 'price-asc');
        await cards.first().waitFor();
        assert.equal(await cards.count(), 16);
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
      } finally { await page.close(); }
    }
  } finally { await browser.close(); }
});
