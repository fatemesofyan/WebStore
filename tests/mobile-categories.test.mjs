import test from 'node:test';
import assert from 'node:assert/strict';
import { getMobileCategories, toMobileCategoryLinks } from '../src/components/site/layout/HeaderPublic/services/mobileCategoryService.js';

test('mobile categories keep existing menu links and order', async () => {
  const rows = await getMobileCategories();
  assert.deepEqual(rows.map(row => row.href), ['/category/women', '/category/men', '/category/unisex', '/brands', '/category/gift-sets']);
});

test('category adapter filters duplicate and inactive entries and encodes slugs', () => {
  const result = toMobileCategoryLinks([
    { id: 'a', name: 'عطر', slug: 'a b', displayOrder: 1 },
    { id: 'a', name: 'تکراری', slug: 'duplicate' },
    { id: 'b', name: 'غیرفعال', slug: 'b', active: false },
    { id: 'c', name: '', slug: 'c' },
  ]);
  assert.deepEqual(result.map(row => row.href), ['/category/a%20b', '/brands']);
});
