"use client";

import { useState } from "react";
import Image from "next/image";
import { FiImage } from "react-icons/fi";
import ProductFavoriteButton from "@/features/favorites/components/ProductFavoriteButton";

export default function ProductImage({
  product,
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
    <div data-product-media="true" className={`relative h-[clamp(125px,calc(34vw_+_5px),165px)] sm:h-[150px] lg:h-[155px] overflow-hidden rounded-lg bg-surface-card ${isMobileList ? "max-sm:h-auto max-sm:min-h-[141px] max-sm:w-[40%] max-sm:shrink-0" : isCarousel ? "max-sm:h-[clamp(125px,calc(34vw_+_5px),155px)]" : ""}`}>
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

      <ProductFavoriteButton
        productId={product.id}
        appearance="plain"
        className={`absolute right-1 top-1 z-20 grid size-11 cursor-pointer place-items-center rounded-full bg-surface-card/90 text-brand-ink transition-colors hover:text-product-favorite focus-visible:outline-2 focus-visible:outline-border-focus sm:right-2 sm:top-2 ${isMobileList ? "max-sm:top-0 max-sm:right-0" : ""}`}
      />

      {hasImage && primary?.isIllustration && (
        <span className="pointer-events-none absolute bottom-1 start-1 z-10 rounded bg-surface-card/95 px-1.5 py-0.5 text-[10px] font-medium leading-4 text-text-secondary">تصویر نمونه</span>
      )}
      {children}
    </div>
  );
}
