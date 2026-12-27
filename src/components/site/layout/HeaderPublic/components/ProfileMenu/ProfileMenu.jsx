"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { ROUTES } from "@/config/routes";
import { authHref } from "@/features/auth/utils/returnTo";
import NavIcon from "../NavIcon";
import ProfileDropdown from "./ProfileDropdown";
import ProfileBottomSheet from "./ProfileBottomSheet";

export default function ProfileMenu(props) {
  const pathname = usePathname();
  const { status } = useAuth();
  return <ProfileMenuForPath key={`${pathname}:${status}`} pathname={pathname} {...props} />;
}

function ProfileMenuForPath({ pathname, mobile = false, active = false, className = "", children, onNavigate }) {
  const { status, user, demoMode, refresh } = useAuth();
  const id = useId();
  const root = useRef(null);
  const trigger = useRef(null);
  const [expanded, setExpanded] = useState(false);
  const open = status === "authenticated" && expanded;
  const content = children ?? <NavIcon name="user" />;
  function close(restoreFocus = false) {
    setExpanded(false);
    if (restoreFocus) trigger.current?.focus();
  }
  useEffect(() => {
    if (!open) return;
    const breakpoint = window.matchMedia("(min-width: 1024px)");
    function onResize() { if (breakpoint.matches === mobile) setExpanded(false); }
    function onPointer(event) { if (!mobile && !root.current?.contains(event.target)) setExpanded(false); }
    function onKey(event) {
      if (!mobile && event.key === "Escape") { event.preventDefault(); setExpanded(false); trigger.current?.focus(); }
    }
    breakpoint.addEventListener("change", onResize);
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      breakpoint.removeEventListener("change", onResize);
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, mobile]);
  if (status === "loading") return <span aria-label="در حال بررسی حساب کاربری" role="status" className={`${className} opacity-60`}>{content}</span>;
  if (status === "unavailable") return <button type="button" className={className} aria-label="بررسی مجدد حساب کاربری" onClick={refresh}>{content}</button>;
  if (status !== "authenticated") return <Link href={authHref(ROUTES.AUTH.LOGIN, pathname)} className={className} aria-label="ورود و ثبت‌نام" onClick={onNavigate}>{content}</Link>;
  const panelProps = { id, user, demoMode, pathname, onClose: () => close(true), onNavigate: () => { close(); onNavigate?.(); } };
  return <div ref={root} className={mobile ? "contents" : "relative"} onBlur={event => {
    if (!mobile && event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) close();
  }}>
    <button ref={trigger} type="button" aria-label="حساب من" aria-current={active ? "page" : undefined} aria-expanded={open} aria-controls={open ? id : undefined}
      aria-haspopup={mobile ? "dialog" : undefined} className={className} onClick={() => setExpanded(!open)}>{content}</button>
    {open && (mobile ? <ProfileBottomSheet {...panelProps} /> : <ProfileDropdown {...panelProps} />)}
  </div>;
}
