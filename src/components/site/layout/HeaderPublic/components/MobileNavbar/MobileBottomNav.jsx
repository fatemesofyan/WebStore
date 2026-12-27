import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { ROUTES } from "@/config/routes";
import { authHref } from "@/features/auth/utils/returnTo";
import NavIcon from "../NavIcon";
import ProfileMenu from "../ProfileMenu/ProfileMenu";

function MobileNavItemContent({ tab, cartCount }) {
  return (
    <>
      <span className="relative">
        <NavIcon name={tab.icon} className="size-6" />
        {tab.icon === "bag" && cartCount > 0 && (
          <span className="absolute -right-2 -top-1 grid min-w-4 place-items-center rounded-full bg-brand-primary px-1 text-[9px] leading-4 text-text-inverse">
            {cartCount > 99 ? "۹۹+" : cartCount.toLocaleString("fa-IR")}
          </span>
        )}
      </span>
      <span>{tab.label}</span>
    </>
  );
}

export function ModalBottomNav({ tabs, cartCount, onClose }) {
  const { status } = useAuth();
  const pathname = usePathname();
  return (
    <nav
      aria-label="مسیرهای اصلی"
      className="pointer-events-auto w-full border-t border-accent-gold-muted/35 bg-surface-elevated pb-[env(safe-area-inset-bottom)]"
    >
      <div
        className="mx-auto grid h-16 max-w-180 grid-cols-4"
      >
        {tabs.map((tab) => {
          const isCategories =
            tab.action === "categories";

          if (isCategories) {
            return (
              <button
                key={tab.action}
                type="button"
                aria-label="بستن دسته‌بندی"
                onClick={onClose}
                className="flex flex-col items-center justify-center gap-1 text-xs font-semibold text-brand-ink"
              >
                <NavIcon
                  name={tab.icon}
                  className="size-6"
                />

                <span>{tab.label}</span>
              </button>
            );
          }

          // Do not open a second modal inside the categories dialog.
          if (tab.icon === "user" && (status === "loading" || status === "unavailable")) {
            return <span key={tab.href} className="flex flex-col items-center justify-center gap-1 text-xs text-text-muted" aria-disabled="true"><MobileNavItemContent tab={tab} cartCount={cartCount} /></span>;
          }
          const href = tab.icon === "user" && status === "guest" ? authHref(ROUTES.AUTH.LOGIN, pathname) : tab.href;
          return (
            <Link
              key={tab.href}
              href={href}
              onClick={onClose}
              className="flex flex-col items-center justify-center gap-1 text-xs text-text-secondary"
            >
              <MobileNavItemContent tab={tab} cartCount={cartCount} />
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

export default function MobileBottomNav({ tabs, cartCount, categoriesOpen, isActive, onOpen }) {
  return (
    <nav
      dir="rtl"
      aria-label="ناوبری موبایل و تبلت"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-accent-gold-muted/35 bg-surface-elevated shadow-memora-sm pb-[env(safe-area-inset-bottom)] lg:hidden"
    >
      <div className="mx-auto grid h-16 max-w-180 grid-cols-4">
        {tabs.map((tab) => {
          const active = isActive(tab);

          const className = `
            flex min-w-0 flex-col items-center
            justify-center gap-1 text-xs
            transition-colors
            focus-visible:outline-2
            focus-visible:-outline-offset-4
            focus-visible:outline-border-focus
            ${active
              ? "font-semibold text-brand-ink bg-brand-primary-soft/65"
              : "text-text-secondary hover:text-brand-ink"
            }
          `;

          const content = <MobileNavItemContent tab={tab} cartCount={cartCount} />;

          if (tab.action === "categories") {
            return (
              <button
                key={tab.action}
                type="button"
                aria-haspopup="dialog"
                aria-expanded={categoriesOpen}
                aria-controls="mobile-categories"
                onClick={onOpen}
                className={className}
              >
                {content}
              </button>
            );
          }

          if (tab.icon === "user") {
            return <ProfileMenu key={tab.href} mobile active={active} className={className}>{content}</ProfileMenu>;
          }

          return (
            <Link
              key={tab.href}
              href={tab.href}
              aria-current={active ? "page" : undefined}
              aria-label={
                tab.icon === "bag"
                  ? `سبد خرید، ${cartCount} کالا`
                  : undefined
              }
              className={className}
            >
              {content}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
