"use client";

import { memo, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { mobileTabs } from "../../navigationConfig";
import MobileBottomNav from "./MobileBottomNav";
import MobileCategoriesModal from "./MobileCategoriesModal";
import Link from "next/link";
import { ROUTES } from "@/config/routes";
import { useShoppingCounts } from "@/features/shopping/components/ShoppingProvider";
import SearchBox from "@/components/ui/SearchBox/SearchBox";

const MobileTopBar = memo(function MobileTopBar() {
  return (
    <div
      className="border-b border-accent-gold-muted/35 bg-surface-elevated lg:hidden"
    >
      <div
        className="relative mx-auto w-[calc(100%-32px)] max-w-180 pb-2"
      >
        <Link
          href={ROUTES.HOME}
          aria-label="ممورا، صفحه اصلی"
          dir="ltr"
          className="group mx-11 flex flex-col items-center gap-2 py-2.5"
        >

          <div className="flex items-center gap-4">

            <span
              aria-hidden="true"
              className="h-px w-4 xl:w-8 2xl:w-24 bg-linear-to-r from-transparent to-text-primary/80"
            />

            <span
              className="font-serif whitespace-nowrap text-xl xl:text-[32px] leading-none tracking-[0.18em] text-text-primary/98"
            >
              MEMORA
            </span>

            <span
              aria-hidden="true"
              className="h-px w-4 xl:w-8 2xl:w-24 bg-linear-to-l from-transparent to-text-primary"
            />

          </div>

        </Link>

        <SearchBox
          action={ROUTES.SEARCH}
          placeholder="جست‌وجو ..."
          label="جست‌وجو"
          required
          className="mx-auto max-w-130"
          inputClassName="placeholder:text-text-secondary!"
        />
      </div>
    </div>
  );
});

export default function MobileNavbar({ categories = [] }) {
  const { cartCount, favoriteCount } = useShoppingCounts();
  const pathname = usePathname();

  const [categoriesOpen, setCategoriesOpen] = useState(false);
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
        pathname === ROUTES.BRANDS ||
        pathname === ROUTES.PERFUME_FINDER ||
        pathname === ROUTES.BLOG || pathname.startsWith(`${ROUTES.BLOG}/`) ||
        pathname === ROUTES.SEARCH ||
        pathname === ROUTES.PRODUCTS ||
        pathname.startsWith(`${ROUTES.PRODUCTS}/`) ||
        pathname === "/category" ||
        pathname.startsWith("/category/")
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
      <MobileTopBar />
      <MobileBottomNav tabs={mobileTabs} cartCount={cartCount} categoriesOpen={categoriesOpen} isActive={isActive} onOpen={() => setCategoriesOpen(true)} />
      <MobileCategoriesModal open={categoriesOpen} onClose={() => setCategoriesOpen(false)} tabs={mobileTabs} categories={categories} cartCount={cartCount} favoriteCount={favoriteCount} />
    </>
  );
}
