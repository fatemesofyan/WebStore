"use client";

import useProductGallery from "../../../hooks/useProductGallery";
import ProductThumbnails from "./ProductThumbnails";
import Image from "next/image";
import { FiHeart, FiShare2, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import Button from "@/components/ui/Button/Button";

function ProductMainImage({ selectedImage, primaryImageId, failed, onError }) {
  return (
    <div className="relative aspect-square w-full max-h-[min(360px,52svh)] sm:max-h-[560px]">
      {selectedImage?.url && !failed ? (
        <Image
          key={selectedImage.id}
          onError={onError}
          src={selectedImage.url}
          alt={selectedImage.alt}
          fill
          preload={selectedImage.id === primaryImageId}
          sizes="(max-width: 1023px) 100vw, 52vw"
          className="object-contain object-center"
          style={
            selectedImage.rotationDegrees
              ? { transform: `rotate(${selectedImage.rotationDegrees}deg)` }
              : undefined
          }
        />
      ) : (
        <div className="grid h-full place-items-center px-6 text-center text-sm text-text-muted">
          {failed ? "بارگذاری تصویر انجام نشد." : "تصویر این محصول هنوز در کاتالوگ ثبت نشده است."}
        </div>
      )}
    </div>
  );
}

function ProductGalleryActions({ isFavorite, handleFavorite, handleShare }) {
  return (
    <div className="absolute right-3 top-3 z-10 flex items-center gap-2 sm:right-4 sm:top-4">
      <Button
        variant="subtle"
        type="button"
        aria-label={isFavorite ? "حذف از علاقه‌مندی‌ها" : "افزودن به علاقه‌مندی‌ها"}
        aria-pressed={isFavorite}
        onClick={handleFavorite}
        className="size-11 sm:size-10 shrink-0 min-h-11! sm:min-h-10! rounded-full! px-0! shadow-memora-sm"
      >
        <FiHeart
          aria-hidden="true"
          size={18}
          className={`shrink-0 ${isFavorite ? "fill-product-favorite text-product-favorite" : ""}`}
        />
      </Button>
      <Button
        variant="subtle"
        type="button"
        aria-label="اشتراک‌گذاری محصول"
        onClick={handleShare}
        className="size-11 sm:size-10 shrink-0 min-h-11! sm:min-h-10! rounded-full! px-0! shadow-memora-sm"
      >
        <FiShare2 aria-hidden="true" size={18} className="shrink-0" />
      </Button>
    </div>
  );
}

export default function ProductGallery({ product, isFavorite, onToggleFavorite }) {
  const gallery = useProductGallery({ product, controlledFavorite: isFavorite, onToggleFavorite });
  const { images, selectedImage, selectedIndex } = gallery;
  return (
    <section dir="rtl" aria-label="گالری تصاویر محصول" className="mx-auto w-full min-w-0 max-w-[560px]">
      <div className="relative isolate overflow-hidden rounded-2xl border border-border-default bg-surface-card">
        <ProductGalleryActions isFavorite={gallery.isFavorite} handleFavorite={gallery.toggleFavorite} handleShare={gallery.share} />
        {images.length > 1 && (
          <div className="pointer-events-none absolute inset-x-3 top-1/2 z-10 flex -translate-y-1/2 justify-between sm:inset-x-5" dir="ltr">
            <button type="button" aria-label="تصویر قبلی" onClick={() => gallery.setSelectedId(images[(selectedIndex - 1 + images.length) % images.length].id)} className="pointer-events-auto grid size-11 sm:size-10 place-items-center rounded-full border border-border-default bg-surface-card text-brand-primary transition-colors hover:border-brand-primary focus-visible:outline-2 focus-visible:outline-border-focus"><FiChevronLeft size={20} /></button>
            <button type="button" aria-label="تصویر بعدی" onClick={() => gallery.setSelectedId(images[(selectedIndex + 1) % images.length].id)} className="pointer-events-auto grid size-11 sm:size-10 place-items-center rounded-full border border-border-default bg-surface-card text-brand-primary transition-colors hover:border-brand-primary focus-visible:outline-2 focus-visible:outline-border-focus"><FiChevronRight size={20} /></button>
          </div>
        )}
        <ProductMainImage selectedImage={selectedImage} primaryImageId={gallery.primaryImage?.id}
          failed={gallery.failedIds.includes(selectedImage?.id)} onError={() => gallery.markFailed(selectedImage.id)} />
      </div>
      {selectedImage?.isIllustration && (
        <p className="mt-2 text-sm leading-6 text-text-secondary" role="note">تصویر نمونه تولیدشده با هوش مصنوعی؛ عکس و بسته‌بندی کالای واقعی هنوز تأیید نشده است.</p>
      )}
      {images.length > 1 && <ProductThumbnails images={images} selectedImageId={selectedImage?.id}
        onSelect={gallery.setSelectedId} failedIds={gallery.failedIds} onError={gallery.markFailed} />}
      {images.length > 0 && (
        <div className="mt-1.5 sm:mt-2 flex items-center justify-between px-1 text-sm text-text-secondary" aria-live="polite">
          <span>{selectedImage?.label || "نمای محصول"}</span>
          {images.length > 1 && <span className="font-medium tabular-nums" dir="ltr">
            {(selectedIndex + 1).toLocaleString("fa-IR")} / {images.length.toLocaleString("fa-IR")}
          </span>}
        </div>
      )}
      <p role="status" className={gallery.shareMessage ? "mt-2 text-xs text-text-secondary" : "sr-only"}>{gallery.shareMessage}</p>
    </section>
  );
}
