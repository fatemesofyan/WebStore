import { FaStar } from "react-icons/fa";
import { FiMinus, FiPlus, FiShoppingBag } from "react-icons/fi";
import Button from "@/components/ui/Button/Button";
import ProductServiceHighlights from "./ProductServiceHighlights";

function formatPrice(value) {
  return Number(value).toLocaleString("fa-IR");
}

function ProductRatingSummary({ rating, reviewCount }) {
  if (!Number.isFinite(rating) || reviewCount <= 0) return null;

  return (
    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
      <span className="flex items-center gap-1 text-product-rating" aria-hidden="true">
        {Array.from({ length: 5 }, (_, index) => (
          <FaStar key={index} size={14} />
        ))}
      </span>
      <span className="font-semibold text-text-primary">
        {rating.toLocaleString("fa-IR")}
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

function ProductVolumeOptions({ options, selectedValue }) {
  return (
    <fieldset className="space-y-3">
      <legend className="text-sm font-semibold text-text-primary">
        انتخاب حجم
      </legend>
      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        {options.map((option) => {
          const isSelected = option.value === selectedValue;

          return (
            <Button
              key={option.value}
              variant={isSelected ? "outline" : "subtle"}
              aria-pressed={isSelected}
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

function ProductQuantityControl() {
  return (
    <div className="flex items-center justify-between gap-4">
      <span className="text-sm font-semibold text-text-primary">تعداد</span>
      <div className="flex items-center overflow-hidden rounded-xl border border-border-default bg-surface-card">
        <Button
          variant="subtle"
          aria-label="کاهش تعداد"
          className="size-10 min-h-10 rounded-none border-0 px-0"
        >
          <FiMinus aria-hidden="true" size={15} />
        </Button>
        <span className="grid h-10 min-w-12 place-items-center border-x border-border-subtle text-sm font-semibold tabular-nums text-text-primary">
          ۱
        </span>
        <Button
          variant="subtle"
          aria-label="افزایش تعداد"
          className="size-10 min-h-10 rounded-none border-0 px-0"
        >
          <FiPlus aria-hidden="true" size={15} />
        </Button>
      </div>
    </div>
  );
}

export default function ProductPurchasePanel({ product, content, pricing }) {
  const hasDiscount = pricing.hasOriginalPriceDiscount;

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
        <ProductRatingSummary
          rating={product.rating}
          reviewCount={product.reviewCount}
        />
        <p className="max-w-2xl text-sm leading-7 text-text-secondary">
          {content.tagline}
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-y border-border-subtle py-4">
        <div className="space-y-1">
          <span className="block text-xs text-text-secondary">
            {pricing.priceFrom ? "شروع قیمت از" : "قیمت محصول"}
          </span>
          <p className="text-2xl font-bold tabular-nums text-brand-primary sm:text-[28px]">
            {formatPrice(pricing.price)}
            <span className="mr-1 text-sm font-medium text-text-secondary">تومان</span>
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
        options={content.volumeOptions}
        selectedValue={content.selectedVolume}
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <ProductQuantityControl />
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-product-in-stock">
          <span aria-hidden="true" className="size-2 rounded-full bg-product-in-stock" />
          {product.stock > 0 ? "موجود در انبار" : "ناموجود"}
        </span>
      </div>

      <Button className="min-h-13 w-full rounded-xl px-5 text-base font-bold sm:min-h-14">
        <FiShoppingBag aria-hidden="true" size={19} />
        افزودن به سبد خرید
      </Button>

      <ProductServiceHighlights />
    </section>
  );
}
