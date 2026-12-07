export default function ProductPrice({
  price,
  originalPrice,
  priceFrom = false,
  hasOriginalPriceDiscount = false,
}) {
  const formatPrice = (value) => value.toLocaleString("fa-IR");

  return (
    <div className="flex flex-col items-center gap-1">
      <div className="flex min-h-5 items-center justify-center">
        {hasOriginalPriceDiscount && originalPrice != null && (
          <del
            className="
              text-xs sm:text-sm
              font-normal
              text-text-muted
              decoration-1
            "
          >
            {formatPrice(originalPrice)} تومان
          </del>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-center gap-x-1.5 gap-y-0.5">
        {priceFrom && (
          <span className="text-xs text-text-secondary">از</span>
        )}

        <span
          className={`
            text-base sm:text-lg lg:text-xl
            font-bold tabular-nums
            ${hasOriginalPriceDiscount ? "text-product-promotion" : "text-text-primary"}
          `}
        >
          {formatPrice(price)}
        </span>

        <span className="text-xs font-medium text-text-secondary">تومان</span>
      </div>
    </div>
  );
}
