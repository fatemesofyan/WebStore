"use client";

import { useState } from "react";

import ProductCard from "../ProductCard/ProductCard";
import { mockProducts } from "../../mocks/products";
import getProductPricing from "../../utils/getProductPricing";

export default function ProductSection() {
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
      className="
        mx-auto w-full max-w-7xl
        px-4 sm:px-6 lg:px-8
        py-12 sm:py-16
      "
    >
      <div className="mb-10 text-center">
        <h2
          className="
            text-2xl sm:text-3xl
            font-semibold
            text-text-primary
          "
        >
          محصولات ممورا
        </h2>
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
    </section>
  );
}
