"use client";

import { ROUTES } from "@/config/routes";

import ProductImage from "./ProductImage";
import ProductInfo from "./ProductInfo";
import ProductPrice from "./ProductPrice";
import ProductBadges from "./ProductBadges";
import ProductRating from "./ProductRating";

export default function ProductCard({
  product,
  pricing,
  isFavorite = false,
  onToggleFavorite,
}) {
  return (
    <article
      className="
        group relative isolate
        flex h-full w-full flex-col
        overflow-hidden
        rounded-2xl
        border border-border-default
        bg-surface-card
        p-2
        shadow-none
        transition-[border-color,box-shadow]
        duration-300
        hover:border-accent-gold/80
        hover:shadow-memora-sm
        focus-within:ring-2
        focus-within:ring-border-focus
      "
    >
      <ProductImage
        product={product}
        isFavorite={isFavorite}
        onToggleFavorite={onToggleFavorite}
      >
        <ProductBadges
          badges={product.badges}
          discountPercent={pricing.discountPercent}
          stock={product.stock}
        />
      </ProductImage>

      <div
        className="
          flex flex-1 flex-col
          items-center
          gap-2 sm:gap-2.5
          px-1 sm:px-3
          pb-3 pt-3 sm:pb-4 sm:pt-4
        "
      >
        <ProductInfo
          name={product.name}
          brand={product.brand}
          description={product.shortDescription}
          href={ROUTES.PRODUCT_DETAIL(product.slug)}
        />

        <div className="flex min-h-5 items-center justify-center">
          <ProductRating
            rating={product.rating}
            reviewCount={product.reviewCount}
          />
        </div>

        <div className="mt-auto w-full">
          <ProductPrice
            price={pricing.price}
            originalPrice={pricing.originalPrice}
            priceFrom={pricing.priceFrom}
            hasOriginalPriceDiscount={pricing.hasOriginalPriceDiscount}
          />
        </div>
      </div>
    </article>
  );
}
