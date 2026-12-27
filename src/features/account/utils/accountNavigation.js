import { ROUTES } from "../../../config/routes.js";

export const accountLinks = Object.freeze([
  { href: ROUTES.ACCOUNT, label: "حساب کاربری", icon: "home" },
  { href: ROUTES.ACCOUNT_ORDERS, label: "سفارش‌های من", icon: "orders" },
  { href: ROUTES.FAVORITES, label: "علاقه‌مندی‌ها", icon: "heart" },
  { href: ROUTES.ACCOUNT_ADDRESSES, label: "آدرس‌های من", icon: "address" },
  { href: ROUTES.ACCOUNT_PROFILE, label: "اطلاعات شخصی", icon: "user" },
]);
