import { FaStar } from "react-icons/fa";

export default function ProductRating({
  rating,
  reviewCount = 0,
  mobileList = false,
}) {
  if (
    !Number.isFinite(rating) ||
    rating <= 0 ||
    rating > 5 ||
    !Number.isSafeInteger(reviewCount) ||
    reviewCount <= 0
  ) {
    return <p className="text-xs text-text-secondary">امتیاز ثبت نشده</p>;
  }

  return (
    <div
      aria-label={`امتیاز ${rating} از ۵، ${reviewCount} نظر`}
      className={`
        flex items-center justify-center
        flex-wrap gap-1
        text-xs sm:gap-1.5 sm:text-sm
        ${mobileList ? "max-sm:justify-start" : ""}
      `}
    >
      <FaStar
        aria-hidden="true"
        className="text-product-rating"
        size={14}
      />

      <span className="font-semibold text-text-primary">
        {rating.toLocaleString("fa-IR", { maximumFractionDigits: 1 })}
      </span>

      <span className="text-xs leading-5 text-text-secondary">
        ({reviewCount.toLocaleString("fa-IR")} نظر)
      </span>

    </div>
  );
}
