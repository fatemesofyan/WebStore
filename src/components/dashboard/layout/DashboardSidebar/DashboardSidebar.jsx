"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  FiHome,
  FiShoppingBag,
  FiPackage,
  FiUsers,
  FiGrid,
  FiTag,
  FiArchive,
  FiSettings,
} from "react-icons/fi";

const menuItems = [
  {
    title: "نمای کلی",
    href: "/dashboard",
    icon: FiHome,
  },
  {
    title: "سفارش‌ها",
    href: "/dashboard/orders",
    icon: FiShoppingBag,
  },
  {
    title: "محصولات",
    href: "/dashboard/products",
    icon: FiPackage,
  },
  {
    title: "دسته‌بندی‌ها",
    href: "/dashboard/categories",
    icon: FiGrid,
  },
  {
    title: "برندها",
    href: "/dashboard/brands",
    icon: FiTag,
  },
  {
    title: "مشتریان",
    href: "/dashboard/customers",
    icon: FiUsers,
  },
  {
    title: "انبار",
    href: "/dashboard/inventory",
    icon: FiArchive,
  },
  {
    title: "تنظیمات",
    href: "/dashboard/settings",
    icon: FiSettings,
  },
];

export default function DashboardSidebar() {
  const pathname = usePathname();

  return (
    <aside
      dir="rtl"
      className="
        fixed inset-y-0 right-0 z-40
        hidden w-64
        flex-col
        border-l border-[var(--color-border-default)]
        bg-surface-section
        lg:flex
      "
    >
      {/* BRAND */}

      <div
        className="
          flex h-20 shrink-0
          items-center
          border-b border-[var(--color-border-default)]
          px-6
        "
      >
        <div className="flex flex-col">
          <span
            className="
              font-[Georgia,serif]
              text-2xl tracking-[0.18em]
              text-text-primary
            "
          >
            MEMORA
          </span>

          <span
            className="
              mt-1 text-[8px]
              tracking-[0.2em]
              text-text-muted
            "
          >
            ADMINISTRATION PANEL
          </span>
        </div>
      </div>

      {/* NAVIGATION */}

      <nav className="flex-1 overflow-y-auto px-3 py-6">

        <p
          className="
            mb-4 px-3
            text-xs font-semibold
            text-text-muted
          "
        >
          مدیریت فروشگاه
        </p>

        <div className="space-y-1">

          {menuItems.map((item) => {
            const Icon = item.icon;

            const isActive =
              item.href === "/dashboard"
                ? pathname === item.href
                : pathname === item.href ||
                  pathname.startsWith(`${item.href}/`);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`
                  flex items-center gap-3
                  rounded-lg px-3 py-3
                  text-sm font-medium
                  transition-colors duration-200

                  ${
                    isActive
                      ? "bg-brand-primary-soft text-brand-primary"
                      : "text-text-secondary hover:bg-surface-hover hover:text-text-primary"
                  }
                `}
              >
                <Icon
                  size={19}
                  strokeWidth={1.7}
                  className="shrink-0"
                />

                <span>{item.title}</span>
              </Link>
            );
          })}

        </div>
      </nav>

      {/* FOOTER */}

      <div
        className="
          border-t border-[var(--color-border-default)]
          p-4
        "
      >
        <p className="text-xs text-text-muted">
          Memora © 2026
        </p>
      </div>
    </aside>
  );
}