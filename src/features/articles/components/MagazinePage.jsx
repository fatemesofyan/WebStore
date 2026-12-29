import Link from 'next/link';
import SearchBox from '@/components/ui/SearchBox/SearchBox';
import ArticleSection from './ArticleSection';
import ArticleCard from './ArticleCard';
import {getArticles} from '../services/articleService';
import {articleCategories, getMagazine, magazineHref} from '../services/magazineService';
export default function MagazinePage({category='', query='', page=1}) {
  const result=getMagazine({category,q:query,page});
  const filters=Boolean(category || result.query || result.page>1);
  const articles=getArticles();
  const selected=articleCategories.find(c=>c.slug===category);
  return <>
    <header className="mx-auto max-w-7xl px-4 py-8 sm:px-8">
      <h1 className="text-3xl font-bold text-text-primary">{selected?.label ?? 'مجله ممورا'}</h1>
      <p className="mt-3 text-text-secondary">راهنمای شناخت، انتخاب و تجربه رایحه‌ها</p>
      <div className="my-5 max-w-xl"><SearchBox action={magazineHref({category})} defaultValue={result.query} label="جست‌وجوی مقالات" placeholder="موضوع مقاله را جست‌وجو کنید" /></div>
      <nav aria-label="موضوعات مجله" className="flex gap-2 overflow-x-auto pb-2">
        {[{slug:'',label:'همه مقالات'},...articleCategories].map(c=><Link key={c.slug} href={magazineHref({category:c.slug,q:result.query})} aria-current={c.slug===category?'page':undefined} className={`shrink-0 rounded-full border px-4 py-2 text-sm ${c.slug===category?'bg-brand-primary text-text-inverse border-brand-primary':'border-border-default text-text-primary'}`}>{c.label}</Link>)}
      </nav>
    </header>
    {!filters && <>
      <section className="mx-auto max-w-7xl px-4 pb-6 sm:px-8"><h2 className="mb-4 text-xl font-bold">مقاله ویژه</h2><div className="max-w-2xl"><ArticleCard article={articles[0]} imageSizes="(max-width: 640px) 100vw, 640px" /></div></section>
      <ArticleSection articles={articles.slice(0,4)} title="پیشنهاد سردبیر" description="منتخب راهنماهای ممورا" sectionId="editor-picks" layout="carousel" />
    </>}
    <ArticleSection articles={result.articles} title={filters?'نتایج مقالات':'مقالات مجله'} description={`${result.total.toLocaleString('fa-IR')} مقاله`} sectionId="magazine-results" />
    {!result.total && <p className="pb-10 text-center text-text-secondary">در این موضوع یا جست‌وجو هنوز مقاله‌ای موجود نیست.</p>}
    {result.pageCount>1 && <nav aria-label="صفحه‌بندی مقالات" className="mb-8 flex justify-center gap-2">{Array.from({length:result.pageCount},(_,i)=>i+1).map(n=><Link key={n} aria-current={n===result.page?'page':undefined} href={magazineHref({category,q:result.query,page:n})} className={`grid size-11 place-items-center rounded-lg border border-border-default ${n===result.page?'bg-brand-primary text-text-inverse':''}`}>{n.toLocaleString('fa-IR')}</Link>)}</nav>}
  </>;
}
