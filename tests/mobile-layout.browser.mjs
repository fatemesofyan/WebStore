// Run against Next.js with Playwright available (see product-card.browser.mjs).
import test from 'node:test';
import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const base = process.env.MEMORA_BASE_URL || 'http://localhost:3000';
const viewports = [320, 360, 390, 430];

test('mobile home uses RTL carousel and catalog uses horizontal cards with compact footer', { timeout: 120_000 }, async () => {
  const browser = await chromium.launch();
  try {
    for (const width of viewports) {
      const page = await browser.newPage({ viewport: { width, height: 800 }, reducedMotion: 'reduce' });
      try {
        for (const [path, count] of [['/', 16], ['/products', 16]]) {
          const response = await page.goto(`${base}${path}`);
          assert.ok(response?.ok());
          await page.evaluate(() => document.fonts.ready);
          const scope = path === '/' ? page.locator('[data-product-section="memora"]') : page;
          const cards = scope.locator('[data-product-card]');
          await cards.first().waitFor();
          assert.equal(await cards.count(), count);
          const [a, b, c] = await Promise.all([0, 1, 2].map(i => cards.nth(i).boundingBox()));
          const layout = scope.locator('[data-product-layout]');
          if (path === '/') {
            // The same Swiper row is used at every viewport, with RTL movement.
            const bounds = await layout.boundingBox();
            assert.ok(Math.abs(a.y - b.y) <= 1 && Math.abs(a.y - c.y) <= 1);
            assert.ok(a.x > b.x && a.width < bounds.width);
            await layout.locator('.swiper-button-next').click();
            await page.waitForFunction(() => document.querySelector('[data-product-layout="carousel"]').swiper.activeIndex > 0);
            await layout.evaluate(el => el.swiper.slideTo(15, 0));
            await page.waitForFunction(() => document.querySelector('[data-product-layout="carousel"]').swiper.isEnd);
            const last = await cards.last().boundingBox();
            assert.ok(last.x >= bounds.x - 2 && last.x + last.width <= bounds.x + bounds.width + 2);
            await layout.evaluate(el => el.swiper.slideTo(0, 0));
          } else {
            // Regression: one card per row, with the image physically on the right in RTL.
            assert.ok(b.y >= a.y + a.height - 1 && c.y >= b.y + b.height - 1 && Math.abs(a.x - b.x) <= 1);
            assert.ok(await cards.evaluateAll(items => items.every(card => {
              const media = card.querySelector('[data-product-media]').getBoundingClientRect();
              const heading = card.querySelector('h3');
              return heading.getBoundingClientRect().right <= media.left + 1 && getComputedStyle(heading).textAlign === 'right' && card.getBoundingClientRect().height <= 200;
            })));
          }
          assert.ok(await cards.evaluateAll(items => items.every(card => card.scrollWidth <= card.clientWidth + 1 && parseFloat(getComputedStyle(card.querySelector('h3')).fontSize) >= 13)));
          assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
          const bottom = page.getByRole('navigation', { name: 'ناوبری موبایل و تبلت' });
          const bounds = await bottom.boundingBox();
          assert.ok(Math.abs(bounds.y + bounds.height - 800) <= 1);
          if (path === '/') {
            const heading = scope.locator('[data-products-section-title]');
            assert.ok(await heading.evaluate(el => el.getBoundingClientRect().height <= parseFloat(getComputedStyle(el).lineHeight) + 1));
            const hero = page.locator('[data-hero-carousel]');
            assert.equal(await hero.locator('.swiper-slide').count(), 3);
            const image = hero.locator('img').first();
            await image.evaluate(img => img.decode());
            assert.ok(await image.evaluate(img => {
              return decodeURIComponent(img.currentSrc).includes('signature-mobile.webp') &&
                Math.abs(img.clientWidth / img.clientHeight - 2) < .02;
            }));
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

test('category cards reveal descriptions on hover or keyboard focus, including touch viewports', { timeout: 120_000 }, async () => {
  const browser = await chromium.launch();
  try {
    for (const width of [...viewports, 639, 640, 1440]) {
      const page = await browser.newPage({
        viewport: { width, height: 900 },
        hasTouch: width < 640,
        reducedMotion: 'reduce',
      });
      try {
        await page.goto(base);
        await page.evaluate(() => document.fonts.ready);
        const section = page.getByRole('region', { name: 'دسته‌بندی محصولات' });
        const cards = section.getByRole('link');
        assert.equal(await cards.count(), 4);
        for (const card of await cards.all()) {
          await card.scrollIntoViewIfNeeded();
          if (width < 640) {
            assert.equal(await card.locator('p').evaluate(p => getComputedStyle(p.parentElement.parentElement).opacity), '0');
            // Keyboard focus is also available on touch devices with an external keyboard.
            await page.keyboard.press('Tab');
            await card.focus();
          } else await card.hover();
          const action = card.getByText('مشاهده', { exact: true });
          assert.ok(await action.isVisible());
          const bounds = await card.evaluate(link => {
            const rect = link.getBoundingClientRect();
            const description = link.querySelector('p');
            const descRect = description.getBoundingClientRect();
            const button = link.querySelector('span.rounded-md');
            const buttonRect = button.getBoundingClientRect();
            return {
              width: rect.width,
              height: rect.height,
              descHeight: descRect.height,
              descriptionOpacity: getComputedStyle(description.parentElement.parentElement).opacity,
              descTop: descRect.top - rect.top,
              descBottom: descRect.bottom - rect.top,
              buttonTop: buttonRect.top - rect.top,
              buttonBottom: buttonRect.bottom - rect.top,
              buttonBorder: getComputedStyle(button).borderTopWidth,
              hasOverflow: link.scrollWidth > link.clientWidth + 1,
            };
          });
          assert.equal(bounds.descriptionOpacity, '1');
          assert.ok(bounds.descHeight > 0 && bounds.descTop >= -1);
          assert.ok(bounds.descBottom <= bounds.buttonTop + 1 && bounds.buttonBottom <= bounds.height + 1);
          assert.equal(bounds.buttonBorder, '1px');
          assert.equal(bounds.hasOverflow, false);
          if (width < 640) assert.ok(Math.abs(bounds.width / bounds.height - 0.75) < 0.02);
        }
        const [first, second, third] = await Promise.all([0, 1, 2].map(i => cards.nth(i).boundingBox()));
        assert.ok(Math.abs(first.y - second.y) <= 1);
        assert.ok(width < 768 ? third.y > first.y : Math.abs(first.y - third.y) <= 1);
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
      } finally { await page.close(); }
    }
  } finally { await browser.close(); }
});
