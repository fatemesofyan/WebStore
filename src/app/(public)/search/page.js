import CatalogListing from "@/features/products/components/CatalogListing/CatalogListing";
import SearchBox from "@/components/ui/SearchBox/SearchBox";
import { searchProducts } from "@/features/products/services/catalogNavigation";
export const metadata = {title: "جست‌وجوی محصولات", robots: {index:false}};
export default async function SearchPage({searchParams}) {
  const params = await searchParams;
  const query = typeof params.q === "string" ? params.q.slice(0,150) : "";
  return <><div className="mx-auto max-w-xl px-4 py-6"><SearchBox action="/search" defaultValue={query} label="جست‌وجوی محصولات" /></div><CatalogListing title="نتایج جست‌وجو" description={query || "محصولات ممورا"} products={searchProducts(query)} action="/search" scope={query?{q:query}:{}} searchParams={params}/></>;
}
