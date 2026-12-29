import MagazinePage from '@/features/articles/components/MagazinePage';
export const metadata = { title: 'مجله ممورا', description: 'راهنمای انتخاب عطر، شناخت رایحه و خرید هدیه' };
export default async function BlogPage({searchParams}) {
  const {q,page}=await searchParams;
  return <MagazinePage query={q} page={page}/>;
}
