"use client";

import { useState } from "react";

import ProductCard from "../components/ProductCard/ProductCard";
import { mockProducts } from "./products";

export default function ProductCardPreview() {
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
      {/* Section Header */}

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

      {/* Product Grid */}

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
            isFavorite={favorites[product.id] ?? false}
            onToggleFavorite={() =>
              toggleFavorite(product.id)
            }
          />
        ))}
      </div>

    </section>
  );
}