"use client";

import { FiLogIn, FiLock, FiMail } from "react-icons/fi";
import Button from "@/components/ui/Button/Button";
import AuthField from "./AuthField";
import useAuthSubmission from "../hooks/useAuthSubmission";
import { useAuth } from "@/context/AuthContext";
import { DEMO_LOGIN } from "../services/demoAuthService";
import { validateLogin } from "../utils/authValidation";

export default function LoginForm() {
  const { login, demoMode, busy } = useAuth();
  const { errors, message, pending, succeeded, clearError, handleSubmit } = useAuthSubmission({
    validate: validateLogin,
    submit: login,
  });
  const disabled = pending || succeeded || busy;

  return (
    <form method="post" noValidate onSubmit={handleSubmit} aria-busy={pending} className="flex flex-col gap-3">
      {demoMode && <div className="rounded-lg border border-border-default bg-surface-card p-3 text-xs leading-6 text-text-secondary">
        ورود آزمایشی؛ اطلاعات واقعی وارد نکنید.
        <p dir="ltr" className="break-all text-left">{DEMO_LOGIN.identifier} / {DEMO_LOGIN.password}</p>
      </div>}
      <AuthField name="identifier" label="ایمیل یا شماره موبایل" icon={FiMail}
        autoComplete="username" placeholder="ایمیل یا شماره موبایل" required
        error={errors.identifier} onEdit={clearError} disabled={disabled} />
      <AuthField name="password" label="رمز عبور" icon={FiLock} type="password"
        autoComplete="current-password" placeholder="رمز عبور" required
        error={errors.password} onEdit={clearError} disabled={disabled} />
      <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
        <label className="flex cursor-pointer items-center gap-2 text-text-secondary">
          <input type="checkbox" name="rememberMe" disabled={disabled || demoMode} className="size-4 accent-brand-primary" />
          {demoMode ? "نشست آزمایشی ۳۰ دقیقه‌ای" : "مرا به خاطر بسپار"}
        </label>
        <span className="text-xs text-text-muted" title="سرویس بازیابی رمز هنوز فعال نیست">بازیابی رمز (غیرفعال)</span>
      </div>
      {message && <p role="alert" className="rounded-lg border border-status-error-border bg-status-error-soft p-3 text-sm leading-6 text-status-error">{message}</p>}
      <Button type="submit" disabled={disabled} className="mt-1 w-full">
        <FiLogIn size={19} aria-hidden="true" />
        {pending ? "در حال ورود…" : succeeded ? "در حال انتقال به حساب کاربری…" : "ورود به حساب کاربری"}
      </Button>
    </form>
  );
}
