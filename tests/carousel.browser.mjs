// Run against Next.js with Playwright installed. See docs/carousels-19.md.
import test from 'node:test';
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
const base = process.env.MEMORA_BASE_URL || 'http://localhost:3000';

test('hero art direction, navigation and product drag/last item work in RTL', { timeout: 120_000 }, async () => {
  const browser = await chromium.launch();
  try {
    for (const width of [320, 390, 768, 1024, 1440]) {
      const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
      try {
        await page.goto(base);
        const hero = page.locator('[data-hero-carousel]');
        const products = page.locator('[data-product-section="memora"] [data-product-layout="carousel"]');
        await page.waitForFunction(() => [...document.querySelectorAll('[data-hero-carousel], [data-product-layout="carousel"]')].every(el => el.swiper?.initialized));
        assert.equal(await hero.locator('.swiper-slide').count(), 3);
        assert.equal(await products.locator('[data-product-card]').count(), 16);
        assert.equal(await page.locator('h1').count(), 1);
        const first = hero.locator('img').first();
        await first.evaluate(img => img.decode());
        const expected = width < 768 ? 'mobile' : 'desktop';
        assert.ok(decodeURIComponent(await first.evaluate(img => img.currentSrc)).includes(`signature-${expected}.webp`));
        assert.equal(await first.getAttribute('fetchpriority'), 'high');
        assert.equal(await hero.locator('img').nth(1).getAttribute('loading'), 'lazy');
        await hero.locator('.swiper-pagination-bullet').nth(2).click();
        await page.waitForFunction(() => document.querySelector('[data-hero-carousel]').swiper.activeIndex === 2);
        await products.scrollIntoViewIfNeeded();
        const prev = products.locator('.swiper-button-prev');
        const next = products.locator('.swiper-button-next');
        assert.equal(await prev.isVisible(), false, `${width}: no previous arrow at start`);
        assert.equal(await next.isVisible(), true);
        const box = await products.boundingBox();
        await page.mouse.move(box.x + box.width * .25, box.y + 70);
        await page.mouse.down();
        await page.mouse.move(box.x + box.width * .8, box.y + 70, { steps: 12 });
        await page.mouse.up();
        await page.waitForFunction(() => document.querySelector('[data-product-layout="carousel"]').swiper.activeIndex > 0);
        assert.equal(await prev.isVisible(), true, `${width}: previous arrow after drag`);
        assert.equal(await next.isVisible(), true);
        await products.evaluate(el => el.swiper.slideTo(15, 0));
        await page.waitForFunction(() => document.querySelector('[data-product-layout="carousel"]').swiper.isEnd);
        assert.ok(await products.locator('[data-product-card]').last().isVisible());
        assert.equal(await next.isVisible(), false, `${width}: no next arrow at end`);
        assert.equal(await prev.isVisible(), true);
        await prev.click();
        await page.waitForFunction(() => !document.querySelector('[data-product-layout="carousel"]').swiper.isEnd);
        assert.equal(await next.isVisible(), true);
        await products.evaluate(el => el.swiper.slideTo(0, 0));
        await page.waitForFunction(() => document.querySelector('[data-product-layout="carousel"]').swiper.isBeginning);
        assert.equal(await prev.isVisible(), false);
        assert.equal(await next.isVisible(), true);
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
        await page.goto(`${base}/products`);
        assert.equal(await page.locator('[data-product-layout="list"] [data-product-card]').count(), 16);
        assert.equal(await page.locator('[data-product-layout="carousel"]').count(), 0);
      } finally { await page.close(); }
    }
  } finally { await browser.close(); }
});

test('header and carousel controls remain scoped and responsive', { timeout: 120_000 }, async () => {
  const browser = await chromium.launch();
  try {
    for (const width of [320, 390, 768, 1024, 1440]) {
      const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
      try {
        await page.goto(base);
        const hero = page.locator('[data-hero-carousel]');
        const products = page.locator('[data-product-section="memora"] [data-product-layout="carousel"]');
        await page.waitForFunction(() => document.querySelector('[data-hero-carousel]')?.swiper?.initialized && document.querySelector('[data-product-layout="carousel"]')?.swiper?.initialized);
        assert.equal(await hero.locator('.swiper-button-prev, .swiper-button-next').count(), 0);
        assert.equal(await products.locator('.swiper-scrollbar, .swiper-pagination').count(), 0);
        const layout = await page.evaluate(() => {
          const header = document.querySelector('[data-site-header]');
          const hero = document.querySelector('[data-hero-carousel]');
          const products = document.querySelector('[data-product-layout="carousel"]');
          const rect = el => el.getBoundingClientRect();
          const arrow = products.querySelector('.swiper-button-next');
          const bullet = hero.querySelector('.swiper-pagination-bullet-active');
          const image = hero.querySelector('img');
          const dots = rect(hero.querySelector('.swiper-pagination'));
          const before = getComputedStyle(arrow).color;
          hero.style.setProperty('--carousel-pagination-color', 'rgb(1, 2, 3)');
          return {
            headerColor: getComputedStyle(header).backgroundColor,
            headerPosition: getComputedStyle(header).position,
            heroBelowHeader: rect(hero).top >= rect(header).bottom - 1,
            dotsOnImage: dots.top >= rect(image).top && dots.bottom <= rect(image).bottom + 1,
            arrowCentered: Math.abs(rect(arrow).top + rect(arrow).height / 2 - (rect(products).top + rect(products).height / 2)) <= 2,
            bulletColor: getComputedStyle(bullet).backgroundColor,
            productColorUnchanged: before === getComputedStyle(arrow).color,
          };
        });
        assert.equal(layout.headerColor, 'rgb(255, 255, 255)');
        assert.equal(layout.headerPosition, 'sticky');
        assert.ok(layout.heroBelowHeader && layout.dotsOnImage && layout.arrowCentered);
        assert.equal(layout.bulletColor, 'rgb(1, 2, 3)');
        assert.ok(layout.productColorUnchanged);
        await page.evaluate(() => window.scrollTo(0, 500));
        await page.waitForFunction(() => Math.abs(document.querySelector('[data-site-header]').getBoundingClientRect().top) <= 1 && scrollY > 0);
        await page.goto(`${base}/products`);
        assert.ok(await page.locator('[data-site-header]').getByRole('link', { name: /رایحه‌ای برای هر لحظه/ }).isVisible());
      } finally { await page.close(); }
    }
  } finally { await browser.close(); }
});

test('hero autoplay advances after five seconds, permits manual navigation and can be stopped', { timeout: 60_000 }, async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 }, reducedMotion: 'no-preference' });
    try {
      await page.goto(base);
      const hero = page.locator('[data-hero-carousel]');
      await page.waitForFunction(() => document.querySelector('[data-hero-carousel]')?.swiper?.autoplay?.running);
      assert.equal(await hero.evaluate(el => el.swiper.params.autoplay.delay), 5000);
      await page.waitForFunction(() => document.querySelector('[data-hero-carousel]').swiper.activeIndex !== 0, undefined, { timeout: 8000 });
      await hero.locator('.swiper-pagination-bullet').nth(0).click();
      await page.mouse.move(1, 1);
      await page.waitForFunction(() => document.querySelector('[data-hero-carousel]').swiper.activeIndex === 0);
      await page.waitForFunction(() => document.querySelector('[data-hero-carousel]').swiper.activeIndex !== 0, undefined, { timeout: 8000 });
      await page.getByRole('button', { name: 'توقف حرکت خودکار بنرها' }).press('Enter');
      await page.waitForFunction(() => !document.querySelector('[data-hero-carousel]').swiper.autoplay.running);
      const stoppedIndex = await hero.evaluate(el => el.swiper.activeIndex);
      await page.waitForTimeout(5500);
      assert.equal(await hero.evaluate(el => el.swiper.activeIndex), stoppedIndex);
      await page.getByRole('button', { name: 'شروع حرکت خودکار بنرها' }).press('Enter');
      await page.waitForFunction(() => document.querySelector('[data-hero-carousel]').swiper.autoplay.running);
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.waitForFunction(() => !document.querySelector('[data-hero-carousel]').swiper.autoplay.running);
    } finally { await page.close(); }
  } finally { await browser.close(); }
});
