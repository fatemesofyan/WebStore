import ProductInformationNavigation from "./ProductInformationNavigation";
import FragranceNotes from "./FragranceNotes";
import ProductReviews from "./ProductReviews";

function ProductDescription({ product, content }) {
  return (
    <section
      id="description"
      aria-labelledby="description-title"
      dir="rtl"
      className="scroll-mt-[calc(var(--product-header-height)+var(--product-nav-height)+12px)] rounded-2xl border border-border-default bg-surface-card p-3 sm:p-6"
    >
      <h2 id="description-title" className="text-lg font-bold text-text-primary sm:text-2xl">
        درباره {content.displayName}
      </h2>
      <p className="mt-3 max-w-[90ch] text-sm sm:text-base leading-7 sm:leading-8 text-text-secondary">
        {content.description}
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        <span className="rounded-full border border-border-subtle bg-surface-card px-3 py-1.5 text-sm font-medium text-brand-primary-hover">
          {content.subtitle}
        </span>
        <span className="rounded-full border border-border-subtle bg-surface-card px-3 py-1.5 text-sm font-medium text-brand-primary-hover">
          {product.shortDescription}
        </span>
      </div>
    </section>
  );
}

function ProductSpecifications({ specifications = [] }) {
  return (
    <section
      id="specifications"
      dir="rtl"
      aria-labelledby="specifications-title"
      className="scroll-mt-[calc(var(--product-header-height)+var(--product-nav-height)+12px)] rounded-2xl border border-border-default bg-surface-card p-3 sm:p-6"
    >
      <h2 id="specifications-title" className="text-lg font-bold text-text-primary sm:text-2xl">
        مشخصات عطر
      </h2>
      {specifications.length > 0 ? (
        <dl className="mt-3 sm:mt-5 grid grid-cols-1 gap-x-8 lg:grid-cols-2">
          {specifications.map((item) => (
            <div
              key={item.label}
              className="grid grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] items-baseline gap-2 sm:gap-4 border-b border-border-subtle py-2.5 sm:py-3.5"
            >
              <dt className="text-sm sm:text-base text-text-secondary">{item.label}</dt>
              <dd dir="auto" className="min-w-0 break-words text-right text-sm sm:text-base font-semibold leading-7 text-text-primary">{item.value}</dd>
            </div>
          ))}
        </dl>
      ) : (
        <p className="mt-4 text-sm leading-7 text-text-secondary">
          مشخصات این محصول هنوز در کاتالوگ ثبت نشده است.
        </p>
      )}
    </section>
  );
}

function ProductPerformance({ performance }) {
  return (
    <section aria-labelledby="performance-title" className="rounded-2xl border border-border-default bg-surface-card p-3 sm:p-6">
      <h2 id="performance-title" className="text-lg font-bold text-text-primary sm:text-2xl">ماندگاری و پخش بو</h2>
      <ul className="mt-5 space-y-5">
        {performance.map(({ id, name, label, intensity }) => (
          <li key={id}>
            <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
              <span className="font-medium text-text-primary">{name}</span>
              {label && <span className="text-text-secondary">{label}</span>}
            </div>
            {intensity !== null && (
              <div role="meter" aria-label={name} aria-valuemin={0} aria-valuemax={100} aria-valuenow={intensity}
                className="mt-2 h-2 overflow-hidden rounded-full bg-brand-primary-subtle">
                <div className="h-full rounded-full bg-brand-primary" style={{ width: `${intensity}%` }} />
              </div>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function ProductInformation({ product, content }) {
  const performance = content.performance ?? [];
  return (
    <section className="mt-8 min-w-0 [--product-header-height:144px] [--product-nav-height:65px] sm:mt-10 sm:[--product-nav-height:73px] lg:[--product-header-height:81px]">
      <ProductInformationNavigation />
      <div className="mx-auto w-full max-w-[1280px] space-y-3 sm:space-y-4 px-3 sm:px-6 lg:space-y-5 lg:px-8">
        <ProductDescription product={product} content={content} />
        <FragranceNotes content={content} />
        <div className={`grid gap-4 lg:gap-5 ${performance.length > 0 ? "lg:grid-cols-2" : ""}`}>
          <ProductSpecifications specifications={content.specifications} />
          {performance.length > 0 && <ProductPerformance performance={performance} />}
        </div>
        <ProductReviews rating={product.rating} reviewCount={product.reviewCount} reviews={content.reviews}
          ratingBreakdown={content.ratingBreakdown} />
      </div>
    </section>
  );
}
