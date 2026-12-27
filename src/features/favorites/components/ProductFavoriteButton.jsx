"use client";

import { FiHeart } from "react-icons/fi";
import Button from "@/components/ui/Button/Button";
import { useProductFavorite } from "@/features/shopping/components/ShoppingProvider";

// The only favorite control: isolated subscription, common semantics, caller-owned layout.
export default function ProductFavoriteButton({ productId, appearance = "subtle", size = 18, className = "" }) {
  const { ready, isFavorite, toggle } = useProductFavorite(productId);
  const plain = appearance === "plain";
  const Component = plain ? "button" : Button;
  return (
    <Component
      {...(plain ? {} : { variant: "subtle" })}
      type="button"
      aria-label={isFavorite ? "حذف از علاقه‌مندی‌ها" : "افزودن به علاقه‌مندی‌ها"}
      aria-pressed={isFavorite}
      aria-disabled={!ready}
      onClick={ready ? toggle : undefined}
      className={`${className} aria-disabled:cursor-not-allowed aria-disabled:opacity-50`}
    >
      <FiHeart aria-hidden="true" size={size} className={isFavorite ? "shrink-0 fill-product-favorite text-product-favorite" : "shrink-0"} />
    </Component>
  );
}
