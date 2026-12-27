import Link from "next/link";
import { ROUTES } from "@/config/routes";
import { authHref } from "../utils/returnTo";
import AuthEntry from "./AuthEntry";
import LoginForm from "./LoginForm";

export default function LoginPage({ returnTo }) {
  return (
    <AuthEntry returnTo={returnTo}>
      <div className="mb-4 text-center">
        <h1 className="text-xl font-bold text-text-primary sm:text-2xl">ورود یا ثبت‌نام</h1>
        <p className="mt-1 text-sm leading-6 text-text-secondary">به دنیای رایحه‌ها و خاطره‌های ممورا خوش آمدید.</p>
      </div>
      <LoginForm />
      <p className="mt-4 border-t border-border-strong/35 pt-3 text-center text-sm text-text-primary">
        حساب کاربری ندارید؟{" "}
        <Link href={authHref(ROUTES.AUTH.REGISTER, returnTo)} className="font-semibold text-text-primary underline hover:text-brand-ink focus-visible:outline-2 focus-visible:outline-border-focus">ثبت‌نام کنید</Link>
      </p>
    </AuthEntry>
  );
}
