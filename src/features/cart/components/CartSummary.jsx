import Link from "next/link";
import { FiLock } from "react-icons/fi";
import Button from "@/components/ui/Button/Button";
import { ROUTES } from "@/config/routes";
import { authHref } from "@/features/auth/utils/returnTo";

const money = amount => `${amount.toLocaleString("fa-IR")} تومان`;
export default function CartSummary({ summary, guest }) {
  return <aside aria-labelledby="cart-summary-title" className="h-fit space-y-4 rounded-2xl border border-border-default bg-surface-card p-4 sm:p-6 lg:sticky lg:top-32">
    <h2 id="cart-summary-title" className="text-lg font-semibold">خلاصه سفارش</h2>
    <dl className="space-y-3 text-sm">
      <div className="flex flex-wrap justify-between gap-2"><dt className="text-text-secondary">قیمت کالاها ({summary.count.toLocaleString("fa-IR")})</dt><dd className="font-medium tabular-nums">{money(summary.total + summary.discount)}</dd></div>
      {summary.discount > 0 && <div className="flex flex-wrap justify-between gap-2 text-status-success"><dt>سود شما از خرید</dt><dd className="font-medium tabular-nums">{money(summary.discount)}</dd></div>}
      <div className="flex flex-wrap justify-between gap-2"><dt className="text-text-secondary">هزینه ارسال</dt><dd className="text-xs">هنوز محاسبه نشده</dd></div>
      <div className="flex flex-wrap justify-between gap-2 border-t border-border-default pt-4"><dt className="font-semibold">جمع کالاها</dt><dd data-cart-total className="text-lg font-bold tabular-nums text-brand-ink">{money(summary.total)}</dd></div>
    </dl>
    {guest && <Button as={Link} href={authHref(ROUTES.AUTH.LOGIN, ROUTES.CART)} variant="outline" className="w-full">ورود و ثبت‌نام</Button>}
    <Button disabled className="w-full" aria-describedby="checkout-note"><FiLock aria-hidden="true" size={17} /> ادامه فرایند خرید</Button>
    <p id="checkout-note" className="text-xs leading-6 text-text-secondary">سبد خرید آزمایشی است؛ ثبت سفارش، هزینه ارسال و پرداخت پس از اتصال به سرویس فروش فعال می‌شوند.</p>
  </aside>;
}
