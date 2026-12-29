import { mockProducts } from '../mocks/products.js';
import getProductPricing from '../utils/getProductPricing.js';
import { getProductCollection } from './productCollectionService.js';
import { normalizeSearchQuery, normalizeSearchText } from '../../../lib/searchText.js';

export const sortOptions = [
  ['default', 'پیش‌فرض'], ['best-sellers', 'پرفروش‌ترین'],
  ['price-asc', 'ارزان‌ترین'], ['price-desc', 'گران‌ترین'],
  ['newest', 'جدیدترین'], ['offers', 'پیشنهاد ویژه'],
  ['recommended', 'پیشنهاد ممورا'], ['rating', 'بالاترین امتیاز'],
];
export const typeOptions = [['perfume','عطر و ادکلن'], ['gift-set','ست هدیه'], ['sample','سمپل عطر']];
export const audienceOptions = [['women','زنانه'], ['men','مردانه'], ['unisex','یونیسکس']];
const text = value => typeof value === 'string' ? value.slice(0,150).trim() : '';
const choice = (value, options) => options.some(([key]) => key === value) ? value : '';
const money = value => /^\d{1,15}$/.test(text(value)) && Number.isSafeInteger(Number(value)) ? Number(value) : null;
export function readCatalogFilters(params = {}) {
  const min = money(params.minPrice), max = money(params.maxPrice);
  return { brand: text(params.brand), type: choice(params.type,typeOptions), audience: choice(params.audience,audienceOptions),
    minPrice: min, maxPrice: max, inStock: params.inStock === '1', discount: params.discount === '1',
    sort: choice(params.sort,sortOptions) || 'default' };
}
export function catalogFilterParams(filters) {
  return Object.fromEntries(Object.entries({ ...filters, inStock: filters.inStock ? '1' : '', discount: filters.discount ? '1' : '', sort: filters.sort === 'default' ? '' : filters.sort }).filter(([,v]) => v !== '' && v != null));
}
export function getCatalogListing(products = mockProducts, params = {}) {
  const filters = readCatalogFilters(params);
  const brands = new Set();
  const brand = normalizeSearchQuery(filters.brand);
  const visible = [];
  for (const product of products) {
    if (product.brand) brands.add(product.brand);
    if (brand && normalizeSearchText(product.brand) !== brand) continue;
    if (filters.type && product.category !== filters.type) continue;
    if (filters.audience && product.audience !== filters.audience) continue;
    if (filters.inStock && !(product.stock > 0)) continue;

    const pricing = getProductPricing(product);
    const { price, hasOriginalPriceDiscount } = pricing;
    if (filters.minPrice != null && (price == null || price < filters.minPrice)) continue;
    if (filters.maxPrice != null && (price == null || price > filters.maxPrice)) continue;
    if (filters.inStock && price == null) continue;
    if (filters.discount && !hasOriginalPriceDiscount) continue;
    visible.push({ product, pricing });
  }
  const rank = key => new Map((getProductCollection(key)?.products ?? []).map((p,i)=>[p.id,i]));
  const sort = filters.sort;
  if (sort === 'price-asc' || sort === 'price-desc') visible.sort((a,b) => {
    if (a.pricing.price == null) return b.pricing.price == null ? 0 : 1;
    if (b.pricing.price == null) return -1;
    return (a.pricing.price-b.pricing.price)*(sort==='price-asc'?1:-1);
  });
  else if (sort === 'best-sellers' || sort === 'recommended') {
    const ranks = rank(sort);
    visible.sort((a,b)=>(ranks.get(a.product.id)??ranks.size)-(ranks.get(b.product.id)??ranks.size));
  } else if (sort === 'newest') visible.sort((a,b)=>Number(b.product.badges?.includes('NEW')??false)-Number(a.product.badges?.includes('NEW')??false));
  else if (sort === 'offers') visible.sort((a,b)=>b.pricing.discountRate-a.pricing.discountRate);
  else if (sort === 'rating') visible.sort((a,b)=>(b.product.rating??-1)-(a.product.rating??-1));
  return { filters, brands: [...brands].sort(), rows: visible };
}
