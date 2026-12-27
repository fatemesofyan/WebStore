"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import authService from "@/features/auth/services/authService";
import { createDemoAuthService } from "@/features/auth/services/demoAuthService";

const AuthContext = createContext(null);
const demoMode = process.env.NODE_ENV === "development" && process.env.NEXT_PUBLIC_MEMORA_AUTH_MODE === "demo";
const initialSession = { status: "loading" };

export function AuthProvider({ children }) {
  const [session, setSession] = useState(initialSession);
  const [busy, setBusy] = useState(false);
  const serviceRef = useRef(null);
  const revision = useRef(0);
  const mutation = useRef(false);
  const getService = useCallback(() => {
    if (!serviceRef.current) {
      let storage;
      if (demoMode) { try { storage = window.sessionStorage; } catch { /* storage disabled */ } }
      serviceRef.current = demoMode ? createDemoAuthService({ storage }) : authService;
    }
    return serviceRef.current;
  }, []);

  const refresh = useCallback(async () => {
    if (mutation.current) return;
    const request = ++revision.current;
    const next = await getService().session();
    if (request === revision.current) setSession(previous =>
      demoMode && previous.status === "authenticated" && next.status === "authenticated" && previous.expiresAt === next.expiresAt
        ? previous : next);
  }, [getService]);

  useEffect(() => {
    void refresh();
    const onVisible = () => { if (document.visibilityState === "visible") void refresh(); };
    window.addEventListener("focus", onVisible);
    document.addEventListener("visibilitychange", onVisible);
    const interval = window.setInterval(onVisible, 60000);
    return () => {
      revision.current++;
      window.removeEventListener("focus", onVisible);
      document.removeEventListener("visibilitychange", onVisible);
      window.clearInterval(interval);
    };
  }, [refresh]);

  useEffect(() => {
    if (!session.expiresAt) return;
    const timer = window.setTimeout(() => void refresh(), Math.max(0, session.expiresAt - Date.now()));
    return () => window.clearTimeout(timer);
  }, [session.expiresAt, refresh]);

  async function mutate(action, payload) {
    if (mutation.current) return { success: false, message: "درخواست دیگری در حال انجام است." };
    mutation.current = true;
    revision.current++;
    setBusy(true);
    try {
      const result = await getService()[action](payload);
      if (!result.success) return result;
      if (action === "login") {
        const next = await getService().session();
        setSession(next);
        if (next.status !== "authenticated") return { success: false, message: "نشست ورود تأیید نشد. دوباره تلاش کنید." };
      } else if (action === "logout") setSession({ status: "guest", reason: "logout" });
      return result;
    } catch { return { success: false, message: "در انجام درخواست مشکلی پیش آمد." }; }
    finally { mutation.current = false; setBusy(false); }
  }

  function updateDemoProfile(profile) {
    if (demoMode) setSession(previous => previous.status === "authenticated" ? { ...previous, user: { ...previous.user, ...profile } } : previous);
  }

  return <AuthContext.Provider value={{ ...session, demoMode, busy, refresh, updateDemoProfile,
    login: payload => mutate("login", payload), register: payload => mutate("register", payload), logout: () => mutate("logout") }}>
    {children}
  </AuthContext.Provider>;
}

export function useAuth() {
  const value = useContext(AuthContext);
  if (!value) throw new Error("useAuth requires AuthProvider");
  return value;
}
