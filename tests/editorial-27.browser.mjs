import test from 'node:test';
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { getArticles } from '../src/features/articles/services/articleService.js';

const base = process.env.MEMORA_BASE_URL || 'http://localhost:3025';
const executablePath = process.env.MEMORA_CHROMIUM_PATH || undefined;

test('editorial pages and about content are responsive and all articles are reachable', { timeout: 120_000 }, async () => {
  const browser = await chromium.launch({ executablePath });
  try {
    for (const width of [320, 390, 768, 1440]) {
      const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      page.on('console', message => { if (message.type() === 'error' && /hydrat|server rendered HTML/i.test(message.text())) errors.push(message.text()); });
      try {
        await page.goto(base);
        assert.equal(await page.locator('[data-article-card]').count(), 6);
        assert.equal(await page.locator('[data-about-preview]').count(), 0);
        await page.locator('footer').getByRole('link', { name: 'درباره ما', exact: true }).click();
        await page.waitForURL('**/about');
        const about = page.locator('[data-about-page]');
        assert.equal(await about.getByRole('heading', { level: 1, name: 'درباره ممورا' }).count(), 1);
        assert.ok(await about.getByRole('heading', { name: 'داستان و نگاه ممورا' }).isVisible());
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
        assert.ok(await about.locator('img').first().evaluate(async image => { await image.decode(); return image.naturalWidth > 0; }));
        await about.getByRole('link', { name: 'مجله ممورا', exact: true }).first().click();
        await page.waitForURL('**/blog');
        assert.equal(await page.locator('[data-article-layout="grid"] [data-article-card]').count(), 6);
        assert.equal(await page.locator('main h1').count(), 1);
        for (const article of width === 1440 ? getArticles() : getArticles().slice(0, 1)) {
          const response = await page.goto(base + '/blog/' + article.slug);
          assert.equal(response.status(), 200);
          const detail = page.locator('[data-article-detail]');
          assert.equal(await detail.getByRole('heading', { level: 1 }).textContent(), article.title);
          assert.equal(await detail.locator('section').count(), article.sections.length);
          const toc = detail.getByRole('navigation', { name: 'فهرست مطالب' });
          assert.equal(await toc.getByRole('link').count(), article.sections.length);
          await toc.getByRole('link').last().click();
          assert.ok(page.url().endsWith('#article-section-' + article.sections.length));
          assert.ok(await detail.getByRole('complementary', { name: 'نکته کلیدی' }).isVisible());
          assert.equal(await page.locator('[data-article-card]').count(), 3);
          assert.equal(await page.locator(`[data-article-card="${article.slug}"]`).count(), 0);
          assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
        }
        const invalid = await page.goto(base + '/blog/unknown-article');
        assert.equal(invalid.status(), 404);
        assert.deepEqual(errors, []);
      } finally { await page.close(); }
    }
  } finally { await browser.close(); }
});
