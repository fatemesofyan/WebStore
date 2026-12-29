import { ProductSection } from "@/features/products";
import { findPerfumes } from "@/features/products/services/catalogNavigation";
export const metadata = {title: "پیدا کردن عطر"};
export default async function PerfumeFinderPage({searchParams}) {
  const {audience,budget} = await searchParams;
  const selected = ["women","men","unisex"].includes(audience) ? audience : "";
  const max = ["3000000","5000000","10000000"].includes(budget) ? budget : "";
  const products = findPerfumes(selected,max);
  return <><section className="mx-auto max-w-2xl px-4 py-10"><h1 className="text-3xl font-bold">پیدا کردن عطر</h1><p className="my-4 text-text-secondary">با انتخاب دسته عطر و بودجه، محصولات آزمایشی متناسب را مرور کنید.</p><form action="/perfumeFinder" className="grid gap-4 rounded-2xl border border-border-default bg-surface-card p-5"><label>دسته عطر<select name="audience" defaultValue={selected} className="mt-2 block w-full rounded-lg border border-border-default p-3"><option value="">همه</option><option value="women">زنانه</option><option value="men">مردانه</option><option value="unisex">یونیسکس</option></select></label><label>حداکثر بودجه (تومان)<select name="budget" defaultValue={max} className="mt-2 block w-full rounded-lg border border-border-default p-3"><option value="">بدون محدودیت</option><option value="3000000">۳ میلیون</option><option value="5000000">۵ میلیون</option><option value="10000000">۱۰ میلیون</option></select></label><button className="rounded-lg bg-brand-primary p-3 text-text-inverse">نمایش پیشنهادها</button></form></section><ProductSection title="رایحه‌های متناسب" products={products}/>{!products.length && <p className="py-8 text-center">گزینه‌ای با این معیارها موجود نیست.</p>}</>;
}
