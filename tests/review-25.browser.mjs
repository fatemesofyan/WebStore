// Run against the development server in demo mode. Set MEMORA_BROWSER=firefox for the reported browser.
import test from 'node:test';
import assert from 'node:assert/strict';
import { chromium, firefox } from 'playwright';
const base = process.env.MEMORA_BASE_URL || 'http://localhost:3025';
const engine = process.env.MEMORA_BROWSER === 'firefox' ? firefox : chromium;

test('favorite hydration and shared gallery state survive navigation and reload', { timeout: 120_000 }, async () => {
  const browser = await engine.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    const errors = [];
    page.on('console', message => { if (message.type() === 'error' && /hydrat|server rendered HTML/i.test(message.text())) errors.push(message.text()); });
    page.on('pageerror', error => errors.push(error.message));
    await page.goto(base);
    const card = page.locator('[data-product-section="memora"] [data-product-card="dior-sauvage"]');
    const heart = card.getByRole('button', { name: 'افزودن به علاقه‌مندی‌ها' });
    await heart.click();
    await card.getByRole('button', { name: 'حذف از علاقه‌مندی‌ها' }).waitFor();
    await page.reload();
    await card.getByRole('button', { name: 'حذف از علاقه‌مندی‌ها' }).waitFor();
    assert.equal(await page.locator('[data-site-header]').getByRole('link', { name: /^علاقه‌مندی‌ها،/ }).count(), 0);
    await page.getByRole('button', { name: 'دسته‌بندی', exact: true }).click();
    await page.getByRole('dialog').getByRole('link', { name: /^علاقه‌مندی‌ها، 1 محصول$/ }).click();
    await page.waitForURL('**/favorites');
    await page.locator('[data-product-card="dior-sauvage"] h3 a').click();
    await page.waitForURL('**/products/dior-sauvage');
    const gallery = page.getByRole('region', { name: 'گالری تصاویر محصول' });
    const panel = page.getByRole('region', { name: 'ساواج ادو پرفیوم' });
    await gallery.getByRole('button', { name: 'حذف از علاقه‌مندی‌ها' }).click();
    assert.equal(await panel.getByRole('button', { name: /علاقه‌مندی‌ها/ }).count(), 0);
    await gallery.getByRole('button', { name: 'افزودن به علاقه‌مندی‌ها' }).click();
    await gallery.getByRole('button', { name: 'حذف از علاقه‌مندی‌ها' }).waitFor();
    assert.deepEqual(errors, []);
  } finally { await browser.close(); }
});
