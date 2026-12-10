import Image from "next/image";
import { FiHeart, FiShare2 } from "react-icons/fi";
import Button from "@/components/ui/Button/Button";

export default function ProductGallery({ product }) {
  return (
    <section dir="rtl" aria-label="گالری تصاویر محصول" className="min-w-0">
      <div className="relative isolate overflow-hidden rounded-3xl border border-border-subtle bg-surface-section p-3 sm:p-5 lg:p-7">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,rgba(255,255,255,0.92)_0%,rgba(248,244,238,0.55)_54%,rgba(232,222,214,0.25)_100%)]"
        />

        <div className="absolute right-5 top-5 z-10 flex items-center gap-2 sm:right-6 sm:top-6">
          <Button
            variant="subtle"
            aria-label="افزودن به علاقه‌مندی‌ها"
            className="size-10 min-h-10 rounded-full px-0 shadow-memora-sm"
          >
            <FiHeart aria-hidden="true" size={18} />
          </Button>
          <Button
            variant="subtle"
            aria-label="اشتراک‌گذاری محصول"
            className="size-10 min-h-10 rounded-full px-0 shadow-memora-sm"
          >
            <FiShare2 aria-hidden="true" size={18} />
          </Button>
        </div>

        <div className="relative mx-auto aspect-[4/4.15] w-full max-w-[660px]">
          <Image
            src={product.image}
            alt={`${product.brand} ${product.name}`}
            fill
            priority
            sizes="(max-width: 1023px) 100vw, 52vw"
            className="object-contain p-3 sm:p-5 lg:p-7"
          />
        </div>

        <span className="absolute bottom-4 left-4 rounded-full border border-border-subtle bg-surface-card/90 px-3 py-1 text-[11px] font-medium text-text-secondary backdrop-blur-sm sm:bottom-5 sm:left-5">
          تصویر اصلی محصول
        </span>
      </div>

      <div className="mt-3 flex items-center justify-between px-1 text-xs text-text-muted">
        <span>نمای محصول</span>
        <span className="font-medium tabular-nums">۰۱ / ۰۱</span>
      </div>
    </section>
  );
}
