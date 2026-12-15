"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";

const informationTabs = [
  { id: "description", label: "توضیحات محصول", shortLabel: "توضیحات" },
  { id: "fragrance-notes", label: "شخصیت رایحه", shortLabel: "رایحه" },
  { id: "specifications", label: "مشخصات عطر", shortLabel: "مشخصات" },
  { id: "reviews", label: "نظرات مشتریان", shortLabel: "نظرات" },
];

function subscribe(listener) {
  window.addEventListener("hashchange", listener);
  return () => window.removeEventListener("hashchange", listener);
}
function getActiveSection() {
  const hash = window.location.hash.slice(1);
  return informationTabs.some((tab) => tab.id === hash) ? hash : "description";
}

export default function ProductInformationNavigation() {
  const activeTab = useSyncExternalStore(subscribe, getActiveSection, () => "description");
  const navRef = useRef(null);

  // Keep the sticky bar and anchor offsets aligned with the actual header height.
  useEffect(() => {
    const nav = navRef.current;
    const section = nav?.parentElement;
    const header = document.querySelector("[data-site-header]");
    if (!nav || !section || !header) return;

    function updateOffsets() {
      section.style.setProperty("--product-header-height", `${header.getBoundingClientRect().height}px`);
      section.style.setProperty("--product-nav-height", `${nav.getBoundingClientRect().height}px`);
    }

    updateOffsets();
    const observer = new ResizeObserver(updateOffsets);
    observer.observe(header);
    observer.observe(nav);
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      ref={navRef}
      aria-label="بخش‌های اطلاعات محصول"
      className="sticky top-[var(--product-header-height)] z-30 mb-4 w-full border-b border-border-default bg-surface-card"
    >
      <ul className="mx-auto grid w-full max-w-[1280px] grid-cols-4 gap-0 px-1 sm:gap-4 sm:px-6 lg:px-8">
        {informationTabs.map((tab) => {
          const isActive = activeTab === tab.id;

          return (
            <li key={tab.id}>
              <a
                href={`#${tab.id}`}
                aria-label={tab.label}
                aria-current={isActive ? "location" : undefined}
                className={`inline-flex min-h-16 w-full items-center justify-center border-b-2 px-1 text-xs sm:px-3 font-semibold transition-colors sm:min-h-[72px] sm:text-base ${isActive
                    ? "border-brand-primary text-brand-primary"
                    : "border-transparent text-text-secondary hover:border-border-strong hover:text-text-primary"
                  }`}
              >
                <span className="sm:hidden">{tab.shortLabel}</span>
                <span className="hidden sm:inline">{tab.label}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
