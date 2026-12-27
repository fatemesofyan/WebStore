import test from "node:test";
import assert from "node:assert/strict";
import { chromium } from "playwright";

const base = process.env.MEMORA_BASE_URL || "http://localhost:3025";
const executablePath = process.env.MEMORA_CHROMIUM_PATH || undefined;

test("about page has responsive editorial layout and reachable in-page sections", { timeout: 120_000 }, async () => {
  const browser = await chromium.launch({ executablePath });
  try {
    for (const width of [320, 390, 768, 1024, 1440]) {
      const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: "reduce" });
      const errors = [];
      page.on("pageerror", error => errors.push(error.message));
      page.on("console", message => {
        if (message.type() === "error" && /hydrat|server rendered HTML/i.test(message.text())) errors.push(message.text());
      });
      try {
        const response = await page.goto(base + "/about");
        assert.equal(response.status(), 200);
        const about = page.locator("[data-about-page]");
        assert.equal(await about.getByRole("heading", { level: 1 }).count(), 1);
        assert.equal(await about.getByRole("heading", { level: 1 }).textContent(), "درباره ممورا");
        const image = about.getByRole("img");
        assert.ok(await image.evaluate(async el => { await el.decode(); return el.naturalWidth > 0; }));
        const imageBox = await image.boundingBox();
        const titleBox = await about.getByRole("heading", { level: 1 }).boundingBox();
        assert.ok(width < 768 ? imageBox.y + imageBox.height <= titleBox.y : imageBox.x >= titleBox.x + titleBox.width - 1);
        const nav = about.getByRole("navigation", { name: "فهرست بخش‌های درباره ممورا" });
        const links = await nav.getByRole("link").all();
        assert.equal(links.length, 6);
        for (const link of links) {
          const href = await link.getAttribute("href");
          assert.ok(href.startsWith("#"));
          await link.click();
          await page.waitForURL("**/about" + href);
          const target = about.locator(href);
          assert.equal(await target.count(), 1);
          await page.waitForFunction(id => {
            const heading = document.querySelector(id + " h2");
            const header = document.querySelector("[data-site-header]");
            return heading && header && heading.getBoundingClientRect().top >= header.getBoundingClientRect().bottom - 1
              && heading.getBoundingClientRect().top < innerHeight;
          }, href);
        }
        assert.equal(await about.locator("#values h3").count(), 3);
        assert.equal(await about.locator("#experience ol li").count(), 3);
        assert.equal(await about.locator("#experience a[href='/favorites']").count(), 1);
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
        await about.getByRole("link", { name: "مشاهده محصولات", exact: true }).last().click();
        await page.waitForURL("**/products");
        assert.deepEqual(errors, []);
      } finally { await page.close(); }
    }
  } finally { await browser.close(); }
});
