import { mockProducts } from '../mocks/products.js';
import getProductPricing from '../utils/getProductPricing.js';
import { getProductCollection } from './productCollectionService.js';
import { catalogText } from './catalogNavigation.js';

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
  const brands = [...new Set(products.map(p=>p.brand).filter(Boolean))].sort();
  const rows = products.map(product => ({ product, pricing: getProductPricing(product) }));
  const visible = rows.filter(({product:p, pricing}) =>
    (!filters.brand || catalogText(p.brand) === catalogText(filters.brand)) &&
    (!filters.type || p.category === filters.type) && (!filters.audience || p.audience === filters.audience) &&
    (filters.minPrice == null || (pricing.price != null && pricing.price >= filters.minPrice)) &&
    (filters.maxPrice == null || (pricing.price != null && pricing.price <= filters.maxPrice)) &&
    (!filters.inStock || (p.stock > 0 && pricing.price != null)) && (!filters.discount || pricing.hasOriginalPriceDiscount));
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
  return {filters, brands, rows: visible};
}
