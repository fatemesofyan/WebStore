"use client";

import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import FormField from "@/components/ui/FormField/FormField";
import Button from "@/components/ui/Button/Button";
import { validateProfile } from "../utils/accountValidation";

export default function ProfilePage() {
  const { user, demoMode, updateDemoProfile } = useAuth();
  const [errors, setErrors] = useState({});
  const [saved, setSaved] = useState(false);
  function handleSubmit(event) {
    event.preventDefault();
    if (!demoMode) return;
    const form = event.currentTarget;
    const { errors: nextErrors, payload } = validateProfile(new FormData(form));
    setErrors(nextErrors);
    setSaved(false);
    const first = Object.keys(nextErrors)[0];
    if (first) { form.elements.namedItem(first)?.focus(); return; }
    updateDemoProfile(payload);
    setSaved(true);
  }
  function onEdit(name) { setErrors(previous => ({ ...previous, [name]: undefined })); setSaved(false); }
  return <>
    <h1 className="text-xl font-semibold sm:text-2xl">اطلاعات شخصی</h1>
    <p className="mt-2 text-sm leading-6 text-text-secondary">{demoMode ? "نام و شماره موبایل نمونه را ویرایش کنید. ایمیل ورود ثابت است." : "ویرایش اطلاعات پس از اتصال سرویس مشتری فعال می‌شود."}</p>
    <form method="post" noValidate onSubmit={handleSubmit} className="mt-6 grid gap-4 sm:grid-cols-2">
      <FormField name="firstName" label="نام" {...(demoMode ? { defaultValue: user.firstName } : { value: user.firstName })} maxLength={80} required readOnly={!demoMode} error={errors.firstName} onEdit={onEdit} />
      <FormField name="lastName" label="نام خانوادگی" {...(demoMode ? { defaultValue: user.lastName } : { value: user.lastName })} maxLength={80} required readOnly={!demoMode} error={errors.lastName} onEdit={onEdit} />
      <FormField name="email" label="ایمیل" type="email" dir="ltr" value={user.email} readOnly />
      <FormField name="mobile" label="شماره موبایل (اختیاری)" type="tel" dir="ltr" {...(demoMode ? { defaultValue: user.mobile } : { value: user.mobile })} maxLength={20} readOnly={!demoMode} error={errors.mobile} onEdit={onEdit} />
      {demoMode && <div className="sm:col-span-2"><Button type="submit">ذخیره تغییرات</Button></div>}
      {saved && <p role="status" className="text-sm text-status-success sm:col-span-2">تغییرات آزمایشی ذخیره شد.</p>}
    </form>
  </>;
}
