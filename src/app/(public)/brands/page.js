import Link from "next/link";
import { getBrands } from "@/features/products/services/catalogNavigation";
export const metadata = {title: "برندهای ممورا"};
export default function BrandsPage() {
  return <section className="mx-auto max-w-7xl px-4 py-10"><h1 className="mb-6 text-2xl font-bold">برندهای ممورا</h1><div className="grid grid-cols-2 gap-4 sm:grid-cols-4">{getBrands().map(brand => <Link key={brand} href={`/search?brand=${encodeURIComponent(brand)}`} className="rounded-xl border border-border-default bg-surface-card p-6 text-center hover:border-brand-primary">{brand}</Link>)}</div></section>;
}
