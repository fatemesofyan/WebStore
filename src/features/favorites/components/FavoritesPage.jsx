"use client";

import { useMemo } from "react";
import { FiHeart } from "react-icons/fi";
import { useShopping } from "@/features/shopping/components/ShoppingProvider";
import { ShoppingPageState, StorageNotice } from "@/features/shopping/components/ShoppingPageState";
import ProductCard from "@/features/products/components/ProductCard/ProductCard";
import { getFavoriteProducts } from "../utils/favorites";

export default function FavoritesPage() {
  const { favorites, ready, unavailable, persistent } = useShopping();
  const products = useMemo(() => getFavoriteProducts(favorites), [favorites]);
  return <section className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 sm:py-10 lg:px-8" aria-labelledby="favorites-title">
    <header className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
      <div><h1 id="favorites-title" className="text-xl font-bold text-text-primary sm:text-3xl">علاقه‌مندی‌های من</h1><p className="mt-2 text-sm text-text-secondary">رایحه‌هایی که برای بعد نگه داشته‌اید.</p></div>
      {ready && <span aria-live="polite" className="text-sm text-text-secondary">{products.length.toLocaleString("fa-IR")} محصول</span>}
    </header>
    <StorageNotice persistent={persistent} />
    <ShoppingPageState ready={ready} unavailable={unavailable} empty={!products.length} Icon={FiHeart} title="هنوز محصولی ذخیره نکرده‌اید" description="با انتخاب قلب روی محصولات، رایحه‌های مورد علاقه‌تان را اینجا نگه دارید." />
    {ready && products.length > 0 && <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
      {products.map(product => <ProductCard key={product.id} product={product} mobileLayout="list" />)}
    </div>}
  </section>;
}
