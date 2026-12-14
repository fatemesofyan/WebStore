import test from 'node:test';
import assert from 'node:assert/strict';
import { mockProducts } from '../src/features/products/mocks/products.js';

test('catalog cards reject invalid prices and derive discounts from matching prices', async () => {
  const { default: getProductPricing } = await import('../src/features/products/utils/getProductPricing.js');
  for (const price of [null, undefined, '', ' ', false, -1, 0, 1.5, Infinity, Number.MAX_SAFE_INTEGER + 1]) {
    const pricing = getProductPricing({ price, originalPrice: 500, priceFrom: true, discountPercent: 20 });
    assert.equal(pricing.price, null);
    assert.equal(pricing.originalPrice, null);
    assert.equal(pricing.priceFrom, false);
    assert.equal(pricing.discountPercent, 0);
  }

  const dior = getProductPricing({ price: '3900000', originalPrice: '4875000', priceFrom: true, discountPercent: 99 });
  assert.equal(dior.price, 3900000);
  assert.equal(dior.originalPrice, 4875000);
  assert.equal(dior.discountPercent, 20);
  assert.equal(dior.priceFrom, true);
  assert.equal(getProductPricing({ price: 500, priceFrom: true, discountPercent: 20 }).hasOriginalPriceDiscount, false);
  assert.equal(getProductPricing({ price: 500, originalPrice: 400, priceFrom: true }).discountPercent, 0);
});

test('catalog products with no verified gallery have no misleading fallback image', () => {
  for (const product of mockProducts) {
    const primary = product.images.find(image => image.isPrimary) ?? product.images[0];
    assert.equal(product.image, primary?.url ?? null);
  }
});
