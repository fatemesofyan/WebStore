import test from 'node:test';
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
const base = process.env.MEMORA_BASE_URL || 'http://localhost:3025';
const executablePath = process.env.MEMORA_CHROMIUM_PATH || undefined;

test('home sections, filtered catalog, article links and single gallery favorite', { timeout: 120_000 }, async () => {
  const browser = await chromium.launch({ executablePath });
  try {
    for (const width of [390, 1440]) {
      const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      page.on('console', message => { if (message.type() === 'error' && /hydrat|server rendered HTML/i.test(message.text())) errors.push(message.text()); });
      try {
        await page.goto(base);
        assert.equal(await page.locator('h1').count(), 1);
        assert.equal(await page.locator('[data-product-layout="carousel"]').count(), 4);
        for (const [key, count] of [['memora', 16], ['best-sellers', 4], ['recommended', 4], ['gift-sets', 2]]) {
          const section = page.locator(`[data-product-section="${key}"]`);
          assert.equal(await section.locator('[data-product-card]').count(), count);
          await page.waitForFunction(key => document.querySelector(`[data-product-section="${key}"] .swiper`)?.swiper?.initialized, key);
          assert.equal(await section.locator('.swiper-pagination').count(), 0);
        }
        const category = page.getByRole('region', { name: 'دسته‌بندی محصولات' }).getByRole('link').first();
        const opacity = () => category.locator('p').evaluate(p => getComputedStyle(p.parentElement.parentElement).opacity);
        await category.scrollIntoViewIfNeeded();
        await page.mouse.move(0, 0);
        assert.equal(await opacity(), '0');
        await category.hover();
        assert.equal(await opacity(), '1');
        assert.equal(await page.locator('[data-article-card]').count(), 6);
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
        for (const [key, count] of [['best-sellers', 4], ['recommended', 4], ['gift-sets', 2]]) {
          await page.locator(`[data-product-section="${key}"]`).getByRole('link', { name: 'مشاهده همه محصولات' }).click();
          await page.waitForURL(url => url.searchParams.get('collection') === key);
          assert.equal(await page.locator('[data-product-layout="list"] [data-product-card]').count(), count);
          await page.goto(base);
        }
        await page.getByRole('link', { name: 'مشاهده همه مقالات' }).click();
        await page.waitForURL('**/blog');
        assert.equal(await page.locator('[data-article-layout="grid"] [data-article-card]').count(), 6);
        await page.locator('[data-article-card] a').first().click();
        await page.waitForURL('**/blog/choose-your-perfume');
        assert.equal(await page.locator('article h1').count(), 1);
        assert.equal(await page.locator('article section').count(), 3);
        await page.goto(base + '/products/dior-sauvage');
        const gallery = page.getByRole('region', { name: 'گالری تصاویر محصول' });
        const panel = page.getByRole('region', { name: 'ساواج ادو پرفیوم' });
        assert.equal(await gallery.getByRole('button', { name: /علاقه‌مندی‌ها/ }).count(), 1);
        assert.equal(await panel.getByRole('button', { name: /علاقه‌مندی‌ها/ }).count(), 0);
        assert.deepEqual(errors, []);
      } finally { await page.close(); }
    }
  } finally { await browser.close(); }
});
