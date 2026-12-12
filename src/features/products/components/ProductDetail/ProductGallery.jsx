"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { FiHeart, FiShare2 } from "react-icons/fi";
import Button from "@/components/ui/Button/Button";

function getGalleryImages(product) {
  if (Array.isArray(product.images)) {
    const normalizedImages = product.images
      .filter((image) => image && typeof image.url === "string" && image.url.length > 0)
      .map((image, index) => ({
        ...image,
        id: image.id ?? `${product.id}-image-${index}`,
        alt: image.alt || `${product.brand} ${product.name}`,
        position: image.position ?? index,
      }))
      .sort((first, second) => first.position - second.position);

    if (normalizedImages.length > 0) return normalizedImages;
  }

  if (!product.image) return [];

  return [
    {
      id: `${product.id}-primary-image`,
      url: product.image,
      alt: `${product.brand} ${product.name}`,
      label: "نمای اصلی",
      position: 0,
      isPrimary: true,
    },
  ];
}

export default function ProductGallery({
  product,
  isFavorite: controlledFavorite,
  onToggleFavorite,
}) {
  const images = useMemo(() => getGalleryImages(product), [product]);
  const primaryImage = images.find((image) => image.isPrimary) ?? images[0] ?? {
    id: `${product.id}-no-image`,
    url: null,
    alt: `تصویری برای ${product.name} ثبت نشده است`,
    label: "تصویر موجود نیست",
  };
  const [selectedImageId, setSelectedImageId] = useState(primaryImage.id);
  const [localFavorite, setLocalFavorite] = useState(false);
  const [shareMessage, setShareMessage] = useState("");

  const selectedImage =
    images.find((image) => image.id === selectedImageId) ?? primaryImage;
  const selectedIndex = Math.max(
    0,
    images.findIndex((image) => image.id === selectedImage.id),
  );
  const isFavorite =
    typeof controlledFavorite === "boolean" ? controlledFavorite : localFavorite;

  function handleFavorite() {
    if (onToggleFavorite) {
      onToggleFavorite(product.id);
      return;
    }

    setLocalFavorite((current) => !current);
  }

  async function handleShare() {
    setShareMessage("");
    const shareData = {
      title: `${product.brand} ${product.name}`,
      text: product.shortDescription ?? product.name,
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (error) {
        if (error?.name !== "AbortError") {
          setShareMessage("اشتراک‌گذاری انجام نشد.");
        }
      }
      return;
    }

    try {
      await navigator.clipboard.writeText(shareData.url);
      setShareMessage("پیوند محصول کپی شد.");
    } catch {
      setShareMessage("کپی پیوند در این مرورگر پشتیبانی نمی‌شود.");
    }
  }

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
            type="button"
            aria-label={isFavorite ? "حذف از علاقه‌مندی‌ها" : "افزودن به علاقه‌مندی‌ها"}
            aria-pressed={isFavorite}
            onClick={handleFavorite}
            className="size-10 min-h-10 rounded-full px-0 shadow-memora-sm"
          >
            <FiHeart
              aria-hidden="true"
              size={18}
              className={isFavorite ? "fill-product-favorite text-product-favorite" : ""}
            />
          </Button>
          <Button
            variant="subtle"
            type="button"
            aria-label="اشتراک‌گذاری محصول"
            onClick={handleShare}
            className="size-10 min-h-10 rounded-full px-0 shadow-memora-sm"
          >
            <FiShare2 aria-hidden="true" size={18} />
          </Button>
        </div>

        <div className="relative mx-auto aspect-[4/4.15] w-full max-w-[660px]">
          {selectedImage.url ? (
            <Image
              key={selectedImage.id}
              src={selectedImage.url}
              alt={selectedImage.alt || `${product.brand} ${product.name}`}
              fill
              preload={selectedIndex === 0}
              sizes="(max-width: 1023px) 100vw, 52vw"
              className="object-contain p-3 sm:p-5 lg:p-7"
              style={
                selectedImage.rotationDegrees
                  ? { transform: `rotate(${selectedImage.rotationDegrees}deg)` }
                  : undefined
              }
            />
          ) : (
            <div className="grid h-full place-items-center px-6 text-center text-sm text-text-muted">
              تصویر این محصول هنوز در کاتالوگ ثبت نشده است.
            </div>
          )}
        </div>

        <span className="absolute bottom-4 left-4 rounded-full border border-border-subtle bg-surface-card/90 px-3 py-1 text-[11px] font-medium text-text-secondary backdrop-blur-sm sm:bottom-5 sm:left-5">
          {selectedImage.label || "نمای محصول"}
        </span>
      </div>

      {images.length > 1 && (
        <div
          role="group"
          aria-label="انتخاب تصویر محصول"
          className="mt-3 flex gap-3 overflow-x-auto px-1 pb-1"
        >
          {images.map((image, index) => {
            const isSelected = image.id === selectedImage.id;

            return (
              <button
                key={image.id}
                type="button"
                aria-label={`نمایش تصویر ${index + 1}: ${image.label || image.alt}`}
                aria-pressed={isSelected}
                onClick={() => setSelectedImageId(image.id)}
                className={`relative size-[68px] shrink-0 overflow-hidden rounded-xl border bg-surface-card transition-colors sm:size-20 ${
                  isSelected
                    ? "border-2 border-brand-primary"
                    : "border-border-subtle hover:border-border-strong"
                } focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus`}
              >
                <Image
                  src={image.url}
                  alt=""
                  fill
                  sizes="80px"
                  className="object-contain p-1.5"
                  style={
                    image.rotationDegrees
                      ? { transform: `rotate(${image.rotationDegrees}deg)` }
                      : undefined
                  }
                />
              </button>
            );
          })}
        </div>
      )}

      <div className="mt-3 flex items-center justify-between px-1 text-xs text-text-muted">
        <span>نمای محصول</span>
        <span className="font-medium tabular-nums">
          {(images.length ? selectedIndex + 1 : 0).toLocaleString("fa-IR")} / {images.length.toLocaleString("fa-IR")}
        </span>
      </div>

      <p aria-live="polite" className="sr-only">
        {shareMessage}
      </p>
    </section>
  );
}
