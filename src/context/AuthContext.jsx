"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import authService from "@/features/auth/services/authService";
import { createDemoAuthService } from "@/features/auth/services/demoAuthService";
import { createSessionRefreshCoordinator } from "@/features/auth/services/sessionRefreshCoordinator";

const AuthContext = createContext(null);
const demoMode = process.env.NODE_ENV === "development" && process.env.NEXT_PUBLIC_MEMORA_AUTH_MODE === "demo";
const initialSession = { status: "loading" };

// Creating this runtime is pure; browser storage is read only when a request starts.
function createAuthRuntime() {
  let service;
  function getService() {
    if (!service) {
      let storage;
      if (demoMode) { try { storage = window.sessionStorage; } catch { /* storage disabled */ } }
      service = demoMode ? createDemoAuthService({ storage }) : authService;
    }
    return service;
  }
  return { getService, coordinator: createSessionRefreshCoordinator(() => getService().session()) };
}

export function AuthProvider({ children }) {
  const [session, setSession] = useState(initialSession);
  const [busy, setBusy] = useState(false);
  const mutation = useRef(false);
  const [{ getService, coordinator }] = useState(createAuthRuntime);

  const refresh = useCallback(() => {
    if (mutation.current) return;
    return coordinator.refresh(next => setSession(previous => {
      if (previous.status === next.status && next.status !== "authenticated") return previous;
      if (previous.status === "authenticated" && next.status === "authenticated" &&
          previous.user.id === next.user.id && previous.expiresAt === next.expiresAt &&
          (demoMode || Object.keys(next.user).every(key => previous.user[key] === next.user[key]))) return previous;
      return next;
    }));
  }, [coordinator]);

  useEffect(() => {
    void refresh();
    const onVisible = () => { if (document.visibilityState === "visible") void refresh(); };
    window.addEventListener("focus", onVisible);
    document.addEventListener("visibilitychange", onVisible);
    const interval = window.setInterval(onVisible, 60000);
    return () => {
      coordinator.invalidate();
      window.removeEventListener("focus", onVisible);
      document.removeEventListener("visibilitychange", onVisible);
      window.clearInterval(interval);
    };
  }, [refresh, coordinator]);

  useEffect(() => {
    if (!session.expiresAt) return;
    const timer = window.setTimeout(() => void refresh(), Math.max(0, session.expiresAt - Date.now()));
    return () => window.clearTimeout(timer);
  }, [session.expiresAt, refresh]);

  const mutate = useCallback(async (action, payload) => {
    if (mutation.current) return { success: false, message: "درخواست دیگری در حال انجام است." };
    mutation.current = true;
    coordinator.invalidate();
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
  }, [getService, coordinator]);

  const updateDemoProfile = useCallback((profile) => {
    if (demoMode) setSession(previous => previous.status === "authenticated" ? { ...previous, user: { ...previous.user, ...profile } } : previous);
  }, []);

  const actions = useMemo(() => ({ login: payload => mutate("login", payload), register: payload => mutate("register", payload), logout: () => mutate("logout") }), [mutate]);
  const value = useMemo(() => ({ ...session, demoMode, busy, refresh, updateDemoProfile, ...actions }), [session, busy, refresh, updateDemoProfile, actions]);
  return <AuthContext.Provider value={value}>
    {children}
  </AuthContext.Provider>;
}

export function useAuth() {
  const value = useContext(AuthContext);
  if (!value) throw new Error("useAuth requires AuthProvider");
  return value;
}
