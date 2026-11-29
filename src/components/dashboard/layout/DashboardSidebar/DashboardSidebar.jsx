"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  FiArchive,
  FiBarChart2,
  FiChevronDown,
  FiFileText,
  FiGift,
  FiHome,
  FiMessageSquare,
  FiPackage,
  FiSettings,
  FiShoppingBag,
  FiTag,
  FiUsers,
} from "react-icons/fi";

// ==========================================
// SIDEBAR MENU ITEMS
// ==========================================

const menuItems = [
  {
    title: "محصولات",
    icon: FiPackage,
    links: [
      ["لیست محصولات", "/dashboard/products"],
      ["افزودن محصول", "/dashboard/products/new"],
      ["دسته‌بندی‌ها", "/dashboard/categories"],
    ],
  },
  {
    title: "سفارش‌ها",
    icon: FiShoppingBag,
    links: [
      ["همه سفارش‌ها", "/dashboard/orders"],
      ["سفارش‌های جدید", "/dashboard/orders/new"],
      ["مرجوعی‌ها", "/dashboard/orders/returns"],
    ],
  },
  {
    title: "مشتریان",
    icon: FiUsers,
    links: [
      ["لیست مشتریان", "/dashboard/customers"],
      ["مشتریان وفادار", "/dashboard/customers/loyal"],
    ],
  },
  {
    title: "برندها",
    icon: FiTag,
    links: [
      ["لیست برندها", "/dashboard/brands"],
      ["افزودن برند", "/dashboard/brands/new"],
    ],
  },
  {
    title: "انبار",
    icon: FiArchive,
    links: [
      ["موجودی کالا", "/dashboard/inventory"],
      ["کالاهای رو به اتمام", "/dashboard/inventory/low-stock"],
    ],
  },
  {
    title: "تخفیف‌ها",
    icon: FiGift,
    links: [
      ["کد تخفیف", "/dashboard/discounts/codes"],
      ["کمپین‌های فروش", "/dashboard/discounts/campaigns"],
    ],
  },
  {
    title: "نظرات",
    icon: FiMessageSquare,
    links: [
      ["نظرات محصولات", "/dashboard/reviews"],
      ["نظرات تأییدنشده", "/dashboard/reviews/pending"],
    ],
  },
  {
    title: "محتوا",
    icon: FiFileText,
    links: [
      ["بنرها", "/dashboard/content/banners"],
      ["صفحات سایت", "/dashboard/content/pages"],
      ["مقالات", "/dashboard/content/articles"],
    ],
  },
  {
    title: "گزارش‌ها",
    icon: FiBarChart2,
    links: [
      ["فروش", "/dashboard/reports/sales"],
      ["محصولات پرفروش", "/dashboard/reports/top-products"],
      ["عملکرد مشتریان", "/dashboard/reports/customers"],
    ],
  },
  {
    title: "تنظیمات",
    icon: FiSettings,
    links: [
      ["تنظیمات فروشگاه", "/dashboard/settings"],
      ["کاربران و دسترسی‌ها", "/dashboard/settings/access"],
    ],
  },
];

// ==========================================
// DASHBOARD SIDEBAR
// ==========================================

export default function DashboardSidebar() {
  const pathname = usePathname();

  const dashboardActive = pathname === "/dashboard";

  return (
    <aside
      className="
        sticky top-0 hidden
        h-dvh
        flex-col self-start
        border-e border-border-default
        bg-surface-elevated
        lg:flex
      "
    >
      <nav
        aria-label="منوی مدیریت فروشگاه"
        className="min-h-0 flex-1 overflow-y-auto p-3"
      >
        <ul className="space-y-1">

          {/* DASHBOARD */}

          <li>
            <Link
              href="/dashboard"
              aria-current={dashboardActive ? "page" : undefined}
              className={`
                flex w-full items-center gap-3
                rounded-lg px-3 py-2.5
                text-start text-sm font-medium
                transition-colors
                ${
                  dashboardActive
                    ? "bg-brand-primary-soft text-brand-primary"
                    : "text-text-secondary hover:bg-surface-section hover:text-text-primary"
                }
              `}
            >
              <FiHome
                aria-hidden="true"
                className="size-4.5 shrink-0"
              />

              <span className="flex-1">
                داشبورد
              </span>
            </Link>
          </li>

          {/* MENU GROUPS */}

          {menuItems.map((item, index) => (
            <SidebarGroup
              key={item.title}
              item={item}
              panelId={`dashboard-nav-${index}`}
              pathname={pathname}
            />
          ))}

        </ul>
      </nav>

      {/* FOOTER */}

      <footer
        className="
          shrink-0
          border-t border-border-default
          p-4 text-xs text-text-muted
        "
      >
        Memora © 2026
      </footer>
    </aside>
  );
}

// ==========================================
// SIDEBAR GROUP
// ==========================================

function SidebarGroup({ item, panelId, pathname }) {
  const { title, icon: Icon, links } = item;

  const isActive = links.some(([, href]) =>
    pathname === href ||
    (href !== "/dashboard" && pathname?.startsWith(`${href}/`))
  );

  const [isOpen, setIsOpen] = useState(isActive);

  // Automatically open active menu group after navigation

  useEffect(() => {
    if (isActive) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setIsOpen(true);
    }
  }, [isActive]);

  return (
    <li>

      {/* GROUP HEADER */}

      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={() => setIsOpen((open) => !open)}
        className={`
          flex w-full items-center gap-3
          rounded-lg px-3 py-2.5
          text-start text-sm font-medium
          transition-colors
          ${
            isActive
              ? "bg-brand-primary-soft text-brand-primary"
              : "text-text-secondary hover:bg-surface-section hover:text-text-primary"
          }
        `}
      >
        <Icon
          aria-hidden="true"
          className="size-4.5 shrink-0"
        />

        <span className="flex-1">
          {title}
        </span>

        <FiChevronDown
          aria-hidden="true"
          className={`
            size-4 shrink-0
            transition-transform duration-200
            ${isOpen ? "rotate-180" : ""}
          `}
        />
      </button>

      {/* GROUP LINKS */}

      <ul
        id={panelId}
        hidden={!isOpen}
        className="
          my-1 ms-5
          space-y-0.5
          border-s border-border-default
          ps-2
        "
      >
        {links.map(([label, href]) => {
          const isCurrentPage = pathname === href;

          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={isCurrentPage ? "page" : undefined}
                className={`
                  block rounded-md
                  px-3 py-2
                  text-sm
                  transition-colors
                  ${
                    isCurrentPage
                      ? "bg-brand-primary-soft font-semibold text-brand-primary"
                      : "text-text-secondary hover:bg-surface-section hover:text-text-primary"
                  }
                `}
              >
                {label}
              </Link>
            </li>
          );
        })}
      </ul>

    </li>
  );
}