// Run against Next.js with Playwright available (see product-card.browser.mjs).
import test from 'node:test';
import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const base = process.env.MEMORA_BASE_URL || 'http://localhost:3000';
const viewports = [320, 360, 390, 430];

test('mobile home and catalog keep two columns, legible cards and compact footer', { timeout: 120_000 }, async () => {
  const browser = await chromium.launch();
  try {
    for (const width of viewports) {
      const page = await browser.newPage({ viewport: { width, height: 800 }, reducedMotion: 'reduce' });
      try {
        for (const [path, count] of [['/', 4], ['/products', 8]]) {
          const response = await page.goto(`${base}${path}`);
          assert.ok(response?.ok());
          await page.evaluate(() => document.fonts.ready);
          const cards = page.locator('[data-product-card]');
          await cards.first().waitFor();
          assert.equal(await cards.count(), count);
          const [a, b, c] = await Promise.all([0, 1, 2].map(i => cards.nth(i).boundingBox()));
          assert.ok(Math.abs(a.y - b.y) <= 1 && Math.abs(a.x - b.x) > 50 && c.y > a.y + 1, `${width}: two columns`);
          assert.ok(await cards.evaluateAll(items => items.every(card => card.scrollWidth <= card.clientWidth + 1 && parseFloat(getComputedStyle(card.querySelector('h3')).fontSize) >= 13)));
          assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
          const bottom = page.getByRole('navigation', { name: 'ناوبری موبایل و تبلت' });
          const bounds = await bottom.boundingBox();
          assert.ok(Math.abs(bounds.y + bounds.height - 800) <= 1);
          if (path === '/') {
            const heading = page.locator('#products-section-title');
            assert.ok(await heading.evaluate(el => el.getBoundingClientRect().height <= parseFloat(getComputedStyle(el).lineHeight) + 1));
            const hero = page.locator('section[aria-labelledby="hero-title"]');
            const [image, title] = await Promise.all([hero.locator('img').boundingBox(), hero.locator('h1').boundingBox()]);
            assert.ok(image.y + image.height <= title.y + 1, 'Hero image and text must not overlap');
          }
          const groups = page.locator('footer details');
          assert.equal(await groups.count(), 3);
          for (const group of await groups.all()) {
            assert.equal(await group.locator('nav').isVisible(), false);
            await group.locator('summary').click();
            assert.equal(await group.locator('nav').isVisible(), true);
            await group.locator('summary').click();
            assert.equal(await group.locator('nav').isVisible(), false);
          }
        }
      } finally { await page.close(); }
    }
  } finally { await browser.close(); }
});

test('all four mobile detail tabs are visible and anchor content is not obscured', { timeout: 120_000 }, async () => {
  const browser = await chromium.launch();
  try {
    for (const width of viewports) {
      const page = await browser.newPage({ viewport: { width, height: 800 }, reducedMotion: 'reduce' });
      try {
        await page.goto(`${base}/products/coco-mademoiselle`);
        const nav = page.getByRole('navigation', { name: 'بخش‌های اطلاعات محصول' });
        await nav.waitFor();
        assert.equal(await nav.getByRole('link').count(), 4);
        const links = await nav.getByRole('link').evaluateAll(items => items.map(el => {
          const { left, right, height } = el.getBoundingClientRect();
          return { left, right, height };
        }));
        assert.ok(links.every(link => link.left >= -1 && link.right <= width + 1 && link.height >= 44));
        for (const [label, target] of [['شخصیت رایحه', 'fragrance-notes'], ['مشخصات عطر', 'specifications'], ['نظرات مشتریان', 'reviews'], ['توضیحات محصول', 'description']]) {
          await nav.getByRole('link', { name: label }).click();
          await page.waitForURL(url => url.hash === `#${target}`);
          await page.waitForFunction(id => {
            const nav = document.querySelector('nav[aria-label="بخش‌های اطلاعات محصول"]').getBoundingClientRect();
            const header = document.querySelector('[data-site-header]').getBoundingClientRect();
            const section = document.getElementById(id).getBoundingClientRect();
            return Math.abs(nav.top - header.bottom) <= 1 && section.top >= nav.bottom - 1;
          }, target);
        }
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
      } finally { await page.close(); }
    }
  } finally { await browser.close(); }
});
