import { ROUTES } from "@/config/routes";
import getProductPricing from "../../utils/getProductPricing";
import ProductImage from "./ProductImage";
import ProductInfo from "./ProductInfo";
import ProductPrice from "./ProductPrice";
import ProductBadges from "./ProductBadges";
import ProductRating from "./ProductRating";

export default function ProductCard({
  product,
  pricing = getProductPricing(product),
  eager = false,
  mobileLayout = "grid",
}) {
  // An explicit empty gallery means that no product image has been verified.
  const gallery = Array.isArray(product.images) ? product.images : null;
  const primary = gallery?.find(image => image?.isPrimary && image.url) ?? gallery?.find(image => image?.url);
  const source = gallery ? primary?.url : product.image;
  // Only the mobile catalog uses a horizontal layout (image right, details left in RTL).
  const isMobileList = mobileLayout === "list";
  const mobileClass = isMobileList
    ? "max-sm:flex-row max-sm:gap-2 max-sm:items-stretch max-sm:p-2"
    : "";
  return (
    <article
      data-product-card={product.slug}
      className={`group relative isolate flex h-full w-full min-w-0 flex-col overflow-hidden rounded-xl border border-border-default bg-surface-card p-1.5 sm:p-2 transition-colors duration-300 hover:border-accent-gold/80 focus-within:border-brand-primary focus-within:after:pointer-events-none focus-within:after:absolute focus-within:after:inset-0 focus-within:after:z-30 focus-within:after:rounded-[inherit] focus-within:after:border focus-within:after:border-brand-primary/60 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-border-focus ${mobileClass}`}
    >
      <ProductImage
        productId={product.id}
        source={source}
        alt={primary?.alt || product.name}
        isIllustration={primary?.isIllustration}
        eager={eager}
        mobileLayout={mobileLayout}
      >
        <ProductBadges
          badges={product.badges}
          discountRate={pricing.discountRate}
          stock={product.stock}
        />
      </ProductImage>

      <div className={`flex min-w-0 flex-1 flex-col items-center gap-0.5 px-1 pb-1 pt-1 sm:px-1.5 sm:pb-1.5 sm:pt-1.5 ${isMobileList ? "max-sm:items-start max-sm:gap-1 max-sm:text-start" : ""}`}>
        <ProductInfo
          mobileList={isMobileList}
          name={product.name}
          brand={product.brand}
          description={product.shortDescription}
          href={ROUTES.PRODUCT_DETAIL(product.slug)}
        />
        <ProductRating mobileList={isMobileList} rating={product.rating} reviewCount={product.reviewCount} />

        <div className="mt-auto w-full pt-1">
          <ProductPrice
            mobileList={isMobileList}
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
