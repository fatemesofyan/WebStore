import Link from "next/link";
import { FiHome, FiPackage, FiHeart, FiMapPin, FiUser, FiChevronLeft } from "react-icons/fi";
import { accountLinks } from "../utils/accountNavigation";

const icons = { home: FiHome, orders: FiPackage, heart: FiHeart, address: FiMapPin, user: FiUser };
export default function AccountLinks({ pathname, onNavigate }) {
  return <nav aria-label="مسیرهای حساب کاربری" className="grid gap-1">
    {accountLinks.map(({ href, label, icon }) => {
      const Icon = icons[icon];
      const active = pathname === href;
      return <Link key={href} href={href} onClick={onNavigate} aria-current={active ? "page" : undefined}
        className={`flex min-h-11 items-center gap-3 rounded-lg px-3 py-2 text-sm focus-visible:outline-2 focus-visible:outline-border-focus ${active ? "bg-brand-primary-soft font-semibold text-brand-ink" : "text-text-primary hover:bg-surface-hover"}`}>
        <Icon size={18} aria-hidden="true" /><span className="flex-1">{label}</span><FiChevronLeft size={16} aria-hidden="true" />
      </Link>;
    })}
  </nav>;
}
