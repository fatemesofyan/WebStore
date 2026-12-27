import { ROUTES } from "../../../../config/routes.js";

export const footerNavigation = [
  {
    title: "لینک‌های مرتبط",
    links: [
      { label: "شگفت‌انگیزها", href: ROUTES.PRODUCT_COLLECTION("offers") },
      { label: "عطر زنانه", href: ROUTES.PRODUCT_COLLECTION("women") },
      { label: "عطر مردانه", href: ROUTES.PRODUCT_COLLECTION("men") },
      { label: "ست هدیه", href: ROUTES.PRODUCT_COLLECTION("gift-sets") },
      { label: "خرید عطر", href: ROUTES.PRODUCT_COLLECTION("perfume") },
      { label: "مجله ممورا", href: ROUTES.BLOG },
    ],
  },
  {
    title: "ارتباط با ممورا",
    links: [
      { label: "شرایط و قوانین استفاده از فروشگاه", href: ROUTES.HELP.POLICY },
      { label: "درباره ما", href: ROUTES.ABOUT },
      { label: "تماس با ما", href: ROUTES.CONTACT },
    ],
  },
  {
    title: "خرید از ممورا",
    links: [
      { label: "رویه‌های بازگرداندن کالا", href: ROUTES.HELP.RETURNS },
      { label: "رویه‌های ارسال سفارش", href: ROUTES.HELP.SHIPPING },
      { label: "گارانتی اصالت و سلامت فیزیکی", href: ROUTES.HELP.AUTHENTICITY },
      { label: "روش‌های پرداخت", href: ROUTES.HELP.PAYMENT },
    ],
  },
];
