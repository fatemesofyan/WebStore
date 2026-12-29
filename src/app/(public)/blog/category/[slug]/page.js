import {notFound} from 'next/navigation';
import MagazinePage from '@/features/articles/components/MagazinePage';
import {articleCategories} from '@/features/articles/services/magazineService';
export function generateStaticParams(){return articleCategories.map(({slug})=>({slug}));}
export default async function BlogCategoryPage({params,searchParams}) {
  const {slug}=await params;
  const {q,page}=await searchParams;
  if(!articleCategories.some(c=>c.slug===slug)) notFound();
  return <MagazinePage category={slug} query={q} page={page}/>;
}
