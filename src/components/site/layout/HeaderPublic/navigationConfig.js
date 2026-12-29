import { ROUTES } from "../../../../config/routes.js";

export const desktopNavigation = [
  { label: "خانه", href: ROUTES.HOME },
  { label: "محصولات", href: ROUTES.PRODUCTS },
  { label: "عطر زنانه", href: ROUTES.CATEGORY.WOMEN },
  { label: "عطر مردانه", href: ROUTES.CATEGORY.MEN },
  { label: "عطر یونیسکس", href: ROUTES.CATEGORY.DETAIL("unisex") },
  { label: "ست‌های هدیه", href: ROUTES.CATEGORY.DETAIL("gift-sets") },
  { label: "پیدا کردن عطر", href: ROUTES.PERFUME_FINDER },
  { label: "مجله ممورا", href: ROUTES.BLOG },
];

export const mobileTabs = [
  { label: "خانه", icon: "home", href: ROUTES.HOME },
  { label: "دسته‌بندی", icon: "grid", action: "categories" },
  { label: "سبد خرید", icon: "bag", href: ROUTES.CART },
  { label: "حساب من", icon: "user", href: ROUTES.ACCOUNT },
];
