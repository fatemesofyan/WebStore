import { mockProducts } from "../mocks/products";
import { getProductDetailContent } from "../mocks/productDetails";

/**
 * Data-access boundary for the product-detail route.
 * Replace the mock lookup with an API request when the backend is available;
 * keep the normalized product/content shape consumed by the UI unchanged.
 */
export async function getProductDetailBySlug(slug) {
  const product = mockProducts.find((item) => item.slug === slug);

  if (!product) return null;

  return {
    product,
    content: getProductDetailContent(product),
  };
}

export function getProductDetailStaticParams() {
  return mockProducts.map((product) => ({ slug: product.slug }));
}

export function getRelatedProductsForProduct(currentProduct, limit = 4) {
  if (Array.isArray(currentProduct.relatedProductIds) && currentProduct.relatedProductIds.length > 0) {
    const relatedIds = new Set(currentProduct.relatedProductIds);

    return mockProducts
      .filter(
        (product) =>
          product.id !== currentProduct.id &&
          relatedIds.has(product.id) &&
          Array.isArray(product.images) &&
          product.images.length > 0,
      )
      .slice(0, limit);
  }

  return mockProducts
    .filter(
      (product) =>
        product.id !== currentProduct.id &&
        Array.isArray(product.images) &&
        product.images.length > 0,
    )
    .map((product) => ({
      product,
      score:
        (product.brand === currentProduct.brand ? 2 : 0) +
        (product.category === currentProduct.category ? 1 : 0),
    }))
    .filter(({ score }) => score > 0)
    .sort((first, second) => second.score - first.score)
    .slice(0, limit)
    .map(({ product }) => product);
}
