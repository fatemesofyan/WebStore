import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { mockProducts } from '../src/features/products/mocks/products.js';
import { getProductCollection } from '../src/features/products/services/productCollectionService.js';
import { getArticles, getArticleBySlug, getArticleStaticParams, getRelatedArticles } from '../src/features/articles/services/articleService.js';
import { ROUTES } from '../src/config/routes.js';

test('each collection resolves unique real mock catalog records without creating new products', () => {
  for (const [key, count] of [['best-sellers', 4], ['recommended', 4], ['gift-sets', 2]]) {
    const collection = getProductCollection(key);
    assert.equal(collection.products.length, count);
    assert.equal(new Set(collection.products.map(product => product.id)).size, count);
    for (const product of collection.products) {
      assert.ok(mockProducts.includes(product));
      assert.ok(!product.isPreviewOnly);
      assert.ok(existsSync(new URL('../public' + product.image, import.meta.url)));
    }
    assert.equal(ROUTES.PRODUCT_COLLECTION(key), '/products?collection=' + key);
  }
  assert.ok(getProductCollection('gift-sets').products.every(product => product.category === 'gift-set'));
  assert.notDeepEqual(getProductCollection('best-sellers').products, getProductCollection('recommended').products);
  for (const bad of [undefined, null, [], 'invalid', 'constructor', '__proto__']) {
    assert.equal(getProductCollection(bad), null);
  }
});

test('article routes have unique slugs, existing images, complete copy and valid reading times', () => {
  const articles = getArticles();
  assert.equal(articles.length, 11);
  assert.equal(new Set(articles.map(article => article.slug)).size, 11);
  assert.deepEqual(getArticleStaticParams(), articles.map(({ slug }) => ({ slug })));
  for (const article of articles) {
    assert.deepEqual(getArticleBySlug(article.slug), article);
    assert.ok(article.sections.every(section => section.title && section.text.length > 40));
    assert.ok(article.readingMinutes >= 1);
    assert.ok(article.category && article.takeaway.length > 30);
    assert.ok(existsSync(new URL('../public' + article.image, import.meta.url)));
    assert.equal(ROUTES.BLOG_DETAIL(article.slug), '/blog/' + article.slug);
  }
  assert.equal(getArticleBySlug('invalid'), null);
});

test('related articles prefer the same category, remain unique and never include the current article', () => {
  for (const article of getArticles()) {
    const related = getRelatedArticles(article.slug);
    assert.equal(related.length, 3);
    assert.equal(new Set(related.map(item => item.slug)).size, 3);
    assert.ok(related.every(item => item.slug !== article.slug));
    const sameCategoryCount = getArticles().filter(item => item.category === article.category && item.slug !== article.slug).length;
    assert.equal(related.filter(item => item.category === article.category).length, Math.min(3, sameCategoryCount));
    assert.deepEqual(getRelatedArticles(article.slug, 1), related.slice(0, 1));
  }
  assert.deepEqual(getRelatedArticles('unknown'), []);
});
