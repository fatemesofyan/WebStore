import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizeSearchQuery, normalizeSearchText, searchTerms, matchesSearch } from '../src/lib/searchText.js';
import { getCatalogListing } from '../src/features/products/services/catalogListing.js';
import { mockProducts } from '../src/features/products/mocks/products.js';
import { searchProducts } from '../src/features/products/services/catalogNavigation.js';
import { getMagazine } from '../src/features/articles/services/magazineService.js';

test('Persian Arabic variants, half-spaces and Latin case normalize consistently', () => {
  assert.equal(normalizeSearchText('  كيان‌ DIOR '), 'کیان dior');
  assert.deepEqual(searchTerms('  كيان‌ DIOR '), ['کیان', 'dior']);
  assert.equal(matchesSearch(['کیان', 'Dior'], searchTerms('ديور')), false);
  assert.ok(matchesSearch(['کیان', 'Dior'], searchTerms('كيان DIOR')));
});
test('only the user query is bounded; matches beyond character 150 are retained', () => {
  assert.equal(normalizeSearchQuery('a'.repeat(200)).length, 150);
  assert.ok(matchesSearch(['a'.repeat(200), 'رایحه چوبی'], searchTerms('چوبی رایحه')));
  assert.equal(matchesSearch(['رایحه چوبی'], searchTerms('چوبی گلی')), false);
  assert.ok(matchesSearch([], searchTerms('')));
  assert.deepEqual(searchTerms(['Dior']), []);
});
test('actual catalog and magazine searches return nonempty matching records', () => {
  assert.ok(searchProducts('SAUVAGE dior').some(p => p.slug === 'dior-sauvage'));
  assert.ok(getMagazine({q:'نت‌های اولیه'}).articles.some(a => a.slug === 'understand-fragrance-notes'));
});
test('catalog rejects unrelated candidates before reading their prices', () => {
  const excluded = {brand:'Other', get price() { throw new Error('unnecessary price computation'); }};
  const result = getCatalogListing([...mockProducts, excluded], {brand:'DIOR'});
  assert.ok(result.rows.length > 0);
  assert.ok(result.rows.every(row => row.product.brand === 'Dior'));
  assert.ok(result.brands.includes('Other'));
});
test('combined filters preserve price semantics and source ordering', () => {
  const ids = mockProducts.map(p => p.id);
  const result = getCatalogListing(mockProducts, {brand:'Dior', inStock:'1', discount:'1', minPrice:'1', sort:'price-desc'});
  assert.ok(result.rows.length > 0);
  assert.ok(result.rows.every(({product,pricing}) => product.brand === 'Dior' && product.stock > 0 && pricing.price > 0 && pricing.hasOriginalPriceDiscount));
  assert.deepEqual(mockProducts.map(p => p.id), ids);
});
