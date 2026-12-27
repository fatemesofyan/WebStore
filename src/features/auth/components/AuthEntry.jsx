"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { safeReturnTo } from "../utils/returnTo";

export default function AuthEntry({ children, returnTo }) {
  const { status } = useAuth();
  const router = useRouter();
  useEffect(() => {
    if (status === "authenticated") router.replace(safeReturnTo(returnTo));
  }, [status, router, returnTo]);
  if (status === "authenticated") return <p role="status" className="py-4 text-center text-sm">در حال انتقال…</p>;
  return children;
}
