"use client";

import { useState } from "react";
import { FaStar } from "react-icons/fa";
import Button from "@/components/ui/Button/Button";

const format = (value) => value.toLocaleString("fa-IR", { maximumFractionDigits: 1 });
const dateFormat = new Intl.DateTimeFormat("fa-IR", { dateStyle: "medium", timeZone: "UTC" });

export default function ProductReviews({ rating, reviewCount, reviews = [], ratingBreakdown = [], onWriteReview }) {
  const [sort, setSort] = useState("default");
  const hasReviews = Number.isFinite(rating) && rating > 0 && reviewCount > 0;
  const totalRatings = ratingBreakdown.reduce((sum, item) => sum + item.count, 0);
  const showSummaryOnly = hasReviews && totalRatings === 0 && reviews.length === 0;
  const canSortByDate = reviews.some((review) => review.createdAt);
  const canSortByRating = reviews.some((review) => review.rating !== null && review.rating !== undefined);
  const sortedReviews = [...reviews];
  if (sort === "newest") sortedReviews.sort((a, b) => (Date.parse(b.createdAt) || 0) - (Date.parse(a.createdAt) || 0));
  if (sort === "highest") sortedReviews.sort((a, b) => (b.rating ?? -1) - (a.rating ?? -1));
  if (sort === "lowest") sortedReviews.sort((a, b) => (a.rating ?? 6) - (b.rating ?? 6));

  return (
    <section id="reviews" dir="rtl" aria-labelledby="reviews-title"
      className="scroll-mt-[calc(var(--product-header-height)+var(--product-nav-height)+12px)] rounded-2xl border border-border-default bg-surface-card p-3 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 id="reviews-title" className="text-lg font-bold text-text-primary sm:text-2xl">نظرات مشتریان</h2>
          <p className="mt-1 text-base text-text-secondary">تجربه خریداران این محصول</p>
        </div>
        {typeof onWriteReview === "function" && <Button variant="outline" onClick={onWriteReview}>ثبت نظر</Button>}
      </div>

      {hasReviews && (
        <div className={`mt-5 grid items-center gap-5 border-t border-border-subtle pt-4 ${totalRatings > 0 || showSummaryOnly ? "sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]" : "sm:max-w-sm"}`}>
          <div className="flex flex-wrap items-center gap-3 rounded-xl border border-border-default bg-surface-card p-4">
            <FaStar aria-hidden="true" className="text-product-rating" size={22} />
            <p className="text-3xl font-bold tabular-nums text-brand-primary">{format(rating)} <span className="text-sm font-normal text-text-secondary">از ۵</span></p>
            <span className="text-sm text-text-secondary">{format(reviewCount)} نظر</span>
          </div>
          {showSummaryOnly && (
            <p className="text-base leading-7 text-text-secondary">خلاصه امتیاز موجود است؛ متن دیدگاه‌ها و توزیع امتیازها هنوز در دسترس نیستند.</p>
          )}
          {totalRatings > 0 && (
            <div>
              <p className="mb-3 text-sm text-text-secondary">توزیع {format(totalRatings)} امتیاز</p>
              <ul className="space-y-2">
                {ratingBreakdown.map(({ stars, count }) => (
                  <li key={stars} className="grid grid-cols-[3rem_minmax(0,1fr)_3rem] items-center gap-2 text-sm text-text-secondary">
                    <span>{format(stars)} ستاره</span>
                    <div role="meter" aria-label={`${format(stars)} ستاره`} aria-valuemin={0} aria-valuemax={totalRatings} aria-valuenow={count}
                      className="h-2 overflow-hidden rounded-full bg-brand-primary-subtle">
                      <div className="h-full rounded-full bg-brand-primary" style={{ width: `${count / totalRatings * 100}%` }} />
                    </div>
                    <span className="text-left tabular-nums">{format(count)}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {reviews.length > 0 ? (
        <>
          {reviews.length > 1 && (canSortByDate || canSortByRating) && (
            <label className="mt-5 flex flex-wrap items-center gap-3 text-sm text-text-secondary">
              مرتب‌سازی نظرات
              <select value={sort} onChange={(event) => setSort(event.target.value)}
                className="rounded-lg border border-border-default bg-surface-card px-3 py-2 text-text-primary">
                <option value="default">پیش‌فرض</option>
                {canSortByDate && <option value="newest">جدیدترین</option>}
                {canSortByRating && <option value="highest">بیشترین امتیاز</option>}
                {canSortByRating && <option value="lowest">کمترین امتیاز</option>}
              </select>
            </label>
          )}
          <ul className="mt-5 divide-y divide-border-subtle">
            {sortedReviews.map((review) => (
              <li key={review.id} className="py-4 first:pt-0 last:pb-0">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                  <p className="font-semibold text-text-primary">{review.authorName}</p>
                  {review.verifiedPurchase && <span className="text-sm text-product-in-stock">خریدار تأییدشده</span>}
                  {review.rating != null && <span className="inline-flex items-center gap-1 text-sm text-text-secondary"><FaStar aria-hidden="true" className="text-product-rating" />{format(review.rating)} از ۵</span>}
                  {review.createdAt && <time dateTime={review.createdAt} className="text-sm text-text-muted">{dateFormat.format(new Date(review.createdAt))}</time>}
                </div>
                <p className="mt-2 break-words text-base leading-8 text-text-secondary">{review.comment}</p>
              </li>
            ))}
          </ul>
        </>
      ) : !showSummaryOnly ? (
        <p className="mt-4 text-base leading-7 text-text-secondary">
          {hasReviews ? "متن دیدگاه‌های این محصول هنوز در دسترس نیست." : "هنوز دیدگاهی برای این محصول ثبت نشده است."}
        </p>
      ) : null}
    </section>
  );
}
