"use client";

import { useState } from "react";
import Link from "next/link";
import Button from "@/components/ui/Button/Button";
import { ROUTES } from "@/config/routes";

import ProductCard from "../ProductCard/ProductCard";
import { mockProducts } from "../../mocks/products";
import getProductPricing from "../../utils/getProductPricing";

export default function ProductSection({ showCatalogLink = false }) {
  // Temporary local state until favorites are moved to the planned Redux store.
  const [favorites, setFavorites] = useState({});

  const toggleFavorite = (productId) => {
    setFavorites((previous) => ({
      ...previous,
      [productId]: !previous[productId],
    }));
  };

  return (
    <section
      aria-labelledby="products-section-title"
      className="
        mx-auto w-full max-w-7xl
        px-4 sm:px-6 lg:px-8
        pb-12 pt-2 sm:pb-14 sm:pt-4
      "
    >
      <div className="mb-7 text-center sm:mb-9">
        <h2
          id="products-section-title"
          className="
            text-2xl sm:text-3xl
            font-bold leading-tight
            text-text-primary
          "
        >
          محصولات ممورا
        </h2>
        <p className="mt-2 text-sm leading-7 text-text-secondary sm:text-base">رایحه‌ای برای سلیقه و لحظه‌های شما</p>
      </div>

      <div
        className="
          grid
          grid-cols-2
          gap-3
          sm:gap-5
          lg:grid-cols-3
          xl:grid-cols-4
        "
      >
        {mockProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            pricing={getProductPricing(product)}
            isFavorite={favorites[product.id] ?? false}
            onToggleFavorite={() => toggleFavorite(product.id)}
          />
        ))}
      </div>
      {showCatalogLink && (
        <div className="mt-7 flex justify-center sm:mt-9">
          <Button
            as={Link}
            href={ROUTES.PRODUCTS}
            variant="outline"
            className="min-h-12 px-7 text-sm font-semibold"
          >
            مشاهده همه محصولات
          </Button>
        </div>
      )}
    </section>
  );
}
