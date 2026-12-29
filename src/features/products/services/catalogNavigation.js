import { mockProducts } from "../mocks/products.js";
export function catalogText(value) {
  return typeof value === "string" ? value.slice(0, 150).normalize("NFKC").replace(/ي/g, "ی").replace(/ك/g, "ک").replace(/\u200c/g, " ").trim().toLowerCase() : "";
}
export function getBrands() {
  return [...new Set(mockProducts.map(p => p.brand).filter(Boolean))].sort();
}
export function searchProducts(query, brand = "") {
  const terms = catalogText(query).split(/\s+/).filter(Boolean);
  return mockProducts.filter(p => (!brand || catalogText(p.brand) === catalogText(brand)) && terms.every(term => catalogText([p.name,p.brand,p.shortDescription].filter(Boolean).join(" ")).includes(term)));
}
export function findPerfumes(audience, budget) {
  const limit = Number(budget);
  return mockProducts.filter(p => !p.isPreviewOnly && p.category === "perfume" && (!audience || p.audience === audience) && (!limit || (Number.isFinite(p.price) && p.price <= limit)));
}
