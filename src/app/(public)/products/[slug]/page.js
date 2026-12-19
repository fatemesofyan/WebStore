import { notFound } from "next/navigation";
import ProductDetail from "@/features/products/components/ProductDetail/ProductDetail";
import {
  getProductDetailBySlug,
  getProductDetailStaticParams,
} from "@/features/products/services/productDetailService";
import { ROUTES } from "@/config/routes";


export function generateStaticParams() {
  return getProductDetailStaticParams();
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const productDetail = await getProductDetailBySlug(slug);

  if (!productDetail) {
    return { title: "محصول پیدا نشد" };
  }

  const { product, content } = productDetail;
  const description = content.description || content.tagline || product.shortDescription;
  const primaryImage = Array.isArray(product.images)
    ? product.images.find((image) => image.isPrimary) ?? product.images[0]
    : null;

  return {
    title: content.displayName,
    description,
    ...(product.isPreviewOnly ? { robots: { index: false, follow: true } } : {}),
    alternates: {
      canonical: ROUTES.PRODUCT_DETAIL(product.slug),
    },
    openGraph: {
      title: content.displayName,
      description,
      ...(primaryImage?.url && !primaryImage.isIllustration ? { images: [primaryImage.url] } : {}),
      type: "website",
    },
  };
}

export default async function ProductDetailPage({ params }) {
  const { slug } = await params;
  const productDetail = await getProductDetailBySlug(slug);

  if (!productDetail) notFound();

  return (
    <div className="w-full bg-surface-card">
      <ProductDetail {...productDetail} />
    </div>
  );
}
