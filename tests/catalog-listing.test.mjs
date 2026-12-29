import test from 'node:test';
import assert from 'node:assert/strict';
import { getCatalogListing, readCatalogFilters, catalogFilterParams } from '../src/features/products/services/catalogListing.js';
import { mockProducts } from '../src/features/products/mocks/products.js';
import { desktopNavigation } from '../src/components/site/layout/HeaderPublic/navigationConfig.js';
const products = params => getCatalogListing(mockProducts,params).rows.map(r=>r.product);
test('catalog combines filters without mutating its source',()=>{
 const ids=mockProducts.map(p=>p.id);
 const result=products({brand:'Chanel',type:'perfume',audience:'women',inStock:'1',minPrice:'1'});
 assert.ok(result.length); assert.ok(result.every(p=>p.brand==='Chanel'&&p.category==='perfume'&&p.audience==='women'&&p.stock>0&&p.price>=1));
 assert.deepEqual(mockProducts.map(p=>p.id),ids);
 assert.ok(products({type:'gift-set'}).every(p=>p.category==='gift-set'));
 assert.equal(products({minPrice:'999999999',maxPrice:'1'}).length,0);
});
test('price sorts put unknown prices last in both directions',()=>{
 for(const sort of ['price-asc','price-desc']) {
  const rows=getCatalogListing(mockProducts,{sort}).rows;
  const prices=rows.map(r=>r.pricing.price); const valid=prices.filter(v=>v!=null);
  assert.deepEqual(prices,[...valid,...Array(prices.length-valid.length).fill(null)]);
  assert.deepEqual(valid,[...valid].sort((a,b)=>sort==='price-asc'?a-b:b-a));
 }
});
test('special offer sort and filter use actual offer price',()=>{
 const rows=getCatalogListing(mockProducts,{sort:'offers',discount:'1'}).rows;
 assert.ok(rows.length); assert.ok(rows.every(r=>r.pricing.hasOriginalPriceDiscount));
 assert.ok(rows.every((r,i)=>i===0||rows[i-1].pricing.discountRate>=r.pricing.discountRate));
});
test('editorial sorting prefers existing collection and new badges',()=>{
 assert.equal(products({sort:'best-sellers'})[0].id,1);
 assert.equal(products({sort:'recommended'})[0].id,3);
 assert.ok(products({sort:'newest'})[0].badges.includes('NEW'));
});
test('malformed filter parameters are ignored and active values survive serialization',()=>{
 const filters=readCatalogFilters({sort:['offers'],type:'constructor',minPrice:'-2',maxPrice:'5000000',inStock:'1',brand:'Dior'});
 assert.deepEqual(catalogFilterParams(filters),{brand:'Dior',maxPrice:5000000,inStock:'1'});
 assert.ok(!desktopNavigation.some(item=>item.href==='/brands'));
});
