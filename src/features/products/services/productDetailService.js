import { mockProducts } from "../mocks/products.js";
import { adaptProductDetail, normalizeImages } from "../adapters/productDetailAdapter.js";
import { getProductDetailContent } from "../mocks/productDetails.js";

/**
 * Data-access boundary for the product-detail route.
 * Replace the mock lookup with an API request when the backend is available;
 * keep the normalized product/content shape consumed by the UI unchanged.
 */
export async function getProductDetailBySlug(slug) {
  const product = mockProducts.find((item) => item.slug === slug);

  if (!product) return null;

  return {
    ...adaptProductDetail(product, getProductDetailContent(product)),
    relatedProducts: getRelatedProductsForProduct(product),
  };
}

export function getProductDetailStaticParams() {
  return mockProducts.map((product) => ({ slug: product.slug }));
}

export function getRelatedProductsForProduct(currentProduct, limit = 4) {
  const candidates = mockProducts
    .filter((product) => !product.isPreviewOnly && String(product.id) !== String(currentProduct.id))
    .map((product) => {
      const images = normalizeImages(product);
      const primary = images.find((image) => image.isPrimary) ?? images[0];
      return { ...product, images, image: primary?.url ?? null };
    });
  const relatedIds = currentProduct.relatedProductIds;
  if (Array.isArray(relatedIds) && relatedIds.length > 0) {
    // Preserve the order supplied by the catalog, without substituting unverified images.
    const byId = new Map(candidates.map((product) => [String(product.id), product]));
    return [...new Set(relatedIds.map(String))].map((id) => byId.get(id)).filter(Boolean).slice(0, limit);
  }

  const currentContent = adaptProductDetail(currentProduct, getProductDetailContent(currentProduct)).content;
  const currentAccords = new Set(currentContent.accords.map(({ id }) => id));
  return candidates
    .filter((product) => product.category === currentProduct.category)
    .map((product) => {
      const content = adaptProductDetail(product, getProductDetailContent(product)).content;
      const sharedAccords = content.accords.filter(({ id }) => currentAccords.has(id)).length;
      const sameFamily = Boolean(currentContent.fragranceFamily &&
        content.fragranceFamily === currentContent.fragranceFamily);
      const sameBrand = product.brand === currentProduct.brand;
      return { product, score: (sameFamily ? 4 : 0) + (sameBrand ? 2 : 0) + sharedAccords,
        isRelated: sameFamily || sameBrand || sharedAccords >= 2 };
    })
    .filter(({ isRelated }) => isRelated)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ product }) => product);
}
