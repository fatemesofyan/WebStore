"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ROUTES } from "@/config/routes";
import NavIcon from "../NavIcon";
import SearchBox from "@/components/ui/SearchBox/SearchBox";
import MobileCategoriesModal from "./MobileCategoriesModal";

const categories = [
  { label: "عطر زنانه", href: "/category/women" },
  { label: "عطر مردانه", href: "/category/men" },
  { label: "عطر یونیسکس", href: "/category/unisex" },
  { label: "برندها", href: "/brands" },
  { label: "ست هدیه", href: "/category/gift-sets" },
];

const tabs = [
  { label: "خانه", icon: "home", href: "/" },
  { label: "دسته‌بندی", icon: "grid", action: "categories" },
  { label: "سبد خرید", icon: "bag", href: "/cart" },
  { label: "حساب من", icon: "user", href: "/account" },
];

export default function MobileNavbar({ cartCount = 0 }) {
  const pathname = usePathname();

  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const dialogRef = useRef(null);

  // باز و بسته کردن dialog و مدیریت اسکرول صفحه
  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (!categoriesOpen) {
      if (dialog.open) dialog.close();
      return;
    }

    if (!dialog.open) dialog.showModal();

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [categoriesOpen]);

  // در ورود به اندازه لپ‌تاپ، پنل بسته می‌شود.
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");

    function handleChange() {
      if (desktop.matches) setCategoriesOpen(false);
    }

    handleChange();
    desktop.addEventListener("change", handleChange);

    return () => {
      desktop.removeEventListener("change", handleChange);
    };
  }, []);

  
  function isActive(tab) {
    if (tab.action === "categories") {
      return (
        categoriesOpen ||
        pathname === "/brands" ||
        pathname.startsWith("/category")
      );
    }

    if (categoriesOpen) return false;

    if (tab.href === "/") return pathname === "/";

    return (
      pathname === tab.href ||
      pathname.startsWith(`${tab.href}/`)
    );
  }

  return (
    <>
      {/* هدر بالای موبایل و تبلت */}
      <div
        className="
          border-b border-accent-gold-muted/35
          bg-surface-elevated lg:hidden
        "
      >
        <div
          className="
            mx-auto w-[calc(100%-32px)]
            max-w-180 pb-3
          "
        >
         <Link
  href={ROUTES.HOME}
  aria-label="ممورا، صفحه اصلی"
  dir="ltr"
  className="group flex flex-col items-center gap-2 py-3 mt-4"
>
  {/* MAIN LOGO */}

  <div className="flex items-center gap-4">

    {/* LEFT LINE */}
    {/* <span
      aria-hidden="true"
      className="
        h-px w-4 xl:w-8 2xl:w-24
        bg-linear-to-r
        from-transparent
        to-text-primary/80
      "
    /> */}

    <span
      className="
      font-serif
        whitespace-nowrap
        text-xl xl:text-[32px]
        leading-none
        tracking-[0.18em]
        text-text-primary/98
      "
    >
      MEMORA
    </span>

    {/* RIGHT LINE */}
    {/* <span
      aria-hidden="true"
      className="
        h-px w-4 xl:w-8 2xl:w-24
        bg-linear-to-l
        from-transparent
        to-text-primary
      "
    /> */}

  </div>

  {/* SUBTITLE */}

  <div className="flex items-center gap-2">

  

    {/* <span
      className="
        whitespace-nowrap
        font-[Georgia,serif]
        text-[4px]
        tracking-[0.22em]
        text-text-primary
      "
    >
      THE PERFORMANCE HOUSE
    </span> */}

  

  </div>
</Link>

<SearchBox
  action="/search"
  placeholder="جست‌وجو ..."
  label="جست‌وجو"
  variant="gold"
  shape="pill"
  size="md"
  required
  className="mx-auto max-w-130"
/>
          {/* <HeaderSearch
            id="mobile-header-search"
            className="mx-auto w-full sm:max-w-[520px]"
          /> */}
        </div>
      </div>

      {/* نوار ثابت پایین */}
      <nav
        dir="rtl"
        aria-label="ناوبری موبایل و تبلت"
        className="
          fixed inset-x-0 bottom-0 z-40
          border-t border-accent-gold-muted/35
          bg-surface-elevated
          pb-[env(safe-area-inset-bottom)]
          lg:hidden
        "
      >
        <div className="mx-auto grid h-16 max-w-180 grid-cols-4">
          {tabs.map((tab) => {
            const active = isActive(tab);

            const className = `
              flex min-w-0 flex-col items-center
              justify-center gap-1 text-[11px]
              transition-colors
              focus-visible:outline-2
              focus-visible:-outline-offset-4
              focus-visible:outline-accent-gold
              ${
                active
                  ? "font-semibold text-accent-gold"
                  : "text-text-secondary hover:text-accent-gold"
              }
            `;

            const content = (
              <>
                <span className="relative">
                  <NavIcon name={tab.icon} className="size-6" />

                  {tab.icon === "bag" && cartCount > 0 && (
                    <span
                      className="
                        absolute -right-2 -top-1
                        grid min-w-4 place-items-center
                        rounded-full bg-accent-gold px-1
                        text-[9px] leading-4 text-white
                      "
                    >
                      {cartCount > 99
                        ? "۹۹+"
                        : cartCount.toLocaleString("fa-IR")}
                    </span>
                  )}
                </span>

                <span>{tab.label}</span>
              </>
            );

            if (tab.action === "categories") {
              return (
                <button
                  key={tab.action}
                  type="button"
                  aria-haspopup="dialog"
                  aria-expanded={categoriesOpen}
                  aria-controls="mobile-categories"
                  onClick={() => setCategoriesOpen(true)}
                  className={className}
                >
                  {content}
                </button>
              );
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

      {/* پنل دسته‌بندی */}
<MobileCategoriesModal
  open={categoriesOpen}
  onClose={() => setCategoriesOpen(false)}
  tabs={tabs}
  cartCount={cartCount}
/>
    </>
  );
}