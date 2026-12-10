import Link from "next/link";
import { FiChevronLeft, FiHome } from "react-icons/fi";
import { ROUTES } from "@/config/routes";
import getProductPricing from "../../utils/getProductPricing";
import ProductGallery from "./ProductGallery";
import ProductPurchasePanel from "./ProductPurchasePanel";
import ProductInformation from "./ProductInformation";
import RelatedProducts from "./RelatedProducts";

export default function ProductDetail({ product, content }) {
  const pricing = getProductPricing(product);

  return (
    <div className="mx-auto w-full max-w-[1440px] px-4 pb-16 pt-5 sm:px-6 sm:pt-7 lg:px-8 lg:pb-20">
      <nav aria-label="مسیر صفحه" className="mb-5 overflow-x-auto sm:mb-7">
        <ol className="flex min-w-max items-center gap-2 text-xs text-text-secondary sm:text-sm">
          <li>
            <Link href={ROUTES.HOME} aria-label="خانه" className="inline-flex items-center gap-1 transition-colors hover:text-brand-primary">
              <FiHome aria-hidden="true" size={14} />
              خانه
            </Link>
          </li>
          <li aria-hidden="true"><FiChevronLeft size={13} /></li>
          <li>
            <Link href={ROUTES.PRODUCTS} className="transition-colors hover:text-brand-primary">
              محصولات
            </Link>
          </li>
          <li aria-hidden="true"><FiChevronLeft size={13} /></li>
          <li>
            <span className="text-text-muted">{product.brand}</span>
          </li>
          <li aria-hidden="true"><FiChevronLeft size={13} /></li>
          <li aria-current="page" className="font-semibold text-text-primary">
            {content.displayName}
          </li>
        </ol>
      </nav>

      <div
        dir="ltr"
        className="grid items-start gap-7 lg:grid-cols-[minmax(0,1.08fr)_minmax(390px,0.92fr)] lg:gap-9 xl:gap-12"
      >
        <ProductGallery product={product} />
        <ProductPurchasePanel
          product={product}
          content={content}
          pricing={pricing}
        />
      </div>

      <ProductInformation product={product} content={content} />
      <RelatedProducts currentProduct={product} />
    </div>
  );
}
