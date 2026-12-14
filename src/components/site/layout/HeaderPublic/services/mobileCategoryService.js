import { ROUTES } from "../../../../../config/routes.js";

// Mock source; replace only this source with the public catalog API.
const mockCategories = [
  { id: "women", name: "عطر زنانه", slug: "women", displayOrder: 1 },
  { id: "men", name: "عطر مردانه", slug: "men", displayOrder: 2 },
  { id: "unisex", name: "عطر یونیسکس", slug: "unisex", displayOrder: 3 },
  { id: "gift-sets", name: "ست هدیه", slug: "gift-sets", displayOrder: 5 },
];

export function toMobileCategoryLinks(categories) {
  const seen = new Set();
  const links = (Array.isArray(categories) ? categories : [])
    .filter((item) => {
      if (!item || item.active === false || item.id == null ||
        typeof item.slug !== "string" || !item.slug.trim() ||
        typeof item.name !== "string" || !item.name.trim()) return false;
      const id = String(item.id);
      if (seen.has(id)) return false;
      seen.add(id);
      return true;
    })
    .map((item) => ({
      id: `category-${item.id}`,
      label: item.name,
      href: ROUTES.CATEGORY.DETAIL(item.slug),
      order: Number.isFinite(item.displayOrder) ? item.displayOrder : 100,
    }));
  // Brands is navigation, not a catalog category.
  links.push({ id: "nav-brands", label: "برندها", href: ROUTES.BRANDS, order: 4 });
  return links.sort((a, b) => a.order - b.order);
}

export async function getMobileCategories() {
  return toMobileCategoryLinks(mockCategories);
}
