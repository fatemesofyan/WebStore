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
        rounded-3xl
        border border-border-subtle
        bg-surface-card
        p-2
        shadow-sm
        transition-[border-color,box-shadow]
        duration-300
        hover:border-accent-gold/40
        hover:shadow-md
        focus-within:ring-2
        focus-within:ring-accent-gold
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
          gap-3
          px-3
          pb-5 pt-4
        "
      >
        <ProductInfo
          name={product.name}
          brand={product.brand}
          description={product.shortDescription}
          href={ROUTES.PRODUCT_DETAIL(product.slug)}
        />

        <ProductRating
          rating={product.rating}
          reviewCount={product.reviewCount}
        />

        <div className="mt-auto">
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
