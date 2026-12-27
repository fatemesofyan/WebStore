import { useState } from "react";
import Image from "next/image";
import { FiHeart, FiImage } from "react-icons/fi";

export default function ProductImage({
  product,
  isFavorite = false,
  onToggleFavorite,
  favoriteDisabled = false,
  children,
  eager = false,
  mobileLayout = "grid",
}) {
  const isMobileList = mobileLayout === "list";
  const isCarousel = mobileLayout === "carousel";
  const [failedSource, setFailedSource] = useState(null);
  // An explicit empty gallery means that no product image has been verified.
  const gallery = Array.isArray(product.images) ? product.images : null;
  const primary = gallery?.find((image) => image?.isPrimary && image.url)
    ?? gallery?.find((image) => image?.url);
  const source = gallery ? primary?.url : product.image;
  const hasImage = typeof source === "string" &&
    /^(\/(?!\/)|https:\/\/)/.test(source) &&
    !source.includes("\\") && source !== failedSource;

  return (
    <div data-product-media="true" className={`relative h-[clamp(120px,34vw,160px)] sm:h-[145px] lg:h-[150px] overflow-hidden rounded-lg bg-surface-card ${isMobileList ? "max-sm:h-auto max-sm:min-h-[136px] max-sm:w-[40%] max-sm:shrink-0" : isCarousel ? "max-sm:h-[clamp(120px,34vw,150px)]" : ""}`}>
      {hasImage ? (
        <Image
          src={source}
          alt={primary?.alt || product.name}
          fill
          draggable={false}
          loading={eager ? "eager" : "lazy"}
          sizes={isCarousel
            ? "(max-width: 374px) 60vw, (max-width: 639px) 48vw, (max-width: 1023px) 32vw, (max-width: 1279px) 25vw, 20vw"
            : `${isMobileList ? "(max-width: 639px) 40vw, " : ""}(max-width: 1023px) 50vw, (max-width: 1279px) 33vw, 25vw`}
          onError={() => setFailedSource(source)}
          className={`object-contain p-1 transition-transform duration-300 motion-safe:group-hover:scale-[1.025] motion-reduce:transform-none ${isMobileList ? "max-sm:pt-5 max-sm:pb-4" : ""}`}
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-1.5 bg-surface-card px-2 text-center text-text-secondary">
          <FiImage aria-hidden="true" size={22} className="text-brand-primary" />
          <span className="text-xs leading-5">تصویر محصول ثبت نشده</span>
        </div>
      )}

      {typeof onToggleFavorite === "function" && (
        <button
          type="button"
          aria-label={isFavorite ? "حذف از علاقه‌مندی‌ها" : "افزودن به علاقه‌مندی‌ها"}
          aria-pressed={isFavorite}
          disabled={favoriteDisabled}
          onClick={onToggleFavorite}
          className={`absolute right-1 top-1 z-20 grid size-11 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 place-items-center rounded-full bg-surface-card/90 text-brand-ink transition-colors hover:text-product-favorite focus-visible:outline-2 focus-visible:outline-border-focus sm:right-2 sm:top-2 ${isMobileList ? "max-sm:top-0 max-sm:right-0" : ""}`}
        >
          <FiHeart aria-hidden="true" size={18} className={isFavorite ? "fill-product-favorite text-product-favorite" : ""} />
        </button>
      )}

      {hasImage && primary?.isIllustration && (
        <span className="pointer-events-none absolute bottom-1 start-1 z-10 rounded bg-surface-card/95 px-1.5 py-0.5 text-[10px] font-medium leading-4 text-text-secondary">تصویر نمونه</span>
      )}
      {children}
    </div>
  );
}
