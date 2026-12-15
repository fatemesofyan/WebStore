"use client";

import { useState } from "react";
import Link from "next/link";
import { FiArrowLeft } from "react-icons/fi";
import Button from "@/components/ui/Button/Button";
import { ROUTES } from "@/config/routes";

import ProductCard from "../ProductCard/ProductCard";
import { mockProducts } from "../../mocks/products";
import getProductPricing from "../../utils/getProductPricing";

export default function ProductSection({ showCatalogLink = false, limit }) {
  const products = limit == null ? mockProducts : mockProducts.slice(0, limit);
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
        pb-8 pt-2 sm:pb-14 sm:pt-4
      "
    >
      <div className={`mb-4 sm:mb-9 ${showCatalogLink ? "grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-2 gap-y-1 sm:gap-3 text-start" : "text-center"}`}>
        <div className={showCatalogLink ? "contents sm:block" : undefined}>
          <h2 id="products-section-title" className="text-xl font-bold leading-tight text-text-primary sm:text-3xl">
            محصولات ممورا
          </h2>
          <p className="mt-1 sm:mt-2 text-sm leading-6 sm:leading-7 text-text-secondary sm:text-base max-sm:col-span-2 max-sm:row-start-2">رایحه‌ای برای سلیقه و لحظه‌های شما</p>
        </div>
        {showCatalogLink && (
          <Button
            as={Link}
            href={ROUTES.PRODUCTS}
            variant="outline"
            aria-label="مشاهده همه محصولات"
            className="shrink-0 min-h-11 gap-1.5 px-2.5! text-xs! sm:text-sm! font-semibold whitespace-nowrap sm:gap-2 sm:px-7!"
          >
            <span className="sm:hidden">مشاهده همه</span>
            <span className="hidden sm:inline">مشاهده همه محصولات</span>
            <FiArrowLeft size={16} aria-hidden="true" className="shrink-0" />
          </Button>
        )}
      </div>

      <div
        className={`grid grid-cols-2 gap-2.5 sm:gap-5 ${showCatalogLink ? "lg:grid-cols-4" : "lg:grid-cols-3 xl:grid-cols-4"}`}
      >
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            eager
            pricing={getProductPricing(product)}
            isFavorite={favorites[product.id] ?? false}
            onToggleFavorite={() => toggleFavorite(product.id)}
          />
        ))}
      </div>
    </section>
  );
}
