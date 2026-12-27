"use client";

import { useState } from "react";
import FormField from "@/components/ui/FormField/FormField";
import Button from "@/components/ui/Button/Button";
import { validateAddress } from "../utils/accountValidation";

const fields = [
  { name: "title", label: "عنوان آدرس", maxLength: 50, placeholder: "مثلاً منزل" },
  { name: "recipient", label: "نام گیرنده", maxLength: 160 },
  { name: "mobile", label: "شماره موبایل گیرنده", type: "tel", dir: "ltr", maxLength: 20 },
  { name: "province", label: "استان", maxLength: 80 },
  { name: "city", label: "شهر", maxLength: 80 },
  { name: "postalCode", label: "کد پستی", inputMode: "numeric", dir: "ltr", maxLength: 10 },
  { name: "address", label: "نشانی کامل", maxLength: 500 },
];
export default function AddressForm({ initial, onSave, onCancel }) {
  const [errors, setErrors] = useState({});
  function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const { errors: nextErrors, payload } = validateAddress(new FormData(form));
    setErrors(nextErrors);
    const first = Object.keys(nextErrors)[0];
    if (first) { form.elements.namedItem(first)?.focus(); return; }
    onSave(payload, initial?.id);
  }
  return <form method="post" noValidate onSubmit={submit} className="mt-5 grid gap-4 rounded-xl border border-border-default p-4 sm:grid-cols-2">
    <h2 className="font-semibold sm:col-span-2">{initial ? "ویرایش آدرس" : "آدرس جدید"}</h2>
    {fields.map(field => <div key={field.name} className={field.name === "address" ? "sm:col-span-2" : ""}>
      <FormField {...field} required defaultValue={initial?.[field.name] ?? ""} error={errors[field.name]} onEdit={name => setErrors(previous => ({ ...previous, [name]: undefined }))} />
    </div>)}
    <div className="flex flex-wrap gap-2 sm:col-span-2"><Button type="submit">ذخیره آدرس</Button><Button variant="subtle" onClick={onCancel}>انصراف</Button></div>
  </form>;
}
