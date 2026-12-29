// Run with Playwright available and a Next.js server running.
import test from 'node:test';
import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const base = process.env.MEMORA_BASE_URL || 'http://localhost:3000';

test('first tap navigates directly on touch devices', { timeout: 60000 }, async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
    await page.goto(base);
    const card = page.locator('[data-category-card]').first();
    await card.waitFor();
    await page.waitForLoadState('networkidle');
    const description = card.locator('[class*="descriptionInner"]').locator('..');
    assert.equal(await description.evaluate(el => getComputedStyle(el).opacity), '0');
    await card.tap();
    await page.waitForURL(url => url.pathname === '/products' && url.searchParams.get('category') === 'women');
  } finally { await browser.close(); }
});

test('desktop hover reveals description and normal click navigates', { timeout: 60000 }, async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    await page.goto(base);
    const card = page.locator('[data-category-card]').first();
    const description = card.locator('[class*="descriptionInner"]').locator('..');
    await card.hover();
    await page.waitForFunction(el => getComputedStyle(el).opacity === '1', await description.elementHandle());
    await card.click();
    await page.waitForURL(url => url.pathname === '/products' && url.searchParams.get('category') === 'women');
  } finally { await browser.close(); }
});
