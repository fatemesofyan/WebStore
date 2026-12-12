"use client";

import { useState } from "react";
import { FiFeather, FiDroplet, FiSun } from "react-icons/fi";

const informationTabs = [
  { id: "description", label: "توضیحات محصول" },
  { id: "fragrance-notes", label: "نت‌های بویایی" },
  { id: "specifications", label: "مشخصات عطر" },
  { id: "reviews", label: "نظرات مشتریان" },
];

const noteIcons = [FiSun, FiFeather, FiDroplet];
const noteToneClasses = [
  "bg-accent-gold-soft",
  "bg-brand-primary-subtle",
  "bg-brand-secondary/70",
];

function FragranceNotes({ notes = [] }) {
  return (
    <section
      id="fragrance-notes"
      dir="rtl"
      aria-labelledby="fragrance-notes-title"
      className="scroll-mt-28 rounded-3xl border border-border-subtle bg-surface-card p-5 sm:p-7"
    >
      <h2 id="fragrance-notes-title" className="text-lg font-bold text-text-primary sm:text-xl">
        نت‌های بویایی
      </h2>

      <div className="mt-6 grid grid-cols-[minmax(100px,0.8fr)_minmax(0,1.2fr)] items-center gap-4 sm:gap-7">
        <div
          className="flex h-48 flex-col items-center justify-end gap-1"
          role="img"
          aria-label="نمایش سه لایه هرم بویایی: آغازین، میانی و پایه"
        >
          <div
            aria-hidden="true"
            className="h-12 w-16 rounded-t-sm bg-accent-gold-soft sm:w-20"
            style={{ clipPath: "polygon(50% 0, 100% 100%, 0 100%)" }}
          />
          <div
            aria-hidden="true"
            className="h-14 w-28 bg-brand-primary-subtle sm:w-36"
            style={{ clipPath: "polygon(22% 0, 78% 0, 100% 100%, 0 100%)" }}
          />
          <div
            aria-hidden="true"
            className="h-16 w-36 bg-brand-secondary/70 sm:w-44"
            style={{ clipPath: "polygon(14% 0, 86% 0, 100% 100%, 0 100%)" }}
          />
        </div>

        <div className="space-y-3">
          {notes.length > 0 ? (
            notes.map((note, index) => {
              const NoteIcon = noteIcons[index % noteIcons.length];

              return (
                <div key={note.id ?? note.title} className="rounded-xl bg-surface-section p-3 sm:p-4">
                  <div className="flex items-center gap-2">
                    <span className={`grid size-8 shrink-0 place-items-center rounded-full ${noteToneClasses[index % noteToneClasses.length]} text-brand-primary`}>
                      <NoteIcon aria-hidden="true" size={15} />
                    </span>
                    <p className="text-xs font-bold text-brand-primary sm:text-sm">{note.title}</p>
                  </div>
                  <p className="mt-1 text-xs leading-6 text-text-secondary sm:text-sm">
                    {note.description}
                  </p>
                  {Array.isArray(note.ingredients) && note.ingredients.length > 0 && (
                    <ul className="mt-2 flex flex-wrap gap-1.5">
                      {note.ingredients.map((ingredient) => (
                        <li
                          key={ingredient}
                          className="rounded-full border border-border-subtle bg-surface-card px-2.5 py-1 text-[11px] text-text-secondary"
                        >
                          {ingredient}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })
          ) : (
            <p className="rounded-xl bg-surface-section p-4 text-xs leading-7 text-text-secondary sm:text-sm">
              اطلاعات نت‌های بویایی این محصول هنوز در کاتالوگ ثبت نشده است.
            </p>
          )}
        </div>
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
      className="scroll-mt-28 rounded-3xl border border-border-subtle bg-surface-card p-5 sm:p-7"
    >
      <h2 id="specifications-title" className="text-lg font-bold text-text-primary sm:text-xl">
        مشخصات عطر
      </h2>
      {specifications.length > 0 ? (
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
      ) : (
        <p className="mt-4 text-sm leading-7 text-text-secondary">
          مشخصات این محصول هنوز در کاتالوگ ثبت نشده است.
        </p>
      )}
    </section>
  );
}

function ProductReviews({ rating, reviewCount }) {
  const hasReviews = Number.isFinite(rating) && rating > 0 && reviewCount > 0;

  return (
    <section
      id="reviews"
      dir="rtl"
      aria-labelledby="reviews-title"
      className="scroll-mt-28 rounded-3xl border border-border-subtle bg-surface-card p-5 sm:p-7"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 id="reviews-title" className="text-lg font-bold text-text-primary sm:text-xl">
            نظرات مشتریان
          </h2>
          <p className="mt-1 text-sm text-text-secondary">تجربه خریداران این محصول</p>
        </div>
        {hasReviews && (
          <div className="rounded-2xl bg-surface-section px-4 py-3 text-center">
            <p className="text-2xl font-bold tabular-nums text-brand-primary">
              {rating.toLocaleString("fa-IR", { maximumFractionDigits: 1 })}
            </p>
            <p className="mt-1 text-xs text-text-secondary">
              از ۵ · {reviewCount.toLocaleString("fa-IR")} نظر
            </p>
          </div>
        )}
      </div>
      <div className="mt-5 rounded-2xl border border-dashed border-border-default bg-surface-section/70 px-4 py-6 text-center">
        <p className="text-sm font-medium text-text-primary">
          {hasReviews
            ? "خلاصه امتیاز ثبت‌شده برای این محصول"
            : "هنوز دیدگاهی برای این محصول ثبت نشده است."}
        </p>
        <p className="mt-1 text-xs leading-6 text-text-secondary">
          نمایش متن دیدگاه‌ها و ثبت نظر پس از اتصال سرویس نظرات فعال می‌شود.
        </p>
      </div>
    </section>
  );
}

export default function ProductInformation({ product, content }) {
  const [activeTab, setActiveTab] = useState("description");

  return (
    <section className="mt-12 sm:mt-16">
      <nav
        aria-label="بخش‌های اطلاعات محصول"
        className="sticky top-[144px] z-20 mb-4 border-b border-border-subtle bg-surface-page/95 backdrop-blur-sm lg:top-24"
      >
        <ul className="flex gap-5 overflow-x-auto whitespace-nowrap px-1 sm:justify-center sm:gap-10">
          {informationTabs.map((tab) => {
            const isActive = activeTab === tab.id;

            return (
              <li key={tab.id}>
                <a
                  href={`#${tab.id}`}
                  aria-current={isActive ? "location" : undefined}
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex min-h-12 items-center border-b-2 px-1 text-xs font-semibold transition-colors sm:text-sm ${
                    isActive
                      ? "border-brand-primary text-brand-primary"
                      : "border-transparent text-text-secondary hover:border-border-strong hover:text-text-primary"
                  }`}
                >
                  {tab.label}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      <div dir="ltr" className="grid gap-4 lg:grid-cols-2 lg:gap-5">
        <FragranceNotes notes={content.notes ?? []} />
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
        <ProductSpecifications specifications={content.specifications ?? []} />
        <ProductReviews rating={product.rating ?? 0} reviewCount={product.reviewCount ?? 0} />
      </div>
    </section>
  );
}
