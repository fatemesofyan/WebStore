const badgeLabels = {
  BEST_SELLER: "پرفروش",
  NEW: "جدید",
  SPECIAL: "پیشنهاد ویژه",
};

export default function ProductBadges({
  badges = [],
  discountPercent = 0,
  stock,
}) {
  const isOutOfStock = stock <= 0;
  const hasDiscount = discountPercent > 0;

  const badgeLabel = badges
    .map((badge) => badgeLabels[badge])
    .find(Boolean);

  const label = isOutOfStock
    ? "ناموجود"
    : hasDiscount
      ? `${discountPercent}%`
      : badgeLabel;

  if (!label) return null;

  return (
    <span
      dir={hasDiscount && !isOutOfStock ? "ltr" : "rtl"}
      className={`
        pointer-events-none
        absolute left-2 top-2 z-10 sm:left-3 sm:top-3
        rounded-full
        px-2 py-1 sm:px-3 sm:py-1.5
        text-xs sm:text-sm
        font-semibold
        text-text-inverse
        shadow-memora-sm
        ${
          isOutOfStock
            ? "bg-product-out-of-stock"
            : hasDiscount
              ? "bg-product-promotion"
              : badgeLabel === badgeLabels.NEW
                ? "bg-product-new"
                : badgeLabel === badgeLabels.BEST_SELLER
                  ? "bg-product-bestseller"
                  : "bg-brand-primary"
        }
      `}
    >
      {label}
    </span>
  );
}
