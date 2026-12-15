import { FaStar } from "react-icons/fa";

function ProductRatingSummary({ rating, reviewCount }) {
  const value = Number(rating);
  const count = Number(reviewCount);
  const hasRating = Number.isFinite(value) && value > 0 && value <= 5 && Number.isSafeInteger(count) && count > 0;

  if (!hasRating) {
    return <p className="text-sm text-text-secondary">هنوز امتیازی برای این محصول ثبت نشده است.</p>;
  }

  return (
    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
      <span className="inline-flex items-center gap-1 text-product-rating" aria-hidden="true">
        <FaStar size={14} />
      </span>
      <span className="font-semibold text-text-primary">
        {value.toLocaleString("fa-IR", { maximumFractionDigits: 1 })} از ۵
      </span>
      <a
        href="#reviews"
        className="text-text-secondary underline-offset-4 transition-colors hover:text-brand-primary hover:underline"
      >
        ({count.toLocaleString("fa-IR")} نظر مشتریان)
      </a>
    </div>
  );
}

export default function ProductHeading({ product, content }) {
  return (
    <div className="space-y-2 sm:space-y-3">
      <p className="font-serif text-sm font-semibold tracking-[0.16em] text-brand-primary sm:text-base">
        {(product.brand || "MEMORA").toUpperCase()}
      </p>
      <div className="space-y-1.5">
        <h1
          id="product-title"
          className="text-2xl font-bold leading-snug text-text-primary sm:text-4xl"
        >
          {content.displayName}
        </h1>
        <p className="text-right text-sm font-medium tracking-wide text-text-secondary sm:text-base" dir="ltr">
          {content.subtitle}
        </p>
      </div>
      <ProductRatingSummary rating={product.rating} reviewCount={product.reviewCount} />
      <p className="max-w-2xl text-sm sm:text-base leading-7 sm:leading-8 text-text-secondary">{content.tagline}</p>
    </div>
  );
}
