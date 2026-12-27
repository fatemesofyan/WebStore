"use client";

import { useState } from "react";
import { FiMapPin, FiPlus } from "react-icons/fi";
import Button from "@/components/ui/Button/Button";
import { useAuth } from "@/context/AuthContext";
import { useDemoAccount } from "./DemoAccountContext";
import AddressForm from "./AddressForm";

export default function AddressesPage() {
  const { demoMode } = useAuth();
  const { addresses, saveAddress, removeAddress } = useDemoAccount();
  const [editing, setEditing] = useState(null);
  const [confirmId, setConfirmId] = useState(null);
  const [message, setMessage] = useState("");
  function save(payload, id) { saveAddress(payload, id); setEditing(null); setMessage("آدرس آزمایشی ذخیره شد."); }
  return <>
    <div className="flex flex-wrap items-center justify-between gap-3">
      <h1 className="text-xl font-semibold sm:text-2xl">آدرس‌های من</h1>
      {demoMode && !editing && <Button onClick={() => { setEditing({}); setMessage(""); setConfirmId(null); }}><FiPlus aria-hidden="true" /> آدرس جدید</Button>}
    </div>
    {!demoMode ? <p className="mt-6 text-sm text-text-secondary">سرویس آدرس‌های مشتری هنوز متصل نیست.</p> : <>
      {message && <p role="status" className="mt-3 text-sm text-status-success">{message}</p>}
      {editing && <AddressForm key={editing.id ?? "new"} initial={editing.id ? editing : undefined} onSave={save} onCancel={() => setEditing(null)} />}
      {!addresses.length && !editing && <div className="mt-6 rounded-xl border border-border-default bg-surface-page p-10 text-center text-text-secondary"><FiMapPin size={32} className="mx-auto mb-3 text-brand-ink" aria-hidden="true" />هنوز آدرسی اضافه نکرده‌اید.</div>}
      <div className="mt-5 grid gap-3">
        {addresses.map(item => <article key={item.id} className="min-w-0 rounded-xl border border-border-default p-4">
          <h2 className="break-words font-semibold">{item.title}</h2>
          <p className="mt-2 break-words text-sm leading-7 text-text-secondary">{item.province}، {item.city}، {item.address}</p>
          <p className="break-words text-sm leading-7 text-text-secondary">{item.recipient} — <bdi>{item.mobile}</bdi> — کد پستی: <bdi>{item.postalCode}</bdi></p>
          {confirmId === item.id ? <div className="mt-3 flex flex-wrap items-center gap-2"><span className="text-sm">آدرس حذف شود؟</span><Button variant="outline" onClick={() => { removeAddress(item.id); setConfirmId(null); setMessage("آدرس حذف شد."); }}>حذف آدرس</Button><Button variant="subtle" onClick={() => setConfirmId(null)}>انصراف</Button></div> : <div className="mt-3 flex flex-wrap gap-2">
            <Button variant="subtle" disabled={Boolean(editing)} onClick={() => { setEditing(item); setMessage(""); setConfirmId(null); }}>ویرایش</Button>
            <Button variant="subtle" disabled={Boolean(editing)} onClick={() => setConfirmId(item.id)}>حذف</Button>
          </div>}
        </article>)}
      </div>
    </>}
  </>;
}
