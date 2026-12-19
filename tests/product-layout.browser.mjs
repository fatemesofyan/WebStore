// Run against the actual Next.js dev server with Playwright installed separately.
// MEMORA_BASE_URL=http://localhost:3000 node --test tests/product-layout.browser.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const base = process.env.MEMORA_BASE_URL || 'http://localhost:3000';
const widths = [1440, 1311, 1024, 768, 390, 320];

test('home has sixteen cards, a right-aligned title and a catalog link on the left', { timeout: 120_000 }, async () => {
  const browser = await chromium.launch();
  try {
    for (const width of widths) {
      const page = await browser.newPage({ viewport: { width, height: 900 } });
      try {
        await page.goto(base);
        const section = page.getByRole('region', { name: 'محصولات ممورا' });
        const cards = section.locator('[data-product-card]');
        const heading = section.getByRole('heading', { name: 'محصولات ممورا' });
        const catalog = section.getByRole('link', { name: 'مشاهده همه محصولات' });
        await cards.first().waitFor();
        assert.equal(await cards.count(), 16);
        assert.equal(await catalog.count(), 1);
        assert.equal(await catalog.locator('svg[aria-hidden="true"]').count(), 1);
        const [h, b, first] = await Promise.all([heading.boundingBox(), catalog.boundingBox(), cards.first().boundingBox()]);
        assert.ok(h.x >= b.x + b.width - 1, `${width}: title must be right of catalog link`);
        assert.ok(b.y + b.height <= first.y + 1, `${width}: catalog link must be above cards`);
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
        await catalog.click();
        await page.waitForURL(url => url.pathname === '/products');
        await page.locator('[data-product-card]').first().waitFor();
        assert.equal(await page.locator('[data-product-card]').count(), 16);
      } finally { await page.close(); }
    }
  } finally { await browser.close(); }
});

test('product navigation spans the viewport and stays flush below the actual header', { timeout: 120_000 }, async () => {
  const browser = await chromium.launch();
  try {
    for (const width of widths) {
      const page = await browser.newPage({ viewport: { width, height: 900 } });
      try {
        await page.goto(`${base}/products/coco-mademoiselle`);
        const nav = page.getByRole('navigation', { name: 'بخش‌های اطلاعات محصول' });
        await nav.waitFor();
        await page.evaluate(() => document.fonts.ready);
        await nav.getByRole('link', { name: 'شخصیت رایحه' }).click();
        await page.waitForURL(url => url.hash === '#fragrance-notes');
        await page.waitForFunction(() => {
          const bar = document.querySelector('nav[aria-label="بخش‌های اطلاعات محصول"]');
          const header = document.querySelector('[data-site-header]');
          return Math.abs(bar.getBoundingClientRect().top - header.getBoundingClientRect().bottom) <= 1;
        });
        const dimensions = await nav.evaluate(bar => {
          const bounds = bar.getBoundingClientRect();
          const target = document.querySelector('#fragrance-notes').getBoundingClientRect();
          return { height: bounds.height, left: bounds.left, right: bounds.right, bottom: bounds.bottom, targetTop: target.top, viewport: document.documentElement.clientWidth, overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1, background: getComputedStyle(bar).backgroundColor };
        });
        assert.ok(Math.abs(dimensions.left) <= 1 && Math.abs(dimensions.right - dimensions.viewport) <= 1, `${width}: full width`);
        assert.ok(dimensions.targetTop >= dimensions.bottom - 1, `${width}: anchor is covered`);
        assert.ok(dimensions.height >= (width >= 640 ? 73 : 65), `${width}: navigation height`);
        assert.equal(dimensions.background, 'rgb(255, 255, 255)');
        assert.equal(dimensions.overflow, false);
        assert.equal(await nav.getByRole('link', { name: 'شخصیت رایحه' }).getAttribute('aria-current'), 'location');
      } finally { await page.close(); }
    }
  } finally { await browser.close(); }
});

test('selected volume and thumbnail use a subtle accent without changing their size', { timeout: 60_000 }, async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 1311, height: 900 } });
    try {
      await page.goto(`${base}/products/coco-mademoiselle`);
      const volumes = page.locator('fieldset button[aria-pressed]');
      const thumbnails = page.getByRole('group', { name: 'انتخاب تصویر محصول' }).getByRole('button');
      for (const options of [volumes, thumbnails]) {
        await options.first().waitFor();
        assert.ok(await options.count() > 1);
        let next;
        for (let i = 0; i < await options.count(); i++) {
          if (await options.nth(i).getAttribute('aria-pressed') === 'false') { next = options.nth(i); break; }
        }
        assert.ok(next);
        const before = await next.boundingBox();
        await next.click();
        assert.equal(await next.getAttribute('aria-pressed'), 'true');
        const after = await next.boundingBox();
        assert.ok(Math.abs(before.width - after.width) <= 1 && Math.abs(before.height - after.height) <= 1);
        const style = await next.evaluate(button => {
          const css = getComputedStyle(button);
          const overlay = getComputedStyle(button, '::after');
          return { borders: [css.borderTopWidth, css.borderRightWidth, css.borderBottomWidth, css.borderLeftWidth], shadow: css.boxShadow, overlay: [overlay.borderTopWidth, overlay.borderRightWidth, overlay.borderBottomWidth, overlay.borderLeftWidth] };
        });
        assert.deepEqual(style.borders, ['1px', '1px', '1px', '1px']);
        if (options === volumes) assert.match(style.shadow, /inset.*1px|1px.*inset/);
        else assert.deepEqual(style.overlay, ['1px', '1px', '1px', '1px']);
      }
    } finally { await page.close(); }
  } finally { await browser.close(); }
});
