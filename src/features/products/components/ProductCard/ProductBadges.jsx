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
        absolute left-3 top-3 z-10
        rounded-full
        px-3 py-1.5
        text-xs sm:text-sm
        font-semibold
        text-white
        shadow-sm
        ${
          isOutOfStock
            ? "bg-neutral-600"
            : hasDiscount
              ? "bg-red-700"
              : "bg-brand-primary"
        }
      `}
    >
      {label}
    </span>
  );
}
