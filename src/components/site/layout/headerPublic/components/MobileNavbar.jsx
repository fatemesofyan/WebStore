"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

// import HeaderSearch from "./HeaderSearch";
import NavIcon from "./NavIcon";
import SearchBox from "@/components/ui/SearchBox/SearchBox";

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

  // با تغییر مسیر پنل بسته می‌شود.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCategoriesOpen(false);
  }, [pathname]);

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
        dir="rtl"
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
            href="/"
            aria-label="ممورا، صفحه اصلی"
            dir="ltr"
            className="
              mx-auto flex w-fit flex-col
              items-center py-4
            "
          >
            <span
              className="
                font-[Georgia,serif] text-[29px]
                leading-none tracking-[0.18em]
              "
            >
              MEMORA
            </span>

            <span
              className="
                mt-2 font-[Georgia,serif]
                text-[6px] tracking-[0.22em]
              "
            >
              THE PERFORMANCE HOUSE
            </span>
          </Link>

<SearchBox
  action="/search"
  placeholder="جست‌وجو ..."
  label="جست‌وجو"
  variant="gold"
  shape="rounded"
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
      <dialog
        id="mobile-categories"
        ref={dialogRef}
        dir="rtl"
        aria-labelledby="mobile-categories-title"
        onCancel={() => setCategoriesOpen(false)}
        onClose={() => setCategoriesOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            setCategoriesOpen(false);
          }
        }}
        className="
          fixed inset-0 m-0
          h-dvh max-h-none w-full max-w-none
          overflow-hidden border-0 bg-transparent p-0
          text-text-primary
          backdrop:bg-black/40
          lg:hidden
        "
      >
        {/* تکرار نوار در dialog برای باقی ماندن دسترسی */}
        <div
          className="
            pointer-events-none absolute inset-x-0 bottom-0
            flex flex-col items-center
          "
        >
          <section
            className="
              pointer-events-auto max-h-[70dvh]
              w-full max-w-180 overflow-y-auto
              rounded-t-3xl bg-surface-elevated
              p-5 shadow-xl sm:p-6
            "
          >
            <div
              aria-hidden="true"
              className="
                mx-auto mb-4 h-1 w-10
                rounded-full bg-border-strong
              "
            />

            <div className="mb-5 flex items-center justify-between">
              <h2
                id="mobile-categories-title"
                className="text-lg font-semibold"
              >
                دسته‌بندی عطرها
              </h2>

              <button
                type="button"
                autoFocus
                aria-label="بستن دسته‌بندی"
                onClick={() => setCategoriesOpen(false)}
                className="
                  grid size-11 place-items-center
                  rounded-full transition-colors
                  hover:bg-accent-gold-soft
                  focus-visible:outline-2
                  focus-visible:outline-accent-gold
                "
              >
                <NavIcon name="close" />
              </button>
            </div>

            <nav aria-label="دسته‌بندی عطرها">
              {categories.map((category) => (
                <Link
                  key={category.href}
                  href={category.href}
                  onClick={() => setCategoriesOpen(false)}
                  className="
                    flex min-h-16 items-center justify-between
                    border-b border-border-subtle px-2
                    text-sm transition-colors
                    last:border-b-0
                    hover:bg-accent-gold-soft
                    hover:text-accent-gold
                  "
                >
                  <span>{category.label}</span>
                  <NavIcon name="chevron" className="size-4" />
                </Link>
              ))}
            </nav>
          </section>

          {/* dialog در لایه بالاتر است؛ نوار خودش را دارد. */}
          <nav
            aria-label="مسیرهای اصلی"
            className="
              pointer-events-auto w-full
              border-t border-accent-gold-muted/35
              bg-surface-elevated
              pb-[env(safe-area-inset-bottom)]
            "
          >
            <div className="mx-auto grid h-16 max-w-180 grid-cols-4">
              {tabs.map((tab) =>
                tab.action ? (
                  <button
                    key={tab.action}
                    type="button"
                    aria-label="بستن دسته‌بندی"
                    onClick={() => setCategoriesOpen(false)}
                    className="
                      flex flex-col items-center justify-center
                      gap-1 text-[11px] font-semibold
                      text-accent-gold
                    "
                  >
                    <NavIcon name={tab.icon} className="size-6" />
                    <span>{tab.label}</span>
                  </button>
                ) : (
                  <Link
                    key={tab.href}
                    href={tab.href}
                    onClick={() => setCategoriesOpen(false)}
                    className="
                      flex flex-col items-center justify-center
                      gap-1 text-[11px] text-text-secondary
                    "
                  >
                    <NavIcon name={tab.icon} className="size-6" />
                    <span>{tab.label}</span>
                  </Link>
                ),
              )}
            </div>
          </nav>
        </div>
      </dialog>
    </>
  );
}