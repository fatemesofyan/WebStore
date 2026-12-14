const badgeLabels = {
  BEST_SELLER: "پرفروش",
  NEW: "جدید",
  SPECIAL: "پیشنهاد ویژه",
};

export default function ProductBadges({ badges = [], discountRate = 0, stock }) {
  const hasKnownStock = Number.isSafeInteger(stock) && stock >= 0;
  const isOutOfStock = hasKnownStock && stock === 0;
  const hasDiscount = Number.isFinite(discountRate) && discountRate > 0 && discountRate < 100;
  const badgeLabel = Array.isArray(badges) ? badges.map((badge) => badgeLabels[badge]).find(Boolean) : null;
  const discountLabel = discountRate < 1 ? "<1%" : discountRate > 99 ? ">99%" : `${Math.round(discountRate)}%`;

  const label = isOutOfStock ? "ناموجود"
    : hasDiscount ? discountLabel
    : badgeLabel || (!hasKnownStock ? "موجودی نامشخص" : null);

  if (!label) return null;

  const tone = isOutOfStock ? "bg-product-out-of-stock text-text-inverse"
    : hasDiscount ? "bg-product-promotion text-text-inverse"
    : badgeLabel === badgeLabels.NEW ? "bg-product-new text-text-inverse"
    : badgeLabel === badgeLabels.BEST_SELLER ? "bg-product-bestseller text-text-inverse"
    : badgeLabel ? "bg-brand-primary text-text-inverse"
    : "bg-surface-card text-text-secondary border border-border-default";

  return (
    <span
      dir={hasDiscount && !isOutOfStock ? "ltr" : "rtl"}
      className={`pointer-events-none absolute left-2 top-2 z-10 rounded-full px-2 py-1 text-[11px] font-semibold sm:px-2.5 sm:text-xs ${tone}`}
    >
      {label}
    </span>
  );
}
