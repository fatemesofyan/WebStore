import { mockProducts } from "../../products/mocks/products.js";

const catalog = new Map(mockProducts.map(product => [String(product.id), product]));
export function normalizeFavorites(input) {
  return [...new Set((Array.isArray(input) ? input : []).filter(id => typeof id === "string" || typeof id === "number").map(String))]
    .filter(id => catalog.has(id));
}
export function toggleFavorite(favorites, productId) {
  if (typeof productId !== "string" && !Number.isSafeInteger(productId)) return favorites;
  const id = String(productId);
  if (!catalog.has(id)) return favorites;
  return favorites.includes(id) ? favorites.filter(item => item !== id) : [...favorites, id];
}
export function getFavoriteProducts(favorites) {
  return normalizeFavorites(favorites).map(id => catalog.get(id));
}
