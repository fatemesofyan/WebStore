import { ProductSection } from "@/features/products";
import { getProductCollection } from "@/features/products/services/productCollectionService";

async function resolveCollection(searchParams) {
  const { collection, category } = await searchParams;
  return getProductCollection(collection ?? (category === "gift-sets" ? category : null));
}

export async function generateMetadata({ searchParams }) {
  const collection = await resolveCollection(searchParams);
  return {
    title: collection?.title ?? "محصولات ممورا",
    description: collection?.description ?? "مشاهده مجموعه عطرها و محصولات ممورا",
  };
}

export default async function ProductsPage({ searchParams }) {
  const collection = await resolveCollection(searchParams);
  return collection
    ? <ProductSection headingAs="h1" collectionKey={collection.key} title={collection.title} description={collection.description} products={collection.products} />
    : <ProductSection headingAs="h1" />;
}
