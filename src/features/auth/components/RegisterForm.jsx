"use client";

import Link from "next/link";
import { FiMail, FiPhone, FiUserPlus } from "react-icons/fi";
import Button from "@/components/ui/Button/Button";
import { ROUTES } from "@/config/routes";
import AuthField from "./AuthField";
import useAuthSubmission from "../hooks/useAuthSubmission";
import { useAuth } from "@/context/AuthContext";
import { authHref } from "../utils/returnTo";
import { validateRegistration } from "../utils/authValidation";

export default function RegisterForm({ returnTo }) {
  const { register, demoMode, busy } = useAuth();
  const { errors, message, pending, succeeded, clearError, handleSubmit } = useAuthSubmission({
    validate: validateRegistration,
    submit: register,
  });
  if (succeeded) {
    return (
      <div className="space-y-4 rounded-lg border border-status-success-border bg-surface-page/60 p-4 text-center">
        <p role="status" className="text-sm font-semibold text-status-success">{demoMode ? "فرایند ثبت‌نام آزمایشی تکمیل شد." : "ثبت‌نام با موفقیت انجام شد."}</p>
        <p className="text-sm leading-6 text-text-secondary">{demoMode ? "حساب واقعی ایجاد نشده است؛ برای ادامه از حساب نمونه استفاده کنید." : "برای ادامه، وارد حساب کاربری خود شوید."}</p>
        <Button as={Link} href={authHref(ROUTES.AUTH.LOGIN, returnTo)} className="w-full">ورود به حساب کاربری</Button>
      </div>
    );
  }
  const fieldProps = (name) => ({ name, error: errors[name], onEdit: clearError, disabled: pending || busy });
  return (
    <form method="post" noValidate onSubmit={handleSubmit} aria-busy={pending} className="flex flex-col gap-3">
      {demoMode && <p className="rounded-lg bg-surface-card p-2 text-xs leading-5 text-text-secondary">ثبت‌نام آزمایشی است؛ اطلاعات واقعی وارد نکنید.</p>}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <AuthField {...fieldProps("firstName")} label="نام" autoComplete="given-name" placeholder="نام" maxLength={80} required />
        <AuthField {...fieldProps("lastName")} label="نام خانوادگی" autoComplete="family-name" placeholder="نام خانوادگی" maxLength={80} required />
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <AuthField {...fieldProps("email")} label="ایمیل" icon={FiMail} type="email" autoComplete="email" placeholder="name@example.com" required maxLength={254} />
        <AuthField {...fieldProps("mobile")} label="شماره موبایل (اختیاری)" icon={FiPhone} type="tel" autoComplete="tel" placeholder="۰۹۱۲۳۴۵۶۷۸۹" />
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <AuthField {...fieldProps("password")} label="رمز عبور" type="password" autoComplete="new-password" placeholder="حداقل ۸ نویسه" maxLength={128} required />
        <AuthField {...fieldProps("confirmPassword")} label="تکرار رمز عبور" type="password" autoComplete="new-password" placeholder="تکرار رمز عبور" maxLength={128} required />
      </div>
      {message && <p role="alert" className="rounded-lg border border-status-error-border bg-status-error-soft p-3 text-sm leading-6 text-status-error">{message}</p>}
      <Button type="submit" disabled={pending || busy} className="mt-1 w-full">
        <FiUserPlus size={19} aria-hidden="true" />
        {pending ? "در حال ثبت‌نام…" : "ایجاد حساب کاربری"}
      </Button>
    </form>
  );
}
