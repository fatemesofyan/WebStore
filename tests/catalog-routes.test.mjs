import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { mockProducts } from '../src/features/products/mocks/products.js';
import { getProductDetailBySlug, getProductDetailStaticParams } from '../src/features/products/services/productDetailService.js';
import { ROUTES } from '../src/config/routes.js';
import getProductPricing from '../src/features/products/utils/getProductPricing.js';

test('all sixteen cards resolve to their own detail model and exact image gallery', async () => {
  const params = getProductDetailStaticParams();
  assert.equal(params.length, 16);
  assert.equal(new Set(params.map(({ slug }) => slug)).size, 16);
  for (const product of mockProducts) {
    const detail = await getProductDetailBySlug(product.slug);
    assert.equal(detail.product.id, product.id);
    assert.equal(detail.product.slug, product.slug);
    assert.equal(detail.product.name, product.name);
    assert.equal(ROUTES.PRODUCT_DETAIL(product.slug), `/products/${product.slug}`);
    assert.deepEqual(detail.product.images.map(({ url }) => url), product.images.map(({ url }) => url));
    for (const image of detail.product.images) assert.ok(existsSync(new URL(`../public${image.url}`, import.meta.url)));
    const selected = detail.product.variants.find(v => v.isDefault) ?? detail.product.variants[0];
    assert.equal(getProductPricing(selected).price, getProductPricing(product).price);
  }
  assert.equal(await getProductDetailBySlug('unknown-product'), null);
});

test('all four perfumes have distinct fragrance profiles without made-up intensity for new profiles', async () => {
  const products = mockProducts.filter(p => p.category === 'perfume' && !p.isPreviewOnly);
  const details = await Promise.all(products.map(p => getProductDetailBySlug(p.slug)));
  assert.equal(new Set(details.map(d => d.content.description)).size, 4);
  for (const detail of details) {
    assert.equal(detail.content.notes.length, 3);
    assert.ok(detail.content.accords.length > 0);
    for (const note of detail.content.notes) for (const ingredient of note.ingredients) {
      if (ingredient.imageUrl) assert.ok(existsSync(new URL(`../public${ingredient.imageUrl}`, import.meta.url)));
    }
  }
  for (const detail of details.slice(2)) assert.ok(detail.content.accords.every(a => a.intensity === null));
});

test('all eight products have distinct bundled primary images and matching detail profiles', async () => {
  const primaryUrls = new Set();
  const names = new Set();
  for (const product of mockProducts.filter(p => !p.isPreviewOnly)) {
    const detail = await getProductDetailBySlug(product.slug);
    const primary = detail.product.images.find(image => image.isPrimary);
    assert.ok(primary, `${product.slug}: missing primary image`);
    assert.equal(primary.url, product.image);
    assert.ok(!primaryUrls.has(primary.url), `${product.slug}: reused primary image`);
    primaryUrls.add(primary.url);
    assert.ok(existsSync(new URL(`../public${primary.url}`, import.meta.url)));
    assert.equal(primary.isIllustration, product.id > 2);
    assert.ok(detail.content.description.length > 30);
    assert.ok(!names.has(detail.content.displayName));
    names.add(detail.content.displayName);
    assert.ok(detail.content.specifications.length >= 4);
    assert.equal(detail.content.notes.length, 3);
    assert.ok(detail.content.accords.length > 0);
    if (product.category !== 'perfume') {
      assert.ok(detail.content.fragranceReference);
      assert.ok(detail.content.accords.every(a => a.intensity === null));
      assert.ok(detail.product.variants.every(v => v.volumeMl === null));
    }
    for (const related of detail.relatedProducts) {
      assert.ok(related.id !== product.id);
      assert.ok(related.images.length > 0);
      assert.equal(related.image, related.images.find(i => i.isPrimary)?.url);
    }
  }
  assert.equal(primaryUrls.size, 8);
});

test('eight additional preview records have no invented photos, offers or ratings', async () => {
  const previews = mockProducts.filter(p => p.isPreviewOnly);
  assert.equal(previews.length, 8);
  for (const product of previews) {
    const detail = await getProductDetailBySlug(product.slug);
    assert.equal(detail.product.isPreviewOnly, true);
    assert.deepEqual(detail.product.images, []);
    assert.equal(detail.product.price, null);
    assert.equal(detail.product.stock, null);
    assert.equal(detail.product.rating, null);
    assert.ok(detail.product.variants.every(v => v.id === null && v.price === null && v.stock === null));
    assert.ok(detail.relatedProducts.every(p => !p.isPreviewOnly));
  }
});
