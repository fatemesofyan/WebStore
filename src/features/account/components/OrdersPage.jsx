"use client";

import Link from "next/link";
import { FiPackage } from "react-icons/fi";
import { ROUTES } from "@/config/routes";
import Button from "@/components/ui/Button/Button";
import { useAuth } from "@/context/AuthContext";

export default function OrdersPage() {
  const { demoMode } = useAuth();
  return <>
    <h1 className="text-xl font-semibold sm:text-2xl">سفارش‌های من</h1>
    <div className="mt-6 flex flex-col items-center gap-4 rounded-xl border border-border-default bg-surface-page px-4 py-12 text-center">
      <FiPackage size={36} className="text-brand-ink" aria-hidden="true" />
      <p className="font-semibold">{demoMode ? "هنوز سفارش آزمایشی ثبت نشده است." : "سرویس سفارش‌ها هنوز متصل نیست."}</p>
      <p className="text-sm text-text-secondary">{demoMode ? "این حساب سفارش واقعی ندارد." : "پس از اتصال سرویس، وضعیت و جزئیات سفارش‌ها نمایش داده می‌شود."}</p>
      <Button as={Link} href={ROUTES.PRODUCTS} variant="outline">مشاهده محصولات</Button>
    </div>
  </>;
}
