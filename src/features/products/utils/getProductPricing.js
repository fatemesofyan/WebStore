/**
 * Normalizes the pricing fields used by product presentation components.
 *
 * For products marked as `priceFrom`, the source-provided discount percent is
 * used, matching the existing product-card behavior. For other products, the
 * discount percent is derived from the current and original prices.
 */
export default function getProductPricing(product) {
  const { price, originalPrice, priceFrom = false } = product;

  const hasOriginalPriceDiscount =
    Number.isFinite(price) &&
    Number.isFinite(originalPrice) &&
    originalPrice > price;

  const calculatedDiscountPercent = hasOriginalPriceDiscount
    ? Math.round(((originalPrice - price) / originalPrice) * 100)
    : 0;

  const declaredDiscountPercent = product.discountPercent;
  const hasValidDeclaredDiscount =
    Number.isFinite(declaredDiscountPercent) &&
    declaredDiscountPercent > 0 &&
    declaredDiscountPercent <= 100;

  const normalizedPriceFrom = Boolean(priceFrom);

  return {
    price,
    originalPrice: hasOriginalPriceDiscount ? originalPrice : null,
    priceFrom: normalizedPriceFrom,
    hasOriginalPriceDiscount,
    discountPercent: normalizedPriceFrom
      ? hasValidDeclaredDiscount
        ? declaredDiscountPercent
        : 0
      : calculatedDiscountPercent,
  };
}
