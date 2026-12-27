import test from "node:test";
import assert from "node:assert/strict";
import { chromium } from "playwright";

const base = process.env.MEMORA_BASE_URL || "http://localhost:3025";
const executablePath = process.env.MEMORA_CHROMIUM_PATH || undefined;

test("article cards are compact and the home about panel is responsive", { timeout: 120_000 }, async () => {
  const browser = await chromium.launch({ executablePath });
  try {
    for (const width of [320, 390, 768, 1024, 1440]) {
      const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: "reduce" });
      try {
        await page.goto(base);
        await page.evaluate(() => document.fonts.ready);
        const rail = page.locator('[data-article-layout="carousel"]');
        await page.waitForFunction(() => document.querySelector('[data-article-layout="carousel"]')?.swiper?.initialized);
        await rail.scrollIntoViewIfNeeded();
        const cards = await rail.locator("[data-article-card]").evaluateAll(elements => elements.map(card => ({
          height: card.getBoundingClientRect().height,
          width: card.getBoundingClientRect().width,
          imageHeight: card.querySelector("img").getBoundingClientRect().height,
          title: card.querySelector("h3").textContent,
        })));
        assert.equal(cards.length, 6);
        for (const card of cards) {
          assert.ok(card.height <= 330, `card at ${width}: ${JSON.stringify(card)}`);
          assert.ok(card.width <= 320);
          assert.ok(card.imageHeight <= 160);
          assert.ok(card.title.length > 0);
          assert.equal(Math.round(card.height), Math.round(cards[0].height));
        }
        const about = page.locator("[data-about-preview]");
        await about.scrollIntoViewIfNeeded();
        const img = about.getByRole("img");
        assert.ok(await img.evaluate(async image => { await image.decode(); return image.naturalWidth > 0; }));
        assert.equal(await img.getAttribute("loading"), "lazy");
        const heading = about.getByRole("heading", { name: "درباره ممورا" });
        const link = about.getByRole("link", { name: "آشنایی با ممورا" });
        assert.ok(await heading.isVisible());
        assert.equal(await link.getAttribute("href"), "/about");
        const imageBox = await img.boundingBox();
        const titleBox = await heading.boundingBox();
        const actionBox = await link.boundingBox();
        assert.ok(actionBox.height >= 44);
        assert.ok(width < 768 ? imageBox.y >= actionBox.y + actionBox.height : imageBox.x + imageBox.width <= titleBox.x + 1);
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
      } finally {
        await page.close();
      }
    }
  } finally {
    await browser.close();
  }
});
