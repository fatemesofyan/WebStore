import test from 'node:test';
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
const base = process.env.MEMORA_BASE_URL || 'http://localhost:3025';
const executablePath = process.env.MEMORA_CHROMIUM_PATH || undefined;

test('magazine uses the same RTL manual shelf as products across mobile and desktop', { timeout: 120_000 }, async () => {
  const browser = await chromium.launch({ executablePath });
  try {
    for (const width of [320, 390, 768, 1024, 1440]) {
      const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      page.on('console', message => { if (message.type() === 'error' && /hydrat|server rendered HTML/i.test(message.text())) errors.push(message.text()); });
      try {
        await page.goto(base);
        const rail = page.locator('[data-article-layout="carousel"]');
        const product = page.locator('[data-product-section="memora"] .swiper');
        await page.waitForFunction(() => document.querySelector('[data-article-layout="carousel"]')?.swiper?.initialized && document.querySelector('[data-product-section="memora"] .swiper')?.swiper?.initialized);
        assert.equal(await rail.locator('.swiper-slide').count(), 6);
        assert.equal(await rail.locator('[data-article-card]').count(), 6);
        assert.equal(await rail.locator('.swiper-pagination, .swiper-scrollbar').count(), 0);
        const previous = rail.locator('.swiper-button-prev');
        const next = rail.locator('.swiper-button-next');
        assert.equal(await previous.isVisible(), false);
        assert.equal(await next.isVisible(), true);
        const settings = await rail.evaluate(el => ({ rtl: el.swiper.rtl, loop: el.swiper.params.loop, gap: el.swiper.params.spaceBetween }));
        assert.deepEqual(settings, { rtl: true, loop: false, gap: width < 640 ? 12 : width < 1024 ? 16 : 20 });
        for (const property of ['width', 'height', 'borderRadius', 'color', 'backgroundColor']) {
          const articleStyle = await next.evaluate((el, property) => getComputedStyle(el)[property], property);
          const productStyle = await product.locator('.swiper-button-next').evaluate((el, property) => getComputedStyle(el)[property], property);
          assert.equal(articleStyle, productStyle, property);
        }
        await rail.scrollIntoViewIfNeeded();
        const productIndex = await product.evaluate(el => el.swiper.activeIndex);
        const initialSlides = await rail.evaluate(el => Array.from(el.querySelectorAll('.swiper-slide')).filter(slide => {
          const rect = slide.getBoundingClientRect();
          const outer = el.getBoundingClientRect();
          return rect.left >= outer.left - 2 && rect.right <= outer.right + 2;
        }).length);
        assert.equal(initialSlides, width < 640 ? 1 : width < 1024 ? 3 : 4);
        const box = await rail.boundingBox();
        await page.mouse.move(box.x + box.width * .2, box.y + 55);
        await page.mouse.down();
        await page.mouse.move(box.x + box.width * .85, box.y + 55, { steps: 12 });
        await page.mouse.up();
        await page.waitForFunction(() => document.querySelector('[data-article-layout="carousel"]').swiper.activeIndex > 0);
        assert.equal(await product.evaluate(el => el.swiper.activeIndex), productIndex);
        assert.equal(await previous.isVisible(), true);
        await rail.evaluate(el => el.swiper.slideTo(0, 0));
        await next.click();
        await page.waitForFunction(() => document.querySelector('[data-article-layout="carousel"]').swiper.activeIndex > 0);
        // All slides can be reached with the next control; no looping.
        for (let i=0; i<6 && await next.isVisible(); i++) await next.click();
        await page.waitForFunction(() => document.querySelector('[data-article-layout="carousel"]').swiper.isEnd);
        assert.equal(await next.isVisible(), false);
        assert.equal(await previous.isVisible(), true);
        const lastCard = rail.locator('[data-article-card]').last();
        assert.ok(await lastCard.evaluate(el => {
          const card = el.getBoundingClientRect();
          const shelf = el.closest('.swiper').getBoundingClientRect();
          return card.left >= shelf.left - 2 && card.right <= shelf.right + 2;
        }));
        await lastCard.locator('a').click();
        await page.waitForURL('**/blog/fragrance-families');
        assert.equal(await page.locator('[data-article-layout="carousel"] .swiper-slide').count(), 3);
        await page.goto(base + '/blog');
        assert.equal(await page.locator('[data-article-layout="grid"] [data-article-card]').count(), 9);
        assert.equal(await page.locator('[data-article-layout="carousel"]').count(), 0);
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
        assert.deepEqual(errors, []);
      } finally { await page.close(); }
    }
  } finally { await browser.close(); }
});

test('touch swipe advances article shelf without navigating to an article', { timeout: 60_000 }, async () => {
  const browser = await chromium.launch({ executablePath });
  try {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: 'reduce' });
    await page.goto(base);
    const rail = page.locator('[data-article-layout="carousel"]');
    await page.waitForFunction(() => document.querySelector('[data-article-layout="carousel"]')?.swiper?.initialized);
    await rail.scrollIntoViewIfNeeded();
    const box = await rail.boundingBox();
    const session = await page.context().newCDPSession(page);
    const y = Math.round(box.y + 55);
    const x = Math.round(box.x + box.width * .2);
    await session.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] });
    for (let i=1; i<=12; i++) {
      await session.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: Math.round(x + box.width * .6 * i / 12), y }] });
    }
    await session.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    await page.waitForFunction(() => document.querySelector('[data-article-layout="carousel"]').swiper.activeIndex > 0);
    assert.equal(new URL(page.url()).pathname, '/');
    assert.equal(await rail.locator('.swiper-button-prev').isVisible(), true);
  } finally { await browser.close(); }
});
