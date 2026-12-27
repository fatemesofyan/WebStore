import AccountLinks from "@/features/account/components/AccountLinks";
import LogoutButton from "@/features/account/components/LogoutButton";
import { FiUser } from "react-icons/fi";

export default function ProfileContent({ user, demoMode, pathname, onNavigate }) {
  return <>
    <div className="flex items-center gap-3 border-b border-border-default px-3 pb-3 pt-1">
      <span className="grid size-11 shrink-0 place-items-center rounded-full bg-brand-primary-soft text-brand-ink"><FiUser size={21} aria-hidden="true" /></span>
      <div className="min-w-0"><p className="break-words font-semibold">{user.firstName} {user.lastName}</p>
        <p className="text-xs text-text-secondary">{demoMode ? "حساب آزمایشی" : "حساب مشتری ممورا"}</p></div>
    </div>
    <div className="py-2"><AccountLinks pathname={pathname} onNavigate={onNavigate} /></div>
    <div className="border-t border-border-default pt-2"><LogoutButton onLogout={onNavigate} /></div>
  </>;
}
