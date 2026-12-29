// Run with NEXT_PUBLIC_MEMORA_AUTH_MODE=demo npm run dev -- --port 3024.
// Install Playwright separately as described in product-card.browser.mjs.
import test from 'node:test';
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { DEMO_LOGIN } from '../src/features/auth/services/demoAuthService.js';
const base = process.env.MEMORA_BASE_URL || 'http://localhost:3024';
const slug = 'dior-sauvage';

test('guest favorites, cart, quantity, reload and login transfer on desktop and mobile', { timeout: 180_000 }, async () => {
  const browser = await chromium.launch();
  try {
    for (const width of [1440, 390, 320]) {
      const page = await browser.newPage({ viewport: { width, height: 900 } });
      try {
        await page.goto(`${base}/products`);
        const card = page.locator(`[data-product-card="${slug}"]`);
        await card.getByRole('button', { name: 'افزودن به علاقه‌مندی‌ها' }).click();
        await card.getByRole('button', { name: 'حذف از علاقه‌مندی‌ها' }).waitFor();
        if (width < 1024) await page.getByRole('button', { name: 'دسته‌بندی', exact: true }).click();
        await page.getByRole('link', { name: /^علاقه‌مندی‌ها، 1 محصول$/ }).click();
        await page.waitForURL('**/favorites');
        await page.locator(`[data-product-card="${slug}"]`).locator('h3 a').click();
        await page.waitForURL(`**/products/${slug}`);
        const panel = page.getByRole('region', { name: 'ساواج ادو پرفیوم' });
        await page.getByRole('region', { name: 'گالری تصاویر محصول' }).getByRole('button', { name: 'حذف از علاقه‌مندی‌ها' }).waitFor();
        await panel.getByRole('button', { name: 'افزودن به سبد خرید' }).click();
        await panel.getByRole('link', { name: 'مشاهده سبد خرید' }).click();
        await page.waitForURL('**/cart');
        const line = page.locator('[data-cart-line]');
        await line.waitFor();
        await line.getByRole('button', { name: 'افزایش تعداد' }).click();
        assert.equal(await line.locator('[data-cart-quantity]').innerText(), '۲');
        assert.match(await page.locator('[data-cart-total]').innerText(), /۷٬۸۰۰٬۰۰۰/);
        await page.reload(); await line.waitFor();
        assert.equal(await line.locator('[data-cart-quantity]').innerText(), '۲');
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1));
        await page.getByRole('complementary', { name: 'خلاصه سفارش' }).getByRole('link', { name: 'ورود و ثبت‌نام' }).click();
        await page.waitForURL('**/login?returnTo=*');
        await page.locator('input[name=identifier]').fill(DEMO_LOGIN.identifier);
        await page.locator('input[name=password]').fill(DEMO_LOGIN.password);
        await page.getByRole('button', { name: 'ورود به حساب کاربری', exact: true }).click();
        await page.waitForURL('**/cart'); await line.waitFor();
        assert.equal(await line.locator('[data-cart-quantity]').innerText(), '۲');
        await line.getByRole('button', { name: 'کاهش تعداد' }).click();
        assert.equal(await line.locator('[data-cart-quantity]').innerText(), '۱');
        await line.getByRole('button', { name: /حذف .* از سبد خرید/ }).click();
        await page.getByRole('heading', { name: 'سبد خرید شما خالی است' }).waitFor();
        await page.goto(`${base}/favorites`);
        await page.locator(`[data-product-card="${slug}"]`).getByRole('button', { name: 'حذف از علاقه‌مندی‌ها' }).click();
        await page.getByRole('heading', { name: 'هنوز محصولی ذخیره نکرده‌اید' }).waitFor();
        await page.goto(`${base}/products/coco-mademoiselle-sample`);
        assert.equal(await page.getByRole('button', { name: 'افزودن به سبد خرید' }).isDisabled(), true);
      } finally { await page.close(); }
    }
  } finally { await browser.close(); }
});
