import Link from "next/link";
import { ROUTES } from "@/config/routes";
import { RegisterForm } from "@/features/auth";
import AuthEntry from "@/features/auth/components/AuthEntry";
import { authHref } from "@/features/auth/utils/returnTo";

export const metadata = { title: "ثبت‌نام", robots: { index: false, follow: false } };

export default async function RegisterPage({ searchParams }) {
  const params = await searchParams;
  const returnTo = typeof params?.returnTo === "string" ? params.returnTo : undefined;
  return (
    <AuthEntry returnTo={returnTo}>
      <div className="mb-3 text-center">
        <h1 className="text-xl font-bold text-text-primary sm:text-2xl">ایجاد حساب کاربری</h1>
        <p className="mt-1 text-sm leading-6 text-text-secondary">سفری تازه به دنیای رایحه‌های ممورا را آغاز کنید.</p>
      </div>
      <RegisterForm returnTo={returnTo} />
      <p className="mt-3 border-t border-border-strong/35 pt-3 text-center text-sm text-text-primary">
        حساب کاربری دارید؟{" "}
        <Link href={authHref(ROUTES.AUTH.LOGIN, returnTo)} className="font-semibold text-text-primary underline hover:text-brand-ink focus-visible:outline-2 focus-visible:outline-border-focus">وارد شوید</Link>
      </p>
    </AuthEntry>
  );
}
