import test from "node:test";
import assert from "node:assert/strict";
import { footerNavigation } from "../src/components/site/layout/FooterPublic/footerNavigation.js";
import { getProductCollection } from "../src/features/products/services/productCollectionService.js";
import getProductPricing from "../src/features/products/utils/getProductPricing.js";
import { getHelpPage, getHelpSlugs } from "../src/features/support/data/helpContent.js";
import { getContactChannels } from "../src/features/support/services/contactConfig.js";
import { ROUTES } from "../src/config/routes.js";

test("footer contains three groups with unique real internal URLs", () => {
  assert.deepEqual(footerNavigation.map(group => group.title), ["لینک‌های مرتبط", "ارتباط با ممورا", "خرید از ممورا"]);
  const links = footerNavigation.flatMap(group => group.links);
  assert.equal(links.length, 13);
  assert.equal(new Set(links.map(link => link.href)).size, links.length);
  for (const { href } of links) {
    assert.ok(href.startsWith("/") && !href.startsWith("//"));
    if (href.startsWith("/help/")) assert.ok(getHelpPage(href.split("/").at(-1)));
    if (href.startsWith("/products?")) assert.ok(getProductCollection(new URL(href, "https://example.test").searchParams.get("collection")));
  }
  assert.deepEqual(new Set(Object.values(ROUTES.HELP)), new Set(getHelpSlugs().map(slug => "/help/" + slug)));
  assert.equal(getHelpPage("unknown"), null);
  assert.equal(getHelpPage("constructor"), null);
});

test("footer catalog filters use actual demo category, audience and valid discount data", () => {
  for (const [key, count] of [["offers", 3], ["women", 3], ["men", 1], ["gift-sets", 2], ["perfume", 4]]) {
    const { products } = getProductCollection(key);
    assert.equal(products.length, count);
    assert.ok(products.every(p => !p.isPreviewOnly));
    if (key === "offers") assert.ok(products.every(p => p.stock > 0 && getProductPricing(p).hasOriginalPriceDiscount));
    if (key === "women" || key === "men") assert.ok(products.every(p => p.category === "perfume" && p.audience === key));
    if (key === "perfume") assert.ok(products.every(p => p.category === "perfume"));
    if (key === "gift-sets") assert.ok(products.every(p => p.category === "gift-set"));
  }
});

test("contact links require configured contact details and reject invalid values", () => {
  assert.deepEqual(getContactChannels({}), []);
  assert.deepEqual(getContactChannels({MEMORA_SUPPORT_EMAIL: "bad?foo@example.com", MEMORA_SUPPORT_PHONE: "javascript:alert(1)"}), []);
  const channels = getContactChannels({MEMORA_SUPPORT_EMAIL: "support@example.test", MEMORA_SUPPORT_PHONE: "+98 (21) 12345678"});
  assert.deepEqual(channels.map(channel => channel.href), ["mailto:support@example.test", "tel:+982112345678"]);
});
