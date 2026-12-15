import Link from "next/link";
import { FiChevronLeft } from "react-icons/fi";
import { ROUTES } from "@/config/routes";
import ProductCard from "../ProductCard/ProductCard";
import getProductPricing from "../../utils/getProductPricing";

export default function RelatedProducts({ relatedProducts = [] }) {
  const hasRelated = relatedProducts.length > 0;

  return (
    <section aria-labelledby="related-products-title" className="mt-6 sm:mt-10">
      <div className={`flex flex-wrap items-center justify-between gap-2 sm:gap-4 ${hasRelated ? "mb-3 sm:mb-5" : "rounded-2xl border border-border-default bg-surface-card p-4 sm:p-6"}`}>
        <div>
          <h2 id="related-products-title" className="text-lg font-bold text-text-primary sm:text-xl">
            {hasRelated ? "محصولات مرتبط" : "رایحه‌های بیشتر در ممورا"}
          </h2>
          <p className="mt-1 text-sm leading-6 text-text-secondary">
            {hasRelated ? "گزینه‌هایی از خانواده بویایی، آکوردها یا برند این محصول" : "برای کشف عطرهای دیگر، مجموعه محصولات ممورا را ببینید."}
          </p>
        </div>
        <Link href={ROUTES.PRODUCTS} className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-brand-primary px-4 text-sm font-semibold text-brand-primary hover:bg-surface-hover focus-visible:outline-2 focus-visible:outline-border-focus">
          مشاهده همه محصولات <FiChevronLeft aria-hidden="true" size={16} />
        </Link>
      </div>
      {hasRelated && (
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
          {relatedProducts.map((product) => (
            <ProductCard key={product.id} product={product} pricing={getProductPricing(product)} eager />
          ))}
        </div>
      )}
    </section>
  );
}
