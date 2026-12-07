import Image from "next/image";
import { FiHeart } from "react-icons/fi";

export default function ProductImage({
  product,
  isFavorite = false,
  onToggleFavorite,
  children,
}) {
  return (
    <div
      className="
        relative aspect-square
        overflow-hidden
        rounded-xl
        bg-surface-product-image
      "
    >
      {/* Product Image */}
      <Image
        src={product.image}
        alt={product.name}
        fill
        sizes="
          (max-width: 1023px) 50vw,
          (max-width: 1279px) 33vw,
          25vw
        "
        className="
          object-cover
          transition-transform duration-500
          motion-safe:group-hover:scale-[1.025]
          motion-reduce:transform-none
        "
      />

      {/* Favorite Button */}
      <button
        type="button"
        aria-label={
          isFavorite
            ? "حذف از علاقه‌مندی‌ها"
            : "افزودن به علاقه‌مندی‌ها"
        }
        aria-pressed={isFavorite}
        onClick={onToggleFavorite}
        className="
          absolute right-2 top-2 z-20 sm:right-3 sm:top-3
          flex size-11
          items-center justify-center
          rounded-full
          bg-surface-card
          text-brand-ink
          border border-border-subtle shadow-memora-sm
          cursor-pointer
          transition-colors duration-300
          hover:text-product-favorite
          focus-visible:outline-2
          focus-visible:outline-border-focus
        "
      >
        <FiHeart
          size={18}
          className={
            isFavorite
              ? "fill-product-favorite text-product-favorite"
              : ""
          }
        />
      </button>

      {/* Product Badges */}
      {children}
    </div>
  );
}
