import { mockProducts } from "../mocks/products.js";
import { normalizeSearchQuery, normalizeSearchText, searchTerms, matchesSearch } from "../../../lib/searchText.js";

export const catalogText = normalizeSearchQuery;

export function getBrands() {
  return [...new Set(mockProducts.map(product => product.brand).filter(Boolean))].sort();
}

export function searchProducts(query, brand = "") {
  const terms = searchTerms(query);
  const normalizedBrand = normalizeSearchQuery(brand);
  return mockProducts.filter(product =>
    (!normalizedBrand || normalizeSearchText(product.brand) === normalizedBrand) &&
    matchesSearch([product.name, product.brand, product.shortDescription], terms)
  );
}

export function findPerfumes(audience, budget) {
  const limit = Number(budget);
  return mockProducts.filter(product =>
    !product.isPreviewOnly && product.category === "perfume" &&
    (!audience || product.audience === audience) &&
    (!limit || (Number.isFinite(product.price) && product.price <= limit))
  );
}
