import { notFound } from "next/navigation";
import CatalogListing from "@/features/products/components/CatalogListing/CatalogListing";
import { getProductCollection } from "@/features/products/services/productCollectionService";
const categories = ["women", "men", "unisex", "gift-sets"];
export function generateStaticParams() { return categories.map(slug => ({slug})); }
export default async function CategoryPage({params,searchParams}) {
  const {slug} = await params;
  if (!categories.includes(slug)) notFound();
  const collection = getProductCollection(slug);
  return <CatalogListing collectionKey={collection.key} title={collection.title} description={collection.description} products={collection.products} action={`/category/${slug}`} searchParams={await searchParams}/>;
}
