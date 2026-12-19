import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { adaptProductDetail, normalizeVariants, normalizeImages } from '../src/features/products/adapters/productDetailAdapter.js';
import { clampQuantity, getInventoryStatus, getPurchaseHint, isCartSuccess } from '../src/features/products/utils/productPurchase.js';
import { mockProducts } from '../src/features/products/mocks/products.js';
import { getProductDetailContent } from '../src/features/products/mocks/productDetails.js';

test('all mock product detail models have unique variant and image keys', () => {
  assert.equal(mockProducts.length, 16);
  for (const product of mockProducts) {
    const detail = adaptProductDetail(product, getProductDetailContent(product));
    const { variants, images } = detail.product;
    assert.ok(variants.length > 0);
    assert.equal(new Set(variants.map(v => v.key)).size, variants.length);
    assert.equal(new Set(images.map(i => i.id)).size, images.length);
    for (const image of images) assert.ok(existsSync(new URL(`../public${image.url}`, import.meta.url)));
  }
});

test('Coco and Dior keep only matching gallery images and unknown volume prices', () => {
  for (const product of mockProducts.slice(0, 2)) {
    const { product: normalized } = adaptProductDetail(product, getProductDetailContent(product));
    assert.equal(normalized.images.length, 2);
    assert.ok(!normalized.images.some(image => /coco2\.jpeg|dior3\.jpeg/.test(image.url)));
    assert.equal(normalized.images[0].isPrimary, true);
    assert.deepEqual(normalized.variants.map(v => v.volumeMl), [30, 50, 100]);
    assert.equal(normalized.variants[0].price, null);
    assert.equal(normalized.variants[2].stock, null);
    assert.ok(getPurchaseHint(normalized.variants[0], () => true));
  }
});

test('numeric DTO values are normalized and duplicate identifiers fail closed', () => {
  const variants = normalizeVariants({ id: 2, variants: [
    { id: '7', volumeMl: '50', price: '400', stock: '3' },
    { id: 7, volumeMl: 100, price: 300, stock: 10 },
    { id: null, volumeMl: 30, price: '', stock: -1 },
  ] });
  assert.equal(variants.length, 2);
  assert.equal(variants[0].id, null);
  assert.equal(variants[0].price, 400);
  assert.equal(variants[0].stock, 3);
  assert.ok(getPurchaseHint(variants[0], () => true));
  assert.equal(variants[1].price, null);
  assert.equal(variants[1].stock, null);
});

test('purchase checks reject unknown stock, unavailable quantity and unconfirmed success', () => {
  assert.equal(clampQuantity(4, 2), 2);
  assert.equal(clampQuantity(0, 4), 1);
  assert.equal(clampQuantity(8, null), 1);
  assert.equal(getInventoryStatus(null).tone, 'unknown');
  assert.equal(getInventoryStatus(0).tone, 'out');
  assert.equal(getInventoryStatus(1).tone, 'low');
  assert.equal(getInventoryStatus(6).tone, 'available');
  assert.equal(isCartSuccess(undefined), false);
  assert.equal(isCartSuccess({ success: false }), false);
  assert.equal(isCartSuccess({ success: true }), true);
  assert.ok(getPurchaseHint({ id: 1, price: 400, stock: 2 }));
  assert.equal(getPurchaseHint({ id: 1, price: 400, stock: 2 }, () => true), '');
});

test('empty or malformed image data cannot silently substitute a wrong product', () => {
  assert.equal(normalizeImages({ id: 1, image: '/wrong.jpg', images: [] }).length, 0);
  assert.equal(normalizeImages({ id: 1, images: [
    { id: 'a', url: '/a.jpg' }, { id: 'a', url: '/b.jpg' },
    { id: 'b', url: 'invalid' }, { id: 'c', url: '//untrusted.invalid/a.jpg' },
  ] }).length, 1);
});

test('accord intensities preserve real zero and reject missing or out-of-range values', () => {
  const { content } = adaptProductDetail({ id: 1, name: 'test' }, { accords: [
    { id: 'a', name: 'A', intensity: '85' },
    { id: 'b', name: 'B', intensity: 0 },
    { id: 'c', name: 'C', intensity: 101 },
    { id: 'd', name: 'D' },
    { id: 'e', name: 'E', intensity: -1 },
    { id: 'a', name: 'duplicate', intensity: 20 },
    { id: 'f', name: 'F', intensity: '' },
  ] });
  assert.deepEqual(content.accords.map(a => a.intensity), [85, 0, null, null, null, null]);
});

test('fragrance metadata and optional ingredient images are normalized', () => {
  const { content } = adaptProductDetail({ id: 1, name: 'test' }, {
    specifications: [{ label: 'گروه بویایی', value: 'چوبی' }],
    notes: [{ id: 'top', ingredients: [{ id: 'a', name: 'A', imageUrl: '/images/a.webp' }, { id: 'b', name: 'B', imageUrl: '//invalid.test/b.webp' }] }],
  });
  assert.equal(content.fragranceFamily, 'چوبی');
  assert.deepEqual(content.notes[0].ingredients.map(i => i.imageUrl), ['/images/a.webp', null]);
  assert.deepEqual(content.accords, []);
});

test('preview fragrance profiles contain local ingredient assets and disclose demo scores', () => {
  for (const product of mockProducts.slice(0, 2)) {
    const { content } = adaptProductDetail(product, getProductDetailContent(product));
    assert.equal(content.accordIntensityIsDemo, true);
    assert.ok(content.accords.every(({ intensity }) => Number.isFinite(intensity) && intensity >= 0 && intensity <= 100));
    const ingredients = content.notes.flatMap(note => note.ingredients);
    assert.ok(ingredients.some(ingredient => ingredient.imageUrl));
    for (const { imageUrl } of ingredients) {
      if (imageUrl) assert.ok(existsSync(new URL(`../public${imageUrl}`, import.meta.url)));
    }
  }
  const { content } = adaptProductDetail({ id: 1, name: 'test' }, { accords: [{ id: 'a', name: 'A', intensity: 72 }] });
  assert.equal(content.accordIntensityIsDemo, false);
});

test('variant pricing shows only a valid discount for the selected volume', async () => {
  const { default: getProductPricing } = await import('../src/features/products/utils/getProductPricing.js');
  const dior = adaptProductDetail(mockProducts[0], getProductDetailContent(mockProducts[0])).product;
  const coco = adaptProductDetail(mockProducts[1], getProductDetailContent(mockProducts[1])).product;
  const dior50 = getProductPricing(dior.variants.find(v => v.volumeMl === 50));
  assert.equal(dior50.price, 3900000);
  assert.equal(dior50.originalPrice, 4875000);
  assert.equal(dior50.discountPercent, 20);
  assert.equal(dior50.discountRate, 20);
  assert.equal(dior50.hasOriginalPriceDiscount, true);
  assert.equal(getProductPricing(coco.variants.find(v => v.volumeMl === 50)).hasOriginalPriceDiscount, false);
  for (const volumeMl of [30, 100]) {
    const unknown = getProductPricing(dior.variants.find(v => v.volumeMl === volumeMl));
    assert.equal(unknown.price, null);
    assert.equal(unknown.hasOriginalPriceDiscount, false);
  }
  for (const price of [null, 0, -100, NaN]) {
    assert.equal(getProductPricing({ price, originalPrice: 500 }).hasOriginalPriceDiscount, false);
  }
  assert.equal(getProductPricing({ price: 500, originalPrice: 500 }).hasOriginalPriceDiscount, false);
  assert.equal(getProductPricing({ price: 500, originalPrice: 499 }).hasOriginalPriceDiscount, false);
  const tiny = getProductPricing({ price: 999, originalPrice: 1000 });
  assert.equal(tiny.hasOriginalPriceDiscount, true);
  assert.equal(tiny.discountRate, 0.1);
});

test('variant price normalization rejects invalid money and stale original prices', () => {
  const variants = normalizeVariants({ id: 1, variants: [
    { id: 1, price: '3900000', originalPrice: '4875000', stock: 5 },
    { id: 2, price: null, originalPrice: 100 },
    { id: 3, price: 100, originalPrice: 100 },
    { id: 4, price: 100, originalPrice: 90 },
    { id: 5, price: 3.5, originalPrice: 10 },
    { id: 6, price: Number.MAX_SAFE_INTEGER + 1, originalPrice: 10 },
  ] });
  assert.equal(variants[0].originalPrice, 4875000);
  assert.deepEqual(variants.slice(1).map(v => v.originalPrice), [null, null, null, null, null]);
  assert.deepEqual(variants.slice(4).map(v => v.price), [null, null]);
});

test('optional reviews and performance use provided data without inventing values', () => {
  const { content } = adaptProductDetail({ id: 1, name: 'test' }, {
    ratingBreakdown: [1, 2, 3, 4, 5].map(stars => ({ stars, count: stars === 5 ? 3 : 0 })),
    performance: { longevity: { label: 'خوب', intensity: '75' }, projection: { intensity: 120 } },
    reviews: [
      { id: 1, comment: 'Test', rating: '4', createdAt: '2025-01-01T12:00:00Z', verifiedPurchase: true },
      { id: 2, comment: 'Test 2', rating: 7, createdAt: 'not a date' },
    ],
  });
  assert.deepEqual(content.ratingBreakdown.map(item => item.stars), [5, 4, 3, 2, 1]);
  assert.deepEqual(content.ratingBreakdown.map(item => item.count), [3, 0, 0, 0, 0]);
  assert.deepEqual(content.performance, [{ id: 'longevity', name: 'ماندگاری', label: 'خوب', intensity: 75 }]);
  assert.equal(content.reviews[0].rating, 4);
  assert.equal(content.reviews[0].verifiedPurchase, true);
  assert.equal(content.reviews[1].rating, null);
  assert.equal(content.reviews[1].createdAt, null);
  assert.equal(content.reviews[1].verifiedPurchase, false);
  const missing = adaptProductDetail({ id: 1, name: 'test' }, { ratingBreakdown: [{ stars: 5, count: 3 }] }).content;
  assert.deepEqual(missing.ratingBreakdown, []);
  assert.deepEqual(missing.performance, []);
});


test('related products require matching characteristics or explicit catalog relations', async () => {
  const { getRelatedProductsForProduct } = await import('../src/features/products/services/productDetailService.js');
  const related = getRelatedProductsForProduct(mockProducts[1]);
  assert.deepEqual(related.map(product => product.id), [4, 3]); // Both share verified fragrance characteristics.
  assert.equal(related[0].image, mockProducts[3].image);
  assert.equal(related[0].images[0].isIllustration, true);
  const explicit = getRelatedProductsForProduct({ ...mockProducts[1], relatedProductIds: [1, '1', 2, 3] });
  assert.deepEqual(explicit.map(product => product.id), [1, 3]);
  assert.equal(explicit[1].image, mockProducts[2].image);
  assert.equal(explicit[1].images[0].isIllustration, true);
});


test('specifications normalize optional fields and reject empty or malformed values', () => {
  const { content } = adaptProductDetail({ id: 1, name: 'test' }, { specifications: [
    { label: 'سال عرضه', value: 2001 },
    { label: 'عطرساز', value: ' ژاک پولژ ' },
    { label: 'ماندگاری', value: null },
    { label: 'کشور سازنده', value: {} },
  ] });
  assert.deepEqual(content.specifications, [
    { label: 'سال عرضه', value: '۲۰۰۱' },
    { label: 'عطرساز', value: 'ژاک پولژ' },
  ]);
});
