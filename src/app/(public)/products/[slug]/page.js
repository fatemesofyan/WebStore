import { notFound } from "next/navigation";
import ProductDetail from "@/features/products/components/ProductDetail/ProductDetail";
import { mockProducts } from "@/features/products/mocks/products";
import { getProductDetailContent } from "@/features/products/mocks/productDetails";

export const dynamicParams = false;

export function generateStaticParams() {
  return mockProducts.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = mockProducts.find((item) => item.slug === slug);

  if (!product) {
    return { title: "محصول پیدا نشد" };
  }

  const content = getProductDetailContent(product);

  return {
    title: content.displayName,
    description: content.tagline ?? product.shortDescription,
  };
}

export default async function ProductDetailPage({ params }) {
  const { slug } = await params;
  const product = mockProducts.find((item) => item.slug === slug);

  if (!product) notFound();

  const content = getProductDetailContent(product);

  return <ProductDetail product={product} content={content} />;
}
