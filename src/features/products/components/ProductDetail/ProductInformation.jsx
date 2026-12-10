const informationTabs = [
  { href: "#description", label: "توضیحات محصول" },
  { href: "#fragrance-notes", label: "نت‌های بویایی" },
  { href: "#specifications", label: "مشخصات عطر" },
  { href: "#reviews", label: "نظرات مشتریان" },
];

function FragranceNotes({ notes }) {
  return (
    <section
      id="fragrance-notes"
      aria-labelledby="fragrance-notes-title"
      className="scroll-mt-28 rounded-3xl border border-border-subtle bg-surface-card p-5 sm:p-7"
    >
      <h2 id="fragrance-notes-title" className="text-lg font-bold text-text-primary sm:text-xl">
        نت‌های بویایی
      </h2>

      <div className="mt-6 grid grid-cols-[minmax(100px,0.8fr)_minmax(0,1.2fr)] items-center gap-4 sm:gap-7">
        <div className="flex h-48 flex-col items-center justify-end gap-1" aria-hidden="true">
          <div
            className="h-12 w-16 bg-accent-gold-soft shadow-sm sm:w-20"
            style={{ clipPath: "polygon(50% 0, 100% 100%, 0 100%)" }}
          />
          <div
            className="h-14 w-28 bg-brand-primary-subtle shadow-sm sm:w-36"
            style={{ clipPath: "polygon(22% 0, 78% 0, 100% 100%, 0 100%)" }}
          />
          <div
            className="h-16 w-36 bg-brand-secondary/70 shadow-sm sm:w-44"
            style={{ clipPath: "polygon(14% 0, 86% 0, 100% 100%, 0 100%)" }}
          />
        </div>

        <div className="space-y-3">
          {notes.map((note) => (
            <div key={note.title} className="rounded-xl bg-surface-section p-3 sm:p-4">
              <div className="flex items-center gap-2">
                <span aria-hidden="true" className={`size-2 shrink-0 rounded-full ${note.tone}`} />
                <p className="text-xs font-bold text-brand-primary sm:text-sm">{note.title}</p>
              </div>
              <p className="mt-1 text-xs leading-6 text-text-secondary sm:text-sm">
                {note.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProductSpecifications({ specifications }) {
  return (
    <section
      id="specifications"
      aria-labelledby="specifications-title"
      className="scroll-mt-28 rounded-3xl border border-border-subtle bg-surface-card p-5 sm:p-7"
    >
      <h2 id="specifications-title" className="text-lg font-bold text-text-primary sm:text-xl">
        مشخصات عطر
      </h2>
      <dl className="mt-5 grid grid-cols-1 gap-x-8 sm:grid-cols-2">
        {specifications.map((item) => (
          <div
            key={item.label}
            className="flex items-center justify-between gap-4 border-b border-border-subtle py-3 last:border-b-0"
          >
            <dt className="text-sm text-text-secondary">{item.label}</dt>
            <dd className="text-left text-sm font-semibold text-text-primary">{item.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function ProductReviews({ rating, reviewCount }) {
  return (
    <section
      id="reviews"
      aria-labelledby="reviews-title"
      className="scroll-mt-28 rounded-3xl border border-border-subtle bg-surface-card p-5 sm:p-7"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 id="reviews-title" className="text-lg font-bold text-text-primary sm:text-xl">
            نظرات مشتریان
          </h2>
          <p className="mt-1 text-sm text-text-secondary">
            تجربه خریداران این محصول
          </p>
        </div>
        <div className="rounded-2xl bg-surface-section px-4 py-3 text-center">
          <p className="text-2xl font-bold tabular-nums text-brand-primary">
            {Number(rating).toLocaleString("fa-IR")}
          </p>
          <p className="mt-1 text-xs text-text-secondary">
            از ۵ · {reviewCount.toLocaleString("fa-IR")} نظر
          </p>
        </div>
      </div>
      <div className="mt-5 rounded-2xl border border-dashed border-border-default bg-surface-section/70 px-4 py-6 text-center">
        <p className="text-sm font-medium text-text-primary">
          جزئیات دیدگاه‌ها در نسخه متصل به اطلاعات مشتریان نمایش داده می‌شود.
        </p>
        <p className="mt-1 text-xs leading-6 text-text-secondary">
          در حال حاضر این بخش صرفاً نمای ظاهری صفحه محصول است.
        </p>
      </div>
    </section>
  );
}

export default function ProductInformation({ product, content }) {
  return (
    <section className="mt-12 sm:mt-16">
      <nav
        aria-label="بخش‌های اطلاعات محصول"
        className="sticky top-[144px] z-20 mb-4 border-b border-border-subtle bg-surface-page/95 backdrop-blur-sm lg:top-24"
      >
        <ul className="flex gap-5 overflow-x-auto whitespace-nowrap px-1 sm:justify-center sm:gap-10">
          {informationTabs.map((tab, index) => (
            <li key={tab.href}>
              <a
                href={tab.href}
                className={`inline-flex min-h-12 items-center border-b-2 px-1 text-xs font-semibold transition-colors sm:text-sm ${
                  index === 0
                    ? "border-brand-primary text-brand-primary"
                    : "border-transparent text-text-secondary hover:border-border-strong hover:text-text-primary"
                }`}
              >
                {tab.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div dir="ltr" className="grid gap-4 lg:grid-cols-2 lg:gap-5">
        <FragranceNotes notes={content.notes} />
        <section
          id="description"
          aria-labelledby="description-title"
          dir="rtl"
          className="scroll-mt-28 rounded-3xl border border-border-subtle bg-surface-card p-5 sm:p-7"
        >
          <h2 id="description-title" className="text-lg font-bold text-text-primary sm:text-xl">
            درباره {content.displayName}
          </h2>
          <p className="mt-4 text-sm leading-8 text-text-secondary sm:text-[15px]">
            {content.description}
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            <span className="rounded-full bg-brand-primary-soft px-3 py-1.5 text-xs font-medium text-brand-primary">
              {content.subtitle}
            </span>
            <span className="rounded-full bg-brand-primary-soft px-3 py-1.5 text-xs font-medium text-brand-primary">
              {product.shortDescription}
            </span>
          </div>
        </section>
      </div>

      <div className="mt-4 grid gap-4 lg:mt-5 lg:grid-cols-2 lg:gap-5">
        <ProductSpecifications specifications={content.specifications} />
        <ProductReviews
          rating={product.rating ?? 0}
          reviewCount={product.reviewCount ?? 0}
        />
      </div>
    </section>
  );
}
