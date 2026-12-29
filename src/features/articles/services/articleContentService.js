import { getProductCollection } from "../../products/services/productCollectionService.js";

// Only explicit editorial relations; never imply that these are personalized results.
const content = {
  "perfume-gift-guide": {
    collection: "gift-sets",
    faq: [
      { question: "اگر سلیقه گیرنده را ندانم چه کنم؟", answer: "ابتدا درباره رایحه‌های مورد علاقه او سؤال کنید یا در صورت دسترسی نمونه کوچک تهیه کنید." },
      { question: "هنگام خرید ست هدیه چه چیزی را بررسی کنم؟", answer: "محتویات ست، حجم هر محصول و شرایط ارسال را با نیاز گیرنده تطبیق دهید." },
    ],
  },
  "choose-your-perfume": {
    collection: "perfume",
    faq: [
      { question: "آیا رایحه لحظه اول معیار کافی است؟", answer: "خیر؛ بهتر است تغییر رایحه در طول زمان را هم تجربه کنید." },
      { question: "آیا یک خانواده بویایی برای همه مناسب است؟", answer: "خیر؛ سلیقه شخصی، موقعیت استفاده و شدت مورد علاقه شما اهمیت دارند." },
    ],
  },
  "compare-perfumes": { collection: "perfume" },
  "buy-perfume-online": { collection: "perfume" },
};

export function getArticleExtras(slug) {
  const entry = Object.hasOwn(content, slug) ? content[slug] : null;
  return {
    faq: entry?.faq ?? [],
    relatedProducts: entry?.collection ? getProductCollection(entry.collection)?.products ?? [] : [],
  };
}
