"use client";

import { useState } from "react";
import { FaStar } from "react-icons/fa";
import { FiMinus, FiPlus, FiShoppingBag } from "react-icons/fi";
import Button from "@/components/ui/Button/Button";
import getProductPricing from "../../utils/getProductPricing";
import ProductServiceHighlights from "./ProductServiceHighlights";

function formatPrice(value) {
  return Number(value).toLocaleString("fa-IR");
}

function getProductVariants(product) {
  if (Array.isArray(product.variants) && product.variants.length > 0) {
    return product.variants.map((variant, index) => ({
      ...variant,
      label:
        variant.label ??
        (variant.volumeMl ? `${variant.volumeMl.toLocaleString("fa-IR")} میل` : "حجم اصلی"),
      key: String(variant.id ?? `${product.id}-${variant.volumeMl ?? index}`),
    }));
  }

  const label =
    product.category === "sample"
      ? "سمپل"
      : product.category === "gift-set"
        ? "ست هدیه"
        : "حجم اصلی";

  return [
    {
      id: product.variantId ?? null,
      key: String(product.variantId ?? `${product.id}-default`),
      label,
      volumeMl: null,
      price: product.price ?? null,
      originalPrice: product.originalPrice ?? null,
      stock: Number.isFinite(product.stock) ? product.stock : null,
      isDefault: true,
    },
  ];
}

function ProductRatingSummary({ rating, reviewCount }) {
  const hasRating = Number.isFinite(rating) && rating > 0 && reviewCount > 0;

  if (!hasRating) {
    return <p className="text-xs text-text-muted">هنوز امتیازی برای این محصول ثبت نشده است.</p>;
  }

  return (
    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
      <span className="inline-flex items-center gap-1 text-product-rating" aria-hidden="true">
        <FaStar size={14} />
      </span>
      <span className="font-semibold text-text-primary">
        {rating.toLocaleString("fa-IR", { maximumFractionDigits: 1 })} از ۵
      </span>
      <a
        href="#reviews"
        className="text-text-secondary underline-offset-4 transition-colors hover:text-brand-primary hover:underline"
      >
        ({reviewCount.toLocaleString("fa-IR")} نظر مشتریان)
      </a>
    </div>
  );
}

function ProductVolumeOptions({ options, selectedKey, onSelect }) {
  if (options.length <= 1 || !options.some((option) => option.volumeMl)) return null;

  return (
    <fieldset className="space-y-3">
      <legend className="text-sm font-semibold text-text-primary">انتخاب حجم</legend>
      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        {options.map((option) => {
          const isSelected = option.key === selectedKey;

          return (
            <Button
              key={option.key}
              type="button"
              variant={isSelected ? "outline" : "subtle"}
              aria-pressed={isSelected}
              onClick={() => onSelect(option.key)}
              className={`min-h-[58px] flex-col gap-1 rounded-xl px-2 py-2 text-sm sm:min-h-14 sm:text-base ${
                isSelected ? "bg-brand-primary-soft font-bold" : "font-medium"
              }`}
            >
              <span>{option.label}</span>
            </Button>
          );
        })}
      </div>
    </fieldset>
  );
}

function ProductQuantityControl({ quantity, stock, onDecrease, onIncrease }) {
  const canChange = Number.isInteger(stock) && stock > 0;

  return (
    <div className="flex items-center justify-between gap-4">
      <span className="text-sm font-semibold text-text-primary">تعداد</span>
      <div className="flex items-center overflow-hidden rounded-xl border border-border-default bg-surface-card">
        <Button
          variant="subtle"
          type="button"
          aria-label="کاهش تعداد"
          disabled={!canChange || quantity <= 1}
          onClick={onDecrease}
          className="size-10 min-h-10 rounded-none border-0 px-0"
        >
          <FiMinus aria-hidden="true" size={15} />
        </Button>
        <span
          aria-live="polite"
          className="grid h-10 min-w-12 place-items-center border-x border-border-subtle text-sm font-semibold tabular-nums text-text-primary"
        >
          {quantity.toLocaleString("fa-IR")}
        </span>
        <Button
          variant="subtle"
          type="button"
          aria-label="افزایش تعداد"
          disabled={!canChange || quantity >= stock}
          onClick={onIncrease}
          className="size-10 min-h-10 rounded-none border-0 px-0"
        >
          <FiPlus aria-hidden="true" size={15} />
        </Button>
      </div>
    </div>
  );
}

function getInventoryStatus(stock) {
  if (!Number.isInteger(stock)) {
    return {
      label: "وضعیت موجودی این حجم مشخص نیست",
      textClass: "text-status-neutral",
      dotClass: "bg-status-neutral",
    };
  }

  if (stock <= 0) {
    return {
      label: "ناموجود",
      textClass: "text-product-out-of-stock",
      dotClass: "bg-product-out-of-stock",
    };
  }

  if (stock <= 5) {
    return {
      label: `تنها ${stock.toLocaleString("fa-IR")} عدد باقی مانده`,
      textClass: "text-product-low-stock",
      dotClass: "bg-product-low-stock",
    };
  }

  return {
    label: "موجود در انبار",
    textClass: "text-product-in-stock",
    dotClass: "bg-product-in-stock",
  };
}

export default function ProductPurchasePanel({ product, content, onAddToCart }) {
  const variants = getProductVariants(product);
  const defaultVariant = variants.find((variant) => variant.isDefault) ?? variants[0];
  const [selectedVariantKey, setSelectedVariantKey] = useState(defaultVariant.key);
  const [quantity, setQuantity] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [actionMessage, setActionMessage] = useState("");

  const selectedVariant =
    variants.find((variant) => variant.key === selectedVariantKey) ?? defaultVariant;
  const hasKnownPrice = Number.isFinite(selectedVariant.price) && selectedVariant.price > 0;
  const hasKnownStock = Number.isInteger(selectedVariant.stock);
  const inventoryStatus = getInventoryStatus(selectedVariant.stock);
  const pricing = hasKnownPrice
    ? getProductPricing({
        ...product,
        ...selectedVariant,
        priceFrom: false,
      })
    : null;
  const hasDiscount = Boolean(pricing?.hasOriginalPriceDiscount);
  const canPurchase =
    hasKnownPrice &&
    hasKnownStock &&
    selectedVariant.stock > 0 &&
    selectedVariant.id != null &&
    typeof onAddToCart === "function";

  function selectVariant(key) {
    setSelectedVariantKey(key);
    setQuantity(1);
    setActionMessage("");
  }

  async function handleAddToCart() {
    if (!canPurchase) return;

    setIsSubmitting(true);
    setActionMessage("");

    try {
      await onAddToCart({
        productId: product.id,
        variantId: selectedVariant.id,
        sku: selectedVariant.sku ?? null,
        volumeMl: selectedVariant.volumeMl ?? null,
        quantity,
      });
      setActionMessage("محصول به سبد خرید اضافه شد.");
    } catch {
      setActionMessage("افزودن محصول به سبد خرید انجام نشد. دوباره تلاش کنید.");
    } finally {
      setIsSubmitting(false);
    }
  }

  let purchaseHint = "";
  if (!hasKnownPrice) {
    purchaseHint = "قیمت این حجم هنوز در اطلاعات کاتالوگ ثبت نشده است.";
  } else if (!hasKnownStock) {
    purchaseHint = "موجودی این حجم هنوز مشخص نشده است.";
  } else if (selectedVariant.stock <= 0) {
    purchaseHint = "این حجم در حال حاضر ناموجود است.";
  } else if (typeof onAddToCart !== "function") {
    purchaseHint = "اتصال عملیات سبد خرید در مرحله اتصال سرویس فروش انجام می‌شود.";
  }

  return (
    <section dir="rtl" aria-labelledby="product-title" className="flex min-w-0 flex-col gap-5 lg:gap-6">
      <div className="space-y-3">
        <p className="font-serif text-sm font-semibold tracking-[0.16em] text-brand-primary sm:text-base">
          {product.brand.toUpperCase()}
        </p>
        <div className="space-y-1.5">
          <h1
            id="product-title"
            className="text-2xl font-bold leading-relaxed text-text-primary sm:text-3xl"
          >
            {content.displayName}
          </h1>
          <p className="font-serif text-sm tracking-wide text-text-secondary sm:text-base" dir="ltr">
            {content.subtitle}
          </p>
        </div>
        <ProductRatingSummary rating={product.rating} reviewCount={product.reviewCount} />
        <p className="max-w-2xl text-sm leading-7 text-text-secondary">{content.tagline}</p>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-y border-border-subtle py-4">
        <div className="space-y-1">
          <span className="block text-xs text-text-secondary">
            قیمت {selectedVariant.label}
          </span>
          <p className="text-2xl font-bold tabular-nums text-brand-primary sm:text-[28px]">
            {hasKnownPrice ? formatPrice(selectedVariant.price) : "قیمت ثبت نشده"}
            {hasKnownPrice && (
              <span className="mr-1 text-sm font-medium text-text-secondary">تومان</span>
            )}
          </p>
        </div>

        {hasDiscount && pricing.originalPrice != null && (
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-product-promotion-soft px-3 py-1.5 text-xs font-bold text-product-promotion">
              {pricing.discountPercent.toLocaleString("fa-IR")}٪ تخفیف
            </span>
            <del className="text-xs tabular-nums text-text-muted sm:text-sm">
              {formatPrice(pricing.originalPrice)} تومان
            </del>
          </div>
        )}
      </div>

      <ProductVolumeOptions
        options={variants}
        selectedKey={selectedVariantKey}
        onSelect={selectVariant}
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <ProductQuantityControl
          quantity={quantity}
          stock={selectedVariant.stock}
          onDecrease={() => setQuantity((current) => Math.max(1, current - 1))}
          onIncrease={() =>
            setQuantity((current) => Math.min(selectedVariant.stock, current + 1))
          }
        />
        <span className={`inline-flex items-center gap-1.5 text-xs font-semibold ${inventoryStatus.textClass}`}>
          <span aria-hidden="true" className={`size-2 rounded-full ${inventoryStatus.dotClass}`} />
          {inventoryStatus.label}
        </span>
      </div>

      <Button
        type="button"
        disabled={!canPurchase || isSubmitting}
        aria-describedby={purchaseHint || actionMessage ? "product-purchase-status" : undefined}
        onClick={handleAddToCart}
        className="min-h-13 w-full rounded-xl px-5 text-base font-bold"
      >
        <FiShoppingBag aria-hidden="true" size={19} />
        {isSubmitting ? "در حال افزودن..." : "افزودن به سبد خرید"}
      </Button>

      {(purchaseHint || actionMessage) && (
        <p
          id="product-purchase-status"
          aria-live="polite"
          className="-mt-3 text-xs leading-6 text-text-muted"
        >
          {actionMessage || purchaseHint}
        </p>
      )}

      <ProductServiceHighlights />
    </section>
  );
}
