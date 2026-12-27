import Link from "next/link";
import Button from "@/components/ui/Button/Button";
import { ROUTES } from "@/config/routes";

export function ShoppingPageState({ unavailable, ready, empty, Icon, title, description }) {
  if (!ready) return <p role="status" className="rounded-2xl border border-border-default bg-surface-card p-6 text-center text-text-secondary">{unavailable ? "وضعیت حساب قابل بررسی نیست. لطفاً صفحه را دوباره بارگذاری کنید." : "در حال آماده‌سازی..."}</p>;
  if (!empty) return null;
  return <div className="flex flex-col items-center gap-4 rounded-2xl border border-border-default bg-surface-card px-4 py-12 text-center sm:py-16">
    <span className="grid size-16 place-items-center rounded-full bg-brand-primary-soft text-brand-ink"><Icon size={28} aria-hidden="true" /></span>
    <h2 className="text-lg font-semibold text-text-primary">{title}</h2>
    <p className="max-w-md text-sm leading-7 text-text-secondary">{description}</p>
    <Button as={Link} href={ROUTES.PRODUCTS}>مشاهده محصولات</Button>
  </div>;
}

export function StorageNotice({ persistent }) {
  return persistent ? null : <p role="status" className="mb-4 rounded-lg bg-status-warning-soft p-3 text-sm text-status-warning">ذخیره در مرورگر در دسترس نیست؛ تغییرات ممکن است پس از بارگذاری مجدد از بین بروند.</p>;
}
