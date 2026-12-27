"use client";

import { useId } from "react";
import Link from "next/link";
import { FiArrowLeft } from "react-icons/fi";
import ShelfCarousel from "@/components/ui/Carousel/ShelfCarousel";
import Button from "@/components/ui/Button/Button";
import { ROUTES } from "@/config/routes";

import ProductCard from "../ProductCard/ProductCard";
import { mockProducts } from "../../mocks/products";
import styles from "./ProductSection.module.css";

const accessibility = {
  prevSlideMessage: "محصولات قبلی",
  nextSlideMessage: "محصولات بعدی",
};

export default function ProductSection({
  products = mockProducts,
  title = "محصولات ممورا",
  description = "رایحه‌ای برای سلیقه و لحظه‌های شما",
  layout = "list",
  headingAs = "h2",
  showCatalogLink = false,
  limit,
  carouselClassName,
  collectionKey,
  catalogHref = ROUTES.PRODUCTS,
}) {
  const headingId = useId();
  const visibleProducts = limit == null ? products : products.slice(0, limit);
  const isCarousel = layout === "carousel";
  const mobileLayout = isCarousel ? "carousel" : "list";
  const Heading = headingAs;

  const renderCard = (product) => (
    <ProductCard
      key={product.id}
      product={product}
      mobileLayout={mobileLayout}
    />
  );

  return (
    <section
      aria-labelledby={headingId}
      data-product-section={collectionKey}
      className="
        mx-auto w-full max-w-7xl
        px-4 sm:px-6 lg:px-8
        pb-8 pt-2 sm:pb-14 sm:pt-4
      "
    >
      <div
        className={`mb-4 sm:mb-9 ${
          showCatalogLink
            ? "grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-2 gap-y-1 sm:gap-3 text-start"
            : "text-center"
        }`}
      >
        <div className={showCatalogLink ? "contents sm:block" : undefined}>
          <Heading
            id={headingId}
            data-products-section-title
            className="text-xl font-bold leading-tight text-text-primary sm:text-3xl"
          >
            {title}
          </Heading>
          {description && (
            <p className="mt-1 sm:mt-2 text-sm leading-6 sm:leading-7 text-text-secondary sm:text-base max-sm:col-span-2 max-sm:row-start-2">
              {description}
            </p>
          )}
        </div>
        {showCatalogLink && (
          <Button
            as={Link}
            href={catalogHref}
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

      {isCarousel ? (
        <ShelfCarousel
          data-product-layout="carousel"
          className={[styles.products, carouselClassName].filter(Boolean).join(" ")}
          a11y={accessibility}
        >
          {visibleProducts.map(renderCard)}
        </ShelfCarousel>
      ) : (
        <div data-product-layout="list" className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
          {visibleProducts.map(renderCard)}
        </div>
      )}
    </section>
  );
}
