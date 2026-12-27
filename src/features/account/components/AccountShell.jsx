"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { ROUTES } from "@/config/routes";
import { useAuth } from "@/context/AuthContext";
import { FiArrowRight, FiUser } from "react-icons/fi";
import AccountLinks from "./AccountLinks";
import LogoutButton from "./LogoutButton";

export default function AccountShell({ children }) {
  const { user, demoMode } = useAuth();
  const pathname = usePathname();
  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:py-10">
      {demoMode && <p className="mb-5 rounded-xl border border-border-default bg-brand-primary-soft p-3 text-sm leading-6 text-brand-ink">حساب آزمایشی — اطلاعات نمونه وارد کنید. تغییرات حساب با بارگذاری مجدد صفحه از بین می‌روند.</p>}
      <div className="grid items-start gap-5 lg:grid-cols-[17rem_minmax(0,1fr)]">
        <aside className="hidden min-w-0 rounded-2xl border border-border-default bg-surface-card p-4 lg:block">
          <div className="mb-3 flex items-center gap-3 border-b border-border-default pb-4">
            <span className="grid size-12 shrink-0 place-items-center rounded-full bg-brand-primary-soft text-brand-ink"><FiUser size={24} aria-hidden="true" /></span>
            <div className="min-w-0"><p className="break-words font-semibold">{user.firstName} {user.lastName}</p><p className="text-xs text-text-secondary">حساب مشتری</p></div>
          </div>
          <AccountLinks pathname={pathname} />
          <div className="mt-3 border-t border-border-default pt-3"><LogoutButton /></div>
        </aside>
        <div className="min-w-0 rounded-2xl border border-border-default bg-surface-card p-4 sm:p-6 lg:p-8">
          {pathname !== ROUTES.ACCOUNT && <Link href={ROUTES.ACCOUNT} className="mb-4 inline-flex min-h-11 items-center gap-2 text-sm text-brand-ink focus-visible:outline-2 focus-visible:outline-border-focus lg:hidden"><FiArrowRight aria-hidden="true" /> بازگشت به حساب کاربری</Link>}
          {children}
        </div>
      </div>
    </div>
  );
}
