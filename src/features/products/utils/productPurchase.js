export function getInventoryStatus(stock) {
  if (!Number.isSafeInteger(stock) || stock < 0) return { label: "وضعیت موجودی این حجم مشخص نیست", tone: "unknown" };
  if (stock === 0) return { label: "ناموجود", tone: "out" };
  if (stock <= 5) return { label: `تنها ${stock.toLocaleString("fa-IR")} عدد باقی مانده`, tone: "low" };
  return { label: "موجود در انبار", tone: "available" };
}

export function getPurchaseHint(variant, onAddToCart) {
  if (!Number.isFinite(variant.price) || variant.price <= 0) return "قیمت این حجم هنوز در اطلاعات کاتالوگ ثبت نشده است.";
  if (!Number.isSafeInteger(variant.stock) || variant.stock < 0) return "موجودی این حجم هنوز مشخص نشده است.";
  if (variant.stock === 0) return "این حجم در حال حاضر ناموجود است.";
  if (variant.id == null) return "شناسه این حجم برای ثبت سفارش در کاتالوگ موجود نیست.";
  if (typeof onAddToCart !== "function") return "خرید آنلاین در حال حاضر فعال نیست.";
  return "";
}

export function clampQuantity(quantity, stock) {
  const limit = Number.isSafeInteger(stock) && stock > 0 ? stock : 1;
  return Math.max(1, Math.min(limit, Number.isSafeInteger(quantity) ? quantity : 1));
}

export function isCartSuccess(result) {
  return result === true || result?.success === true;
}
