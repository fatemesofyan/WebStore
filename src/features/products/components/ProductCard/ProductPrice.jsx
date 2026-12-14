const formatPrice = (value) => value.toLocaleString("fa-IR");

export default function ProductPrice({
  price,
  originalPrice,
  priceFrom = false,
  hasOriginalPriceDiscount = false,
}) {
  if (!Number.isSafeInteger(price) || price <= 0) {
    return <p className="text-center text-xs font-medium text-text-secondary sm:text-sm">قیمت ثبت نشده</p>;
  }

  const hasDiscount = hasOriginalPriceDiscount &&
    Number.isSafeInteger(originalPrice) && originalPrice > price;

  return (
    <div className="flex flex-col items-center gap-0.5">
      {hasDiscount && (
        <del className="text-xs tabular-nums text-text-muted decoration-1">
          {formatPrice(originalPrice)} تومان
        </del>
      )}

      <div className="flex flex-wrap items-baseline justify-center gap-x-1 gap-y-0.5">
        {priceFrom && <span className="text-xs text-text-secondary">از</span>}
        <span className={`text-sm font-bold tabular-nums sm:text-base lg:text-lg ${hasDiscount ? "text-product-promotion" : "text-text-primary"}`}>
          {formatPrice(price)}
        </span>
        <span className="text-[11px] font-medium text-text-secondary sm:text-xs">تومان</span>
      </div>
    </div>
  );
}
