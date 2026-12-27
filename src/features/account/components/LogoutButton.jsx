"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FiLogOut } from "react-icons/fi";
import { useAuth } from "@/context/AuthContext";
import { ROUTES } from "@/config/routes";

export default function LogoutButton({ onLogout }) {
  const { logout, busy } = useAuth();
  const router = useRouter();
  const [error, setError] = useState("");
  async function handleLogout() {
    setError("");
    const result = await logout();
    if (!result.success) { setError(result.message || "خروج انجام نشد. دوباره تلاش کنید."); return; }
    onLogout?.();
    router.replace(ROUTES.HOME);
  }
  return <div>
    <button type="button" disabled={busy} onClick={handleLogout} className="flex min-h-11 w-full items-center gap-3 rounded-lg px-3 py-2 text-start text-sm text-status-error hover:bg-status-error-soft focus-visible:outline-2 focus-visible:outline-border-focus disabled:opacity-60">
      <FiLogOut size={18} aria-hidden="true" />{busy ? "در حال انجام…" : "خروج از حساب کاربری"}
    </button>
    {error && <p role="alert" className="px-3 text-xs leading-5 text-status-error">{error}</p>}
  </div>;
}
