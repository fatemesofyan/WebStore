"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import NavIcon from "../NavIcon";

const categories = [
  { label: "عطر زنانه", href: "/category/women" },
  { label: "عطر مردانه", href: "/category/men" },
  { label: "عطر یونیسکس", href: "/category/unisex" },
  { label: "برندها", href: "/brands" },
  { label: "ست هدیه", href: "/category/gift-sets" },
];

export default function MobileCategoriesModal({
  open,
  onClose,
  tabs,
  cartCount = 0,
}) {
  const dialogRef = useRef(null);

  // =====================================
  // MODAL CONTROL + BODY SCROLL LOCK
  // =====================================

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (!open) {
      if (dialog.open) dialog.close();
      return;
    }

    if (!dialog.open) {
      dialog.showModal();
    }

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  return (
    <dialog
      id="mobile-categories"
      ref={dialogRef}
      dir="rtl"
      aria-labelledby="mobile-categories-title"
      onCancel={onClose}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      className="
        fixed inset-0 m-0
        h-dvh max-h-none w-full max-w-none
        overflow-hidden border-0 bg-transparent p-0
        text-text-primary
        backdrop:bg-surface-overlay/40
        lg:hidden
      "
    >
      {/* =====================================
          MODAL CONTAINER
      ===================================== */}

      <div
        className="
          pointer-events-none
          absolute inset-x-0 bottom-0
          flex flex-col items-center
        "
      >
        {/* =====================================
            CATEGORY PANEL
        ===================================== */}

        <section
          className="
            pointer-events-auto
            max-h-[70dvh]
            w-full max-w-180
            overflow-y-auto
            rounded-t-3xl
            bg-surface-elevated
            p-5 shadow-memora-xl
            sm:p-6
          "
        >
          {/* DRAG HANDLE */}

          <div
            aria-hidden="true"
            className="
              mx-auto mb-4 h-1 w-10
              rounded-full bg-border-strong
            "
          />

          {/* =====================================
              MODAL HEADER
          ===================================== */}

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
              onClick={onClose}
              className="
                grid size-11 place-items-center
                rounded-full
                transition-colors

                hover:bg-accent-gold-soft

                focus-visible:outline-2
                focus-visible:outline-border-focus
              "
            >
              <NavIcon name="close" />
            </button>
          </div>

          {/* =====================================
              CATEGORY LINKS
          ===================================== */}

          <nav aria-label="دسته‌بندی عطرها">
            {categories.map((category) => (
              <Link
                key={category.href}
                href={category.href}
                onClick={onClose}
                className="
                  flex min-h-16 items-center
                  justify-between

                  border-b border-border-subtle
                  px-2 text-sm

                  transition-colors

                  last:border-b-0

                  hover:bg-accent-gold-soft
                  hover:text-brand-ink
                "
              >
                <span>{category.label}</span>

                <NavIcon
                  name="chevron"
                  className="size-4"
                />
              </Link>
            ))}
          </nav>
        </section>

        {/* =====================================
            BOTTOM NAVIGATION
        ===================================== */}

        <nav
          aria-label="مسیرهای اصلی"
          className="
            pointer-events-auto
            w-full

            border-t border-accent-gold-muted/35
            bg-surface-elevated

            pb-[env(safe-area-inset-bottom)]
          "
        >
          <div
            className="
              mx-auto grid h-16
              max-w-180 grid-cols-4
            "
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
                    className="
                      flex flex-col
                      items-center justify-center
                      gap-1

                      text-[11px]
                      font-semibold
                      text-brand-ink
                    "
                  >
                    <NavIcon
                      name={tab.icon}
                      className="size-6"
                    />

                    <span>{tab.label}</span>
                  </button>
                );
              }

              return (
                <Link
                  key={tab.href}
                  href={tab.href}
                  onClick={onClose}
                  className="
                    flex flex-col
                    items-center justify-center
                    gap-1

                    text-[11px]
                    text-text-secondary
                  "
                >
                  <span className="relative">
                    <NavIcon
                      name={tab.icon}
                      className="size-6"
                    />

                    {tab.icon === "bag" &&
                      cartCount > 0 && (
                        <span
                          className="
                            absolute -right-2 -top-1
                            grid min-w-4 place-items-center
                            rounded-full
                            bg-brand-primary px-1
                            text-[9px] leading-4
                            text-text-inverse
                          "
                        >
                          {cartCount > 99
                            ? "۹۹+"
                            : cartCount.toLocaleString(
                                "fa-IR"
                              )}
                        </span>
                      )}
                  </span>

                  <span>{tab.label}</span>
                </Link>
              );
            })}
          </div>
        </nav>
      </div>
    </dialog>
  );
}