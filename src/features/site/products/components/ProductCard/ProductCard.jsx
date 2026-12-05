"use client";

import ProductImage from "./ProductImage";
import ProductInfo from "./ProductInfo";
import ProductPrice from "./ProductPrice";
import ProductBadges from "./ProductBadges";
import ProductRating from "./ProductRating";

export default function ProductCard({
  product,
  isFavorite = false,
  onToggleFavorite,
}) {
  const discount = product.priceFrom
    ? product.discountPercent ?? 0
    : product.originalPrice > product.price
      ? Math.round(
          ((product.originalPrice - product.price) /
            product.originalPrice) *
            100
        )
      : 0;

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
      {/* =========================
          PRODUCT IMAGE
      ========================= */}

      <ProductImage
        product={product}
        isFavorite={isFavorite}
        onToggleFavorite={onToggleFavorite}
      >
        <ProductBadges
          badges={product.badges}
          discount={discount}
          stock={product.stock}
        />
      </ProductImage>

      {/* =========================
          PRODUCT CONTENT
      ========================= */}

      <div
        className="
          flex flex-1 flex-col
          items-center
          gap-3
          px-3
          pb-5 pt-4
        "
      >
        {/* Product Information */}
        <ProductInfo
          name={product.name}
          brand={product.brand}
          description={product.shortDescription}
          href={`/products/${product.slug}`}
        />

        {/* Product Rating */}
        <ProductRating
          rating={product.rating}
          reviewCount={product.reviewCount}
        />

        {/* Product Price */}
       {/* Product Price */}
<div className="mt-auto">
  <ProductPrice
    price={product.price}
    originalPrice={product.originalPrice}
    priceFrom={product.priceFrom}
  />
</div>

      </div>
    </article>
  );
}