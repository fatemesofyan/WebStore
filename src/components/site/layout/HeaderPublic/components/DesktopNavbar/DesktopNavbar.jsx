"use client";

import { usePathname } from "next/navigation";
import { ROUTES } from "@/config/routes";
import DesktopNavigation from "./DesktopNavigation";
import DesktopNavActions from "./DesktopNavActions";
import Link from "next/link";

function DesktopLogo() {
  return (
    <Link
      href={ROUTES.HOME}
      aria-label="ممورا، صفحه اصلی"
      className="group flex flex-col items-center gap-2 py-3"
    >

      <div className="flex items-center gap-4">

        <span
          aria-hidden="true"
          className="h-px w-4 xl:w-8 2xl:w-14 bg-linear-to-l from-transparent to-text-primary"
        />
        <span
          className="font-serif whitespace-nowrap text-xl xl:text-[32px] leading-none tracking-[0.18em] text-text-primary"
        >
          MEMORA
        </span>

        <span
          aria-hidden="true"
          className="h-px w-4 xl:w-8 2xl:w-14 bg-linear-to-r from-transparent to-text-primary/80"
        />
      </div>

      <div className="flex items-center gap-2">

        <span
          aria-hidden="true"
          className="h-px w-2 bg-text-primary/30"
        />

        <span
          className="whitespace-nowrap text-[8px] tracking-[0.22em] text-text-primary"
        >
          THE FRAGRANCE HOUSE
        </span>

        <span
          aria-hidden="true"
          className="h-px w-2 bg-text-primary/30"
        />

      </div>
    </Link>
  );
}

export default function DesktopNavbar({ cartCount = 0 }) {
  const pathname = usePathname();

  return (
    <div className="hidden w-full border-b border-border-default bg-surface-elevated shadow-memora-sm lg:block">
      <div
        className="mx-auto grid min-h-20 w-[calc(100%-48px)] max-w-7xl grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-4"
      >
        <DesktopNavigation pathname={pathname} />
        <DesktopLogo />
        <DesktopNavActions cartCount={cartCount} />
      </div>
    </div>
  );
}
