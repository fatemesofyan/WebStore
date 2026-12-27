"use client";

import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { ROUTES } from "@/config/routes";
import { authHref } from "@/features/auth/utils/returnTo";
import Button from "@/components/ui/Button/Button";

// UI gate only. Real protected data must be authorized on the server.
export default function AccountGuard({ children }) {
  const { status, reason, refresh } = useAuth();
  const pathname = usePathname();
  const router = useRouter();
  const wasAuthenticated = useRef(false);
  useEffect(() => {
    if (status === "authenticated") wasAuthenticated.current = true;
    if (status === "guest") router.replace(reason === "logout" && wasAuthenticated.current ? ROUTES.HOME : authHref(ROUTES.AUTH.LOGIN, pathname));
  }, [status, reason, router, pathname]);
  if (status === "authenticated") return children;
  return <section className="mx-auto max-w-lg px-6 py-16 text-center">
    {status === "unavailable" ? <>
      <p role="alert" className="mb-4 text-text-secondary">بررسی نشست ممکن نیست. دوباره تلاش کنید.</p>
      <Button onClick={refresh}>تلاش مجدد</Button>
    </> : <p role="status" className="text-text-secondary">{status === "guest" ? "در حال انتقال…" : "در حال بررسی حساب کاربری…"}</p>}
  </section>;
}
