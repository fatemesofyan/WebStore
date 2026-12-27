import { useRef, useState } from "react";
import { clampQuantity, getPurchaseHint, isCartSuccess } from "../utils/productPurchase";

export default function useProductPurchase({ product, onAddToCart }) {
  const variants = product.variants;
  const defaultVariant = variants.find((variant) => variant.isDefault) ?? variants[0];
  const [selection, setSelection] = useState({ key: defaultVariant.key, quantity: 1 });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState(null);
  const pending = useRef(false);
  const selectedVariant = variants.find((variant) => variant.key === selection.key) ?? defaultVariant;
  const quantity = clampQuantity(selection.key === selectedVariant.key ? selection.quantity : 1, selectedVariant.stock);
  const hint = getPurchaseHint(selectedVariant, onAddToCart);

  function selectVariant(key) {
    if (pending.current || !variants.some((variant) => variant.key === key)) return;
    setSelection({ key, quantity: 1 });
    setMessage(null);
  }

  function changeQuantity(delta) {
    if (pending.current || !Number.isSafeInteger(selectedVariant.stock) || selectedVariant.stock <= 0) return;
    setSelection((current) => ({
      key: selectedVariant.key, quantity: clampQuantity(
        (current.key === selectedVariant.key ? current.quantity : 1) + delta, selectedVariant.stock,
      )
    }));
    setMessage(null);
  }

  async function addToCart() {
    if (hint || pending.current) return;
    pending.current = true;
    setIsSubmitting(true);
    setMessage(null);
    try {
      const result = await onAddToCart({
        productId: product.id, variantId: selectedVariant.id,
        sku: selectedVariant.sku, volumeMl: selectedVariant.volumeMl, quantity,
      });
      if (!isCartSuccess(result)) {
        setMessage({ type: "error", text: result?.message || "افزودن محصول به سبد خرید انجام نشد. دوباره تلاش کنید." });
        return;
      }
      setMessage({ type: "success", text: "محصول به سبد خرید اضافه شد." });
    } catch {
      setMessage({ type: "error", text: "افزودن محصول به سبد خرید انجام نشد. دوباره تلاش کنید." });
    } finally {
      pending.current = false;
      setIsSubmitting(false);
    }
  }

  return {
    selectedVariant, quantity, isSubmitting, hint, message,
    selectVariant, changeQuantity, addToCart
  };
}
