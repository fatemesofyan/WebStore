import { FaStar } from "react-icons/fa";

export default function ProductRating({
  rating,
  reviewCount = 0,
}) {
  if (
    !Number.isFinite(rating) ||
    rating < 0 ||
    rating > 5 ||
    reviewCount <= 0
  ) {
    return null;
  }

  return (
    <div
      aria-label={`امتیاز ${rating} از ۵، ${reviewCount} نظر`}
      className="
        flex items-center justify-center
        gap-1.5
        text-sm
      "
    >
      <FaStar
        aria-hidden="true"
        className="text-amber-500"
        size={14}
      />

      <span className="font-semibold text-text-primary">
        {rating.toLocaleString("fa-IR")}
      </span>

      <span className="text-xs text-text-secondary">
        ({reviewCount.toLocaleString("fa-IR")} نظر)
      </span>

    </div>
  );
}