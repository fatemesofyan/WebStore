import test from 'node:test';
import assert from 'node:assert/strict';
import {getMagazine, magazineHref, articleCategories, articleCategory} from '../src/features/articles/services/magazineService.js';
import {getArticles} from '../src/features/articles/services/articleService.js';
import {getBrands, searchProducts, findPerfumes} from '../src/features/products/services/catalogNavigation.js';
import {getProductCollection} from '../src/features/products/services/productCollectionService.js';
import {desktopNavigation} from '../src/components/site/layout/HeaderPublic/navigationConfig.js';
import {existsSync} from 'node:fs';
test('magazine pagination is bounded, distinct and includes every article',()=>{
 const first=getMagazine(), second=getMagazine({page:2});
 assert.equal(first.articles.length,6);
 assert.equal(first.total,getArticles().length);
 assert.equal(new Set([...first.articles,...second.articles].map(a=>a.slug)).size,first.total);
 assert.equal(getMagazine({page:'999'}).page,2);
 assert.equal(getMagazine({page:'bad'}).page,1);
});
test('category filters and article search are real and preserve navigation query',()=>{
 for(const c of articleCategories) assert.ok(getMagazine({category:c.slug}).articles.every(a=>articleCategory(a).slug===c.slug));
 assert.ok(getMagazine({q:'نت‌های'}).total>0);
 assert.equal(getMagazine({q:'zznotfound'}).total,0);
 assert.equal(getMagazine({category:'news'}).total,0);
 assert.equal(magazineHref({category:'gifts',q:'هدیه',page:2}),'/blog/category/gifts?q=%D9%87%D8%AF%DB%8C%D9%87&page=2');
});
test('navbar targets map to actual route files and catalog collection keys',()=>{
 for(const {href} of desktopNavigation){
  const path=href.startsWith('/category/')?'/category/[slug]':href;
  assert.ok(existsSync(new URL('../src/app/(public)'+(path==='/'?'':path)+'/page.js',import.meta.url)),href);
  if(href.startsWith('/category/')) assert.ok(getProductCollection(href.split('/').at(-1)));
 }
 assert.equal(new Set(desktopNavigation.map(x=>x.href)).size,desktopNavigation.length);
});
test('brand and catalog search use actual catalog records; finder obeys known budget and audience',()=>{
 assert.ok(getBrands().includes('Dior'));
 assert.ok(searchProducts('sauvage','Dior').length>0);
 assert.ok(searchProducts('','Chanel').every(p=>p.brand==='Chanel'));
 assert.equal(searchProducts('not-a-product').length,0);
 assert.ok(findPerfumes('women','5000000').every(p=>p.audience==='women' && p.price<=5000000 && p.category==='perfume' && !p.isPreviewOnly));
});

import {getArticleExtras} from '../src/features/articles/services/articleContentService.js';
test('editorial product links and FAQs are explicit and unknown slugs remain empty',()=>{
 const gift=getArticleExtras('perfume-gift-guide');
 assert.ok(gift.relatedProducts.length>0);
 assert.ok(gift.relatedProducts.every(p=>p.category==='gift-set'));
 assert.ok(gift.faq.every(item=>item.question && item.answer));
 assert.deepEqual(getArticleExtras('constructor'),{faq:[],relatedProducts:[]});
});
