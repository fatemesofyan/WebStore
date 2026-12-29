import { useEffect, useRef } from "react";
import { ModalBottomNav } from "./MobileBottomNav";
import NavIcon from "../NavIcon";
import Link from "next/link";
import { ROUTES } from "@/config/routes";
import { desktopNavigation } from "../../navigationConfig";

function MobileCategoryList({ categories, onClose }) {
  return (
    <nav aria-label="دسته‌بندی عطرها">
      {categories.map((category) => (
        <Link
          key={category.id}
          href={category.href}
          onClick={onClose}
          className="flex min-h-16 items-center justify-between border-b border-border-subtle px-2 text-sm transition-colors last:border-b-0 hover:bg-accent-gold-soft hover:text-brand-ink"
        >
          <span>{category.label}</span>

          <NavIcon
            name="chevron"
            className="size-4"
          />
        </Link>
      ))}
    </nav>
  );
}

export default function MobileCategoriesModal({
  open,
  onClose,
  tabs,
  categories = [],
  cartCount = 0,
  favoriteCount = 0,
}) {
  const dialogRef = useRef(null);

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
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onClose={(event) => { if (open && !event.currentTarget.open) onClose(); }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-hidden border-0 bg-transparent p-0 text-text-primary backdrop:bg-surface-overlay/40 lg:hidden"
    >

      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col items-center"
      >

        <section
          className="pointer-events-auto max-h-[70dvh] w-full max-w-180 overflow-y-auto rounded-t-3xl bg-surface-elevated p-5 shadow-memora-xl sm:p-6"
        >

          <div
            aria-hidden="true"
            className="mx-auto mb-4 h-1 w-10 rounded-full bg-border-strong"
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
              onClick={onClose}
              className="grid size-11 place-items-center rounded-md transition-colors hover:bg-accent-gold-soft focus-visible:outline-2 focus-visible:outline-border-focus"
            >
              <NavIcon name="close" />
            </button>
          </div>

          <MobileCategoryList categories={[...categories, ...desktopNavigation.filter(item => [ROUTES.PRODUCTS, ROUTES.PERFUME_FINDER, ROUTES.BLOG].includes(item.href)).map(item => ({ ...item, id: item.href }))]} onClose={onClose} />
          <Link href={ROUTES.FAVORITES} onClick={onClose}
            aria-label={`علاقه‌مندی‌ها، ${favoriteCount} محصول`}
            className="flex min-h-12 items-center gap-3 border-t border-border-subtle px-2 text-sm text-brand-ink focus-visible:outline-2 focus-visible:outline-border-focus">
            <NavIcon name="heart" className="size-5" />
            علاقه‌مندی‌ها
            <span className="ms-auto">{favoriteCount.toLocaleString("fa-IR")}</span>
          </Link>
        </section>

        <ModalBottomNav tabs={tabs} cartCount={cartCount} onClose={onClose} />
      </div>
    </dialog>
  );
}
