import { mockProducts } from "../mocks/products.js";
import getProductPricing from "../utils/getProductPricing.js";

// Editorial demo selections, not actual sales statistics or personalized recommendations.
// Replace with the corresponding catalog collections returned by the backend.
const collectionDefinitions = {
  offers: {
    title: "شگفت‌انگیزهای ممورا",
    description: "محصولات دارای تخفیف در مجموعه ممورا",
    discounted: true,
  },
  women: {
    title: "عطر زنانه",
    description: "مجموعه رایحه‌های زنانه ممورا",
    category: "perfume",
    audience: "women",
  },
  men: {
    title: "عطر مردانه",
    description: "مجموعه رایحه‌های مردانه ممورا",
    category: "perfume",
    audience: "men",
  },
  unisex: { title: "عطر یونیسکس", description: "رایحه‌های یونیسکس ممورا", category: "perfume", audience: "unisex" },
  perfume: {
    title: "خرید عطر",
    description: "مجموعه عطرهای ممورا",
    category: "perfume",
  },
  "best-sellers": {
    title: "محصولات پرفروش",
    description: "انتخاب‌های محبوب در مجموعه ممورا",
    ids: [1, 2, 4, 3],
  },
  recommended: {
    title: "محصولات پیشنهادی",
    description: "رایحه‌هایی برای کشف و تجربه",
    ids: [3, 4, 7, 2],
  },
  "gift-sets": {
    title: "ست‌های هدیه",
    description: "هدیه‌ای خوش‌بو برای لحظه‌های خاص",
    category: "gift-set",
  },
};

export function getProductCollection(key) {
  if (typeof key !== "string" || !Object.hasOwn(collectionDefinitions, key)) return null;
  const { title, description, ids, category, audience, discounted } = collectionDefinitions[key];
  const available = mockProducts.filter(product => !product.isPreviewOnly);
  const products = ids
    ? ids.map(id => available.find(product => product.id === id)).filter(Boolean)
    : available.filter(product =>
      (!category || product.category === category) &&
      (!audience || product.audience === audience) &&
      (!discounted || (product.stock > 0 && getProductPricing(product).hasOriginalPriceDiscount))
    );
  return { key, title, description, products };
}
