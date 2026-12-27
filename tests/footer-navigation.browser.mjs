import test from "node:test";
import assert from "node:assert/strict";
import { chromium } from "playwright";
import { footerNavigation } from "../src/components/site/layout/FooterPublic/footerNavigation.js";
import { getProductCollection } from "../src/features/products/services/productCollectionService.js";

const base = process.env.MEMORA_BASE_URL || "http://localhost:3025";
const executablePath = process.env.MEMORA_CHROMIUM_PATH || undefined;

test("desktop and mobile footer navigate to all real catalog and information pages", { timeout: 120_000 }, async () => {
  const browser = await chromium.launch({ executablePath });
  try {
    for (const width of [320, 390, 1440]) {
      const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: "reduce" });
      const errors = [];
      page.on("pageerror", error => errors.push(error.message));
      page.on("console", message => {
        if (message.type() === "error" && /hydrat|server rendered HTML/i.test(message.text())) errors.push(message.text());
      });
      try {
        for (const group of footerNavigation) {
          for (const link of width === 320 ? group.links.slice(0, 1) : group.links) {
            await page.goto(base);
            const footer = page.locator("footer");
            assert.equal(await footer.locator("details").count(), 3);
            if (width < 640) {
              const details = footer.locator("details").filter({ has: page.getByText(group.title, { exact: true }) });
              await details.locator("summary").click();
            }
            const nav = footer.getByRole("navigation", { name: group.title, exact: true });
            const anchor = nav.getByRole("link", { name: link.label, exact: true });
            assert.equal(await anchor.getAttribute("href"), link.href);
            await anchor.click();
            await page.waitForURL(url => url.pathname + url.search === link.href);
            assert.equal(await page.locator("main h1").count(), 1);
            if (link.href.startsWith("/products?")) {
              const key = new URL(link.href, base).searchParams.get("collection");
              const expected = getProductCollection(key).products.map(p => p.slug);
              assert.deepEqual(await page.locator("[data-product-card]").evaluateAll(cards => cards.map(c => c.dataset.productCard)), expected);
            } else if (link.href.startsWith("/help/") || link.href === "/contact") {
              assert.equal(await page.locator("[data-support-page]").count(), 1);
              assert.ok(await page.locator("[data-support-page] h2").count() >= 2);
            } else if (link.href === "/about") {
              assert.equal(await page.locator("[data-about-page]").count(), 1);
            } else if (link.href === "/blog") {
              assert.equal(await page.locator("[data-article-card]").count(), 9);
            }
            assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
          }
        }
        const invalid = await page.goto(base + "/help/unknown");
        assert.equal(invalid.status(), 404);
        assert.deepEqual(errors, []);
      } finally { await page.close(); }
    }
  } finally { await browser.close(); }
});
