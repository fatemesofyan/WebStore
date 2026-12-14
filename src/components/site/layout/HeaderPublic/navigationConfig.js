import { ROUTES } from "@/config/routes";

export const mobileTabs = [
  { label: "خانه", icon: "home", href: ROUTES.HOME },
  { label: "دسته‌بندی", icon: "grid", action: "categories" },
  { label: "سبد خرید", icon: "bag", href: ROUTES.CART },
  { label: "حساب من", icon: "user", href: ROUTES.ACCOUNT },
];
