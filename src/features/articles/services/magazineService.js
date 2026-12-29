import { getArticles } from './articleService.js';
import { normalizeSearchQuery, matchesSearch } from '../../../lib/searchText.js';
export const articleCategories = [
  {slug:'buying-guide', label:'راهنمای خرید'},
  {slug:'fragrance', label:'دانش رایحه'},
  {slug:'care', label:'استفاده و نگهداری'},
  {slug:'lifestyle', label:'عطر و سبک زندگی'},
  {slug:'reviews', label:'معرفی و بررسی عطر'},
  {slug:'brands', label:'برندشناسی'},
  {slug:'gifts', label:'راهنمای هدیه'},
  {slug:'news', label:'اخبار و ترندها'},
];
export function articleCategory(article) {
  return articleCategories.find(c=>c.label===article.category) ?? articleCategories[0];
}
export function magazineHref({category='',q='',page=1}={}) {
  const params=new URLSearchParams();
  if(q) params.set('q',q);
  if(page>1) params.set('page',String(page));
  return `/blog${category ? `/category/${encodeURIComponent(category)}` : ''}${params.size ? `?${params}` : ''}`;
}
export function getMagazine({category='',q='',page=1}={}) {
  const query = normalizeSearchQuery(q);
  const terms = query.split(/\s+/u).filter(Boolean);
  const articles = getArticles().filter(article =>
    (!category || articleCategory(article).slug === category) &&
    matchesSearch([article.title, article.excerpt, article.category], terms)
  );
  const pageSize=6;
  const pageCount=Math.max(1,Math.ceil(articles.length/pageSize));
  const n=Number(page);
  const current=Number.isSafeInteger(n) && n>0 ? Math.min(n,pageCount) : 1;
  return {articles:articles.slice((current-1)*pageSize,current*pageSize), total:articles.length,page:current,pageCount,query};
}
