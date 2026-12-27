"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { safeReturnTo } from "../utils/returnTo";

export default function AuthEntry({ children, returnTo }) {
  const { status, refresh } = useAuth();
  const router = useRouter();
  useEffect(() => {
    if (status === "authenticated") router.replace(safeReturnTo(returnTo));
  }, [status, router, returnTo]);
  if (status === "authenticated") return <p role="status" className="py-4 text-center text-sm">در حال انتقال…</p>;
  if (status === "loading") return <p role="status" className="py-4 text-center text-sm">در حال بررسی حساب کاربری…</p>;
  if (status === "unavailable") return <><div className="space-y-2 py-3 text-center text-sm"><p role="alert">بررسی نشست ممکن نیست. دوباره تلاش کنید یا وارد شوید.</p><button type="button" className="min-h-11 underline text-brand-ink" onClick={refresh}>بررسی مجدد نشست</button></div>{children}</>;
  return children;
}
