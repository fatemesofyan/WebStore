// Run against an already-running, unconfigured development server.
// Example: node tests/auth.browser.mjs (requires Playwright available locally).
import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const base = process.env.MEMORA_BASE_URL || 'http://localhost:3000';
const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  // Check initial layout in actual browser viewport dimensions (not screen resolution).
  for (const [width, height] of [[768,600],[1024,600],[1280,600],[1366,650],[1366,768],[1440,900],[1536,864],[1920,1080]]) {
    await page.setViewportSize({ width, height });
    for (const route of ['login', 'register']) {
      await page.goto(`${base}/${route}`);
      await page.evaluate(() => document.fonts.ready);
      const layout = await page.evaluate(() => {
        const card = document.querySelector('main > div:last-child');
        const style = getComputedStyle(card);
        return {
          height: document.documentElement.scrollHeight,
          width: document.documentElement.scrollWidth,
          background: style.backgroundColor,
          blur: style.backdropFilter,
          minControlHeight: Math.min(...[...document.querySelectorAll('form input:not([type=checkbox]), form button[type=submit]')].map(e => e.getBoundingClientRect().height)),
        };
      });
      assert.ok(layout.height <= height + 1, `${route} vertical overflow at ${width}x${height}: ${layout.height}`);
      assert.ok(layout.width <= width + 1, `${route} horizontal overflow`);
      assert.match(layout.background, /(?:0\.4(?:0)?\b|40%)/);
      assert.equal(layout.blur, 'blur(2px)');
      assert.ok(layout.minControlHeight >= 44);
    }
  }
  // Small viewports must still be able to scroll to the submit button.
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto(`${base}/register`);
  await page.getByRole('button', { name: 'ایجاد حساب کاربری' }).scrollIntoViewIfNeeded();
  assert.ok(await page.getByRole('button', { name: 'ایجاد حساب کاربری' }).isVisible());
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(`${base}/login`);
  await page.getByRole('button', { name: 'ورود به حساب کاربری', exact: true }).click();
  await page.getByText('ایمیل یا شماره موبایل معتبر وارد کنید.').waitFor();
  await page.getByLabel('ایمیل یا شماره موبایل').fill('user@example.com');
  await page.locator('input[name=password]').fill('example-password');
  await page.getByRole('button', { name: 'نمایش رمز عبور', exact: true }).click();
  assert.equal(await page.locator('input[name=password]').getAttribute('type'), 'text');
  await page.getByRole('button', { name: 'پنهان کردن رمز عبور', exact: true }).click();
  assert.equal(await page.locator('input[name=password]').getAttribute('type'), 'password');
  await page.getByRole('button', { name: 'ورود به حساب کاربری', exact: true }).click();
  await page.getByRole('alert').waitFor();
  assert.equal(await page.getByRole('alert').textContent(), 'سرویس حساب کاربری هنوز فعال نشده است.');
  await page.getByRole('link', { name: 'ثبت‌نام کنید' }).click();
  await page.waitForURL('**/register');
  await page.getByRole('button', { name: 'ایجاد حساب کاربری' }).click();
  await page.getByText('ایمیل معتبر وارد کنید.').waitFor();
  await page.locator('input[name=firstName]').fill('سارا');
  await page.locator('input[name=lastName]').fill('احمدی');
  await page.locator('input[name=email]').fill('user@example.com');
  await page.locator('input[name=mobile]').fill('۰۹۱۲۳۴۵۶۷۸۹');
  await page.locator('input[name=password]').fill('example-password');
  await page.locator('input[name=confirmPassword]').fill('different');
  await page.getByRole('button', { name: 'ایجاد حساب کاربری' }).click();
  await page.getByText('تکرار رمز عبور باید با رمز عبور یکسان باشد.').waitFor();
  await page.locator('input[name=confirmPassword]').fill('example-password');
  await page.getByRole('button', { name: 'ایجاد حساب کاربری' }).click();
  await page.getByRole('alert').waitFor();
  assert.equal(await page.getByRole('alert').textContent(), 'سرویس حساب کاربری هنوز فعال نشده است.');
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1));
  await page.getByRole('link', { name: 'وارد شوید' }).click();
  await page.waitForURL('**/login');
  console.log('Auth browser smoke test passed');
} finally {
  await browser.close();
}
