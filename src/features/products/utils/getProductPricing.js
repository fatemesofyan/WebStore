function normalizeMoney(value) {
  if (typeof value !== "number" && typeof value !== "string") return null;
  if (typeof value === "string" && !value.trim()) return null;

  const amount = Number(value);
  return Number.isSafeInteger(amount) && amount > 0 ? amount : null;
}

/** Prices and discounts must describe the same catalog offer or variant. */
export default function getProductPricing(product = {}) {
  const price = normalizeMoney(product.price);
  const previous = normalizeMoney(product.originalPrice);
  const originalPrice = price !== null && previous !== null && previous > price
    ? previous
    : null;
  const hasOriginalPriceDiscount = originalPrice !== null;
  const discountRate = hasOriginalPriceDiscount
    ? ((originalPrice - price) / originalPrice) * 100
    : 0;

  return {
    price,
    originalPrice,
    priceFrom: price !== null && product.priceFrom === true,
    hasOriginalPriceDiscount,
    discountRate,
    discountPercent: Math.round(discountRate),
  };
}
