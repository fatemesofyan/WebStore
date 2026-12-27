import { normalizeVariants } from "../../products/adapters/productDetailAdapter.js";
import { mockProducts } from "../../products/mocks/products.js";

const catalog = new Map(mockProducts.map(product => [String(product.id), product]));
const isId = id => typeof id === "string" || Number.isSafeInteger(id);
export const getCatalogProduct = id => isId(id) ? catalog.get(String(id)) : undefined;
const keyOf = (productId, variantId) => JSON.stringify([String(productId), String(variantId)]);

export function resolveOffer(productId, variantId) {
  const product = getCatalogProduct(productId);
  if (!product || product.isPreviewOnly || !isId(variantId)) return null;
  const variant = normalizeVariants(product).find(item => item.id != null && String(item.id) === String(variantId));
  if (!variant || !Number.isSafeInteger(variant.price) || variant.price <= 0 ||
      !Number.isSafeInteger(variant.stock) || variant.stock <= 0) return null;
  return { product, variant, key: keyOf(productId, variantId) };
}

export function normalizeCart(input) {
  const lines = new Map();
  for (const item of Array.isArray(input) ? input : []) {
    if (!item || !Number.isSafeInteger(item.quantity) || item.quantity <= 0) continue;
    const offer = resolveOffer(item.productId, item.variantId);
    if (!offer) continue;
    const quantity = Math.min(offer.variant.stock, (lines.get(offer.key)?.quantity ?? 0) + Math.min(item.quantity, offer.variant.stock));
    lines.set(offer.key, { productId: String(offer.product.id), variantId: String(offer.variant.id), quantity });
  }
  return [...lines.values()];
}

export function addCartItem(cart, input) {
  const { productId, variantId, quantity } = input ?? {};
  const offer = resolveOffer(productId, variantId);
  if (!offer || !Number.isSafeInteger(quantity) || quantity <= 0) {
    return { success: false, message: "این گزینه در حال حاضر قابل خرید نیست." };
  }
  const current = cart.find(item => keyOf(item.productId, item.variantId) === offer.key);
  if (quantity > offer.variant.stock - (current?.quantity ?? 0)) {
    return { success: false, message: "تعداد انتخابی همراه با سبد خرید از موجودی بیشتر است." };
  }
  const line = { productId: String(offer.product.id), variantId: String(offer.variant.id), quantity: (current?.quantity ?? 0) + quantity };
  return { success: true, cart: current ? cart.map(item => item === current ? line : item) : [...cart, line] };
}

export function changeCartQuantity(cart, productId, variantId, quantity) {
  const offer = resolveOffer(productId, variantId);
  if (!offer || !Number.isSafeInteger(quantity) || quantity < 1 || quantity > offer.variant.stock ||
      !cart.some(item => keyOf(item.productId, item.variantId) === offer.key)) {
    return { success: false, message: "تعداد انتخابی معتبر نیست یا از موجودی بیشتر است." };
  }
  return { success: true, cart: cart.map(item => keyOf(item.productId, item.variantId) === offer.key ? { ...item, quantity } : item) };
}

export function removeCartItem(cart, productId, variantId) {
  if (!isId(productId) || !isId(variantId)) return cart;
  return cart.filter(item => keyOf(item.productId, item.variantId) !== keyOf(productId, variantId));
}

export function getCartSummary(cart) {
  const lines = normalizeCart(cart).map(item => {
    const { product, variant, key } = resolveOffer(item.productId, item.variantId);
    const total = variant.price * item.quantity;
    const discount = (variant.originalPrice ? variant.originalPrice - variant.price : 0) * item.quantity;
    return { ...item, product, variant, key, total, discount };
  });
  return lines.reduce((summary, line) => ({
    lines, count: summary.count + line.quantity, total: summary.total + line.total,
    discount: summary.discount + line.discount,
  }), { lines, count: 0, total: 0, discount: 0 });
}
