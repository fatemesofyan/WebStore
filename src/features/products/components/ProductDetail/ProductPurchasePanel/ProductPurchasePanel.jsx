"use client";

import useProductPurchase from "../../../hooks/useProductPurchase";
import ProductServiceHighlights from "../ProductServiceHighlights";
import ProductHeading from "./ProductHeading";
import ProductOptions from "./ProductOptions";
import getProductPricing from "../../../utils/getProductPricing";
import { useId } from "react";
import Link from "next/link";
import { ROUTES } from "@/config/routes";
import { useShopping } from "@/features/shopping/components/ShoppingProvider";
import { FiHeart, FiShoppingBag } from "react-icons/fi";
import Button from "@/components/ui/Button/Button";

function ProductPrice({ variant, quantity }) {
  const pricing = getProductPricing(variant);
  const hasPrice = Number.isFinite(pricing.price) && pricing.price > 0;
  const hasDiscount = hasPrice && pricing.hasOriginalPriceDiscount;
  const total = hasPrice ? pricing.price * quantity : null;
  const discountLabel = pricing.discountRate < 1
    ? "کمتر از ۱٪ تخفیف"
    : pricing.discountRate > 99
      ? "بیش از ۹۹٪ تخفیف"
      : `${pricing.discountRate.toLocaleString("fa-IR", { maximumFractionDigits: 1 })}٪ تخفیف`;
  const format = (amount) => amount.toLocaleString("fa-IR");

  return (
    <div aria-live="polite" className="space-y-3 rounded-2xl border border-border-default bg-surface-card p-3 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-sm font-medium text-text-secondary">قیمت هر عدد · {variant.label}</span>
        {hasDiscount && (
          <span className="rounded-full bg-product-promotion-soft px-3 py-1 text-xs font-bold text-product-promotion">
            {discountLabel}
          </span>
        )}
      </div>
      {hasDiscount && (
        <del className="block text-sm tabular-nums text-text-muted decoration-1">
          {format(pricing.originalPrice)} تومان
        </del>
      )}
      <p className={`font-bold tabular-nums ${hasPrice ? "text-2xl sm:text-[32px]" : "text-lg sm:text-xl"} ${hasDiscount ? "text-product-promotion" : "text-brand-primary"}`}>
        {hasPrice ? format(pricing.price) : "قیمت این حجم ثبت نشده"}
        {hasPrice && <span className="mr-1 text-sm font-medium text-text-secondary">تومان</span>}
      </p>
      {hasPrice && quantity > 1 && Number.isSafeInteger(total) && (
        <p className="flex flex-wrap items-center justify-between gap-2 text-sm text-text-secondary">
          <span>جمع {format(quantity)} عدد</span>
          <strong className="tabular-nums text-text-primary">{format(total)} تومان</strong>
        </p>
      )}
    </div>
  );
}

function AddToCartButton({ hint, message, isSubmitting, onAdd }) {
  const statusId = useId();
  const status = message?.text || hint;
  const tone = {
    error: "text-status-error",
    success: "text-status-success",
  }[message?.type] ?? "text-text-muted";

  return (
    <>
      <Button
        type="button"
        disabled={Boolean(hint) || isSubmitting}
        aria-busy={isSubmitting}
        aria-describedby={status ? statusId : undefined}
        onClick={onAdd}
        className="min-h-14! w-full rounded-lg! px-5 text-base font-bold disabled:opacity-70"
      >
        <FiShoppingBag aria-hidden="true" size={19} />
        {isSubmitting ? "در حال افزودن..." : "افزودن به سبد خرید"}
      </Button>
      {status && (
        <p id={statusId} role="status" className={`-mt-2 text-sm leading-7 ${tone}`}>
          {status}
        </p>
      )}
      {message?.type === "success" && <Link href={ROUTES.CART} className="text-sm font-semibold text-brand-ink underline underline-offset-4">مشاهده سبد خرید</Link>}
    </>
  );
}

export default function ProductPurchasePanel({ product, content }) {
  const { ready, addToCart, favorites, toggleFavorite } = useShopping();
  const favorite = favorites.includes(String(product.id));
  const purchase = useProductPurchase({ product, onAddToCart: ready && !product.isPreviewOnly ? addToCart : undefined });
  const { selectedVariant, isSubmitting } = purchase;
  return (
    <section dir="rtl" aria-labelledby="product-title" className="flex min-w-0 flex-col gap-3 sm:gap-4 lg:sticky lg:top-24 lg:gap-5">
      <div className="flex items-start gap-2">
        <div className="min-w-0 flex-1"><ProductHeading product={product} content={content} /></div>
        <Button variant="subtle" disabled={!ready} aria-pressed={favorite} aria-label={favorite ? "حذف از علاقه‌مندی‌ها" : "افزودن به علاقه‌مندی‌ها"} onClick={() => toggleFavorite(product.id)} className="size-11! shrink-0 rounded-full! p-0!">
          <FiHeart aria-hidden="true" size={21} className={favorite ? "fill-product-favorite text-product-favorite" : ""} />
        </Button>
      </div>
      <ProductPrice variant={selectedVariant} quantity={purchase.quantity} />
      <ProductOptions
        variants={product.variants}
        selectedVariant={selectedVariant}
        quantity={purchase.quantity}
        disabled={isSubmitting}
        onSelect={purchase.selectVariant}
        onQuantityChange={purchase.changeQuantity}
      />
      <AddToCartButton
        hint={!ready ? "در حال آماده‌سازی سبد خرید یا بررسی حساب کاربری..." : purchase.hint}
        message={purchase.message}
        isSubmitting={isSubmitting}
        onAdd={purchase.addToCart}
      />
      <p className="text-xs leading-6 text-text-secondary">سبد خرید آزمایشی است؛ ثبت سفارش و پرداخت هنوز فعال نیست.</p>
      <ProductServiceHighlights />
    </section>
  );
}
