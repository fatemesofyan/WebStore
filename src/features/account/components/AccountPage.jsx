"use client";

import Link from "next/link";
import { FiPackage, FiMapPin, FiUser, FiHeart } from "react-icons/fi";
import { ROUTES } from "@/config/routes";
import { useAuth } from "@/context/AuthContext";
import LogoutButton from "./LogoutButton";

const cards = [
  { href: ROUTES.ACCOUNT_ORDERS, title: "سفارش‌های من", description: "پیگیری و مشاهده سفارش‌ها", Icon: FiPackage },
  { href: ROUTES.ACCOUNT_ADDRESSES, title: "آدرس‌های من", description: "مدیریت نشانی‌های ارسال", Icon: FiMapPin },
  { href: ROUTES.ACCOUNT_PROFILE, title: "اطلاعات شخصی", description: "مشاهده و مدیریت اطلاعات حساب", Icon: FiUser },
  { href: ROUTES.FAVORITES, title: "علاقه‌مندی‌ها", description: "مشاهده محصولات مورد علاقه", Icon: FiHeart },
];
export default function AccountPage() {
  const { user } = useAuth();
  return <>
    <h1 className="text-xl font-semibold text-text-primary sm:text-2xl">حساب کاربری من</h1>
    <p className="mt-2 break-words text-sm leading-7 text-text-secondary">{user.firstName} عزیز، به ممورا خوش آمدید.</p>
    <div className="mt-6 grid gap-3 sm:grid-cols-2">
      {cards.map(({ href, title, description, Icon }) => <Link key={href} href={href} className="flex min-w-0 items-center gap-3 rounded-xl border border-border-default p-4 hover:bg-surface-hover focus-visible:outline-2 focus-visible:outline-border-focus">
        <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-brand-primary-soft text-brand-ink"><Icon size={22} aria-hidden="true" /></span>
        <span className="min-w-0"><span className="block font-semibold">{title}</span><span className="mt-1 block text-xs leading-5 text-text-secondary">{description}</span></span>
      </Link>)}
    </div>
    <div className="mt-6 border-t border-border-default pt-3 lg:hidden"><LogoutButton /></div>
  </>;
}
