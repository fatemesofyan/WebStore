import Link from "next/link";
import { ROUTES } from "@/config/routes";
import { RegisterForm } from "@/features/auth";

export const metadata = { title: "ثبت‌نام", robots: { index: false, follow: false } };

export default function RegisterPage() {
  return (
    <>
      <div className="mb-3 text-center">
        <h1 className="text-xl font-bold text-text-primary sm:text-2xl">ایجاد حساب کاربری</h1>
        <p className="mt-1 text-sm leading-6 text-text-secondary">سفری تازه به دنیای رایحه‌های ممورا را آغاز کنید.</p>
      </div>
      <RegisterForm />
      <p className="mt-3 border-t border-border-strong/35 pt-3 text-center text-sm text-text-primary">
        حساب کاربری دارید؟{" "}
        <Link href={ROUTES.AUTH.LOGIN} className="font-semibold text-text-primary underline hover:text-brand-ink focus-visible:outline-2 focus-visible:outline-border-focus">وارد شوید</Link>
      </p>
    </>
  );
}
