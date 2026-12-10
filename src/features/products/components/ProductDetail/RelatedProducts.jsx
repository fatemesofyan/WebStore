import ProductCard from "../ProductCard/ProductCard";
import { mockProducts } from "../../mocks/products";
import getProductPricing from "../../utils/getProductPricing";

export default function RelatedProducts({ currentProduct }) {
  const relatedProducts = mockProducts
    .filter((product) => product.id !== currentProduct.id)
    .slice(0, 4);

  if (relatedProducts.length === 0) return null;

  return (
    <section aria-labelledby="related-products-title" className="mt-12 sm:mt-16">
      <div className="mb-5 flex items-end justify-between gap-4">
        <div>
          <h2 id="related-products-title" className="text-xl font-bold text-text-primary sm:text-2xl">
            محصولات مشابه
          </h2>
          <p className="mt-1 text-xs leading-6 text-text-secondary sm:text-sm">
            رایحه‌های دیگری که ممکن است بپسندید
          </p>
        </div>
        <span className="hidden text-xs text-text-muted sm:block">پیشنهاد ممورا</span>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
        {relatedProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            pricing={getProductPricing(product)}
          />
        ))}
      </div>
    </section>
  );
}
