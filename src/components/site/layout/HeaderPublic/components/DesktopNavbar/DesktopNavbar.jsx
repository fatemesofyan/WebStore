

"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

import Link from "next/link";
import NavIcon from "../NavIcon";
import SearchBox from "@/components/ui/SearchBox/SearchBox";
import { ROUTES } from "@/config/routes";

const navigation = [
  { label: "خانه", href: "/" },
  { label: "عطر زنانه", href: "/category/women" },
  { label: "عطر مردانه", href: "/category/men" },
  { label: "برندها", href: "/brands" },
];

const iconClass = `
  relative grid size-11 shrink-0 place-items-center
   text-text-primary transition-colors


  transition-all duration-300 ease-out

  hover:text-brand-ink
  motion-safe:hover:scale-105
  hover:drop-shadow-memora-nav

  focus-visible:outline-2
  focus-visible:outline-offset-2
  focus-visible:outline-border-focus
`;

const navigationLinkClass = `
  relative inline-flex items-center
  whitespace-nowrap py-3

  text-sm font-medium xl:text-base
  text-text-primary

  transition-colors duration-300

  after:absolute
  after:right-0
  after:bottom-1
  after:h-[1.5px]
  after:w-full
  after:origin-right
  after:scale-x-0
  after:bg-brand-primary
  after:content-['']

  after:transition-transform
  after:duration-300
  after:ease-out

  hover:text-brand-ink
  hover:after:scale-x-100

  focus-visible:outline-2
  focus-visible:outline-offset-4
  focus-visible:outline-border-focus
`;
export default function DesktopNavbar({ cartCount = 0 }) {
  const pathname = usePathname();

  const [isScrolled, setIsScrolled] = useState(false);

  const isHomePage = pathname === ROUTES.HOME;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [pathname]);

  const isTransparent = isHomePage && !isScrolled;

  return (
    <div
className={`
  z-50 isolate hidden w-full lg:block

  ${isHomePage ? "fixed inset-x-0 top-0" : "sticky top-0"}

  transition-all duration-300 ease-in-out

  ${
    isTransparent
      ? `
        border-b border-transparent
        bg-linear-to-b from-surface-search/45 to-transparent


      `
      : `
        border-b border-border-default
        bg-surface-elevated/95
        shadow-memora-sm
        backdrop-blur-md
        backdrop-saturate-150
      `
  }
`}
    >
      <div
        className="
          mx-auto grid min-h-20
          w-[calc(100%-48px)] max-w-7xl
          grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]
          items-center gap-4
        "
      >
        {/* NAVIGATION */}

    <nav
  aria-label="ناوبری اصلی"
  className="flex min-w-0 items-center gap-2 xl:gap-4"
>
  {navigation.map((item) => (
    <Link
      key={item.href}
      href={item.href}
      aria-current={pathname === item.href ? "page" : undefined}
      className={`${navigationLinkClass} ${pathname === item.href ? "font-semibold after:scale-x-100" : ""}`}
    >
      {item.label}
    </Link>
  ))}
</nav>

        {/* LOGO */}
<Link
  href={ROUTES.HOME}
  aria-label="ممورا، صفحه اصلی"
  className="group flex flex-col items-center gap-2 py-3"
>
  {/* MAIN LOGO */}

  <div className="flex items-center gap-4">

    {/* LEFT LINE */}

  <span
      aria-hidden="true"
      className="
        h-px w-4 xl:w-8 2xl:w-14
        bg-linear-to-l
        from-transparent
        to-text-primary
      "
    />
    <span
      className="
      font-serif
        whitespace-nowrap
        text-xl xl:text-[32px]
        leading-none
        tracking-[0.18em]
        text-text-primary
      "
    >
      MEMORA
    </span>

    {/* RIGHT LINE */}

  <span
      aria-hidden="true"
      className="
        h-px w-4 xl:w-8 2xl:w-14
        bg-linear-to-r
        from-transparent
        to-text-primary/80
      "
    />
  </div>

  {/* SUBTITLE */}

  <div className="flex items-center gap-2">

    <span
      aria-hidden="true"
      className="h-px w-2 bg-text-primary/30"
    />

    <span
      className="
        whitespace-nowrap
        text-[8px]
        tracking-[0.22em]
        text-text-primary
      "
    >
      THE FRAGRANCE HOUSE
    </span>

    <span
      aria-hidden="true"
      className="h-px w-2 bg-text-primary/30"
    />

  </div>
</Link>

        {/* ACTIONS */}

        <div
          className="flex flex-row-reverse min-w-0 items-center justify-end gap-1 text-text-primary"
        >
          <Link
            href={ROUTES.ACCOUNT}
            aria-label="حساب من"
            className={iconClass}
          >
            <NavIcon name="user" />
          </Link>

          <Link
            href={ROUTES.FAVORITES}
            aria-label="علاقه‌مندی‌ها"
            className={iconClass}
          >
            <NavIcon name="heart" />
          </Link>

          <Link
            href={ROUTES.CART}
            aria-label={`سبد خرید، ${cartCount} کالا`}
            className={iconClass}
          >
            <NavIcon name="bag" />

            {cartCount > 0 && (
              <span
                className="
                  absolute right-0 top-0
                  grid min-w-4 place-items-center
                  rounded-full bg-brand-primary px-1
                  text-[10px] leading-4 text-text-inverse
                "
              >
                {cartCount > 99
                  ? "۹۹+"
                  : cartCount.toLocaleString("fa-IR")}
              </span>
            )}
          </Link>

          {/* SEARCH */}

          <SearchBox
            action="/search"
            placeholder="جست‌وجو ..."
            label="جست‌وجو"
            variant="luxury"
            shape="pill"
            size="md"
            required
            className="mx-auto min-w-0 max-w-48 xl:max-w-56"
          />
        </div>
      </div>
    </div>
  );
}
