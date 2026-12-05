export default function ProductPrice({
  price,
  originalPrice,
  priceFrom = false,
}) {
  const hasDiscount =
    originalPrice != null && originalPrice > price;

  const formatPrice = (value) =>
    value.toLocaleString("fa-IR");

  return (
    <div className="flex flex-col items-center gap-1">

      {/* Original Price */}
      <div className="flex min-h-5 items-center justify-center">
        {hasDiscount && (
          <del
            className="
              text-xs sm:text-sm
              font-medium
              text-text-secondary/70
              decoration-1
            "
          >
            {formatPrice(originalPrice)} تومان
          </del>
        )}
      </div>

      {/* Current Price */}
      <div
        className="
          flex flex-wrap
          items-center justify-center
          gap-1.5
        "
      >
        {priceFrom && (
          <span className="text-xs text-text-secondary">
            از
          </span>
        )}

        <span
          className="
            text-lg sm:text-xl
            font-bold
            text-brand-primary
          "
        >
          {formatPrice(price)}
        </span>

        <span className="text-xs text-text-secondary">
          تومان
        </span>
      </div>

    </div>
  );
}