import CatalogListing from "@/features/products/components/CatalogListing/CatalogListing";
import { getProductCollection } from "@/features/products/services/productCollectionService";

async function resolveCollection(searchParams) {
  const { collection, category } = await searchParams;
  return getProductCollection(collection ?? category);
}

export async function generateMetadata({ searchParams }) {
  const collection = await resolveCollection(searchParams);
  return { title: collection?.title ?? "محصولات ممورا", description: collection?.description ?? "مشاهده مجموعه عطرها و محصولات ممورا" };
}

export default async function ProductsPage({ searchParams }) {
  const params = await searchParams;
  const collection = await resolveCollection(params);
  return <CatalogListing products={collection?.products} title={collection?.title} description={collection?.description} collectionKey={collection?.key} scope={collection ? {collection:collection.key} : {}} searchParams={params}/>;
}
