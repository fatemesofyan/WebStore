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
        rounded-2xl
        bg-brand-soft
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
          group-hover:scale-105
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
          absolute right-3 top-3 z-20
          flex size-10
          items-center justify-center
          rounded-full
          bg-surface-card/95
          text-brand-primary
          shadow-sm
          cursor-pointer
          transition-colors duration-300
          hover:text-red-700
          focus-visible:outline-2
          focus-visible:outline-accent-gold
        "
      >
        <FiHeart
          size={20}
          className={
            isFavorite
              ? "fill-red-700 text-red-700"
              : ""
          }
        />
      </button>

      {/* Product Badges */}
      {children}
    </div>
  );
}