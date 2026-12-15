import ProductGallery from "./ProductGallery/ProductGallery";
import ProductPurchasePanel from "./ProductPurchasePanel/ProductPurchasePanel";
import ProductInformation from "./ProductInformation/ProductInformation";
import RelatedProducts from "./RelatedProducts";
import Link from "next/link";
import { FiChevronLeft, FiHome } from "react-icons/fi";
import { ROUTES } from "@/config/routes";

function ProductBreadcrumb({ product, content }) {
  return (
    <nav aria-label="مسیر صفحه" className="mb-3 sm:mb-4 overflow-x-auto sm:mb-6">
      <ol className="flex min-w-max items-center gap-2 text-xs sm:text-sm text-text-secondary">
        <li>
          <Link
            href={ROUTES.HOME}
            aria-label="خانه"
            className="inline-flex items-center gap-1 transition-colors hover:text-brand-primary"
          >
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
        <li><span className="text-text-muted">{product.brand}</span></li>
        <li aria-hidden="true"><FiChevronLeft size={13} /></li>
        <li aria-current="page" className="font-semibold text-text-primary">
          {content.displayName}
        </li>
      </ol>
    </nav>
  );
}

export default function ProductDetail({ product, content, relatedProducts }) {
  return (
    <div className="w-full bg-surface-card pb-10 lg:pb-14">
      <div className="mx-auto w-full max-w-[1280px] px-3 pt-3 sm:px-6 sm:pt-6 lg:px-8">
        <ProductBreadcrumb product={product} content={content} />
        <div
          dir="rtl"
          className="grid items-start gap-4 sm:gap-7 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-8 xl:gap-10"
        >
          <ProductGallery key={`gallery-${product.id}`} product={product} />
          <ProductPurchasePanel
            key={`purchase-${product.id}`}
            product={product}
            content={content}
          />
        </div>
      </div>

      <ProductInformation key={`information-${product.id}`} product={product} content={content} />
      <div className="mx-auto w-full max-w-[1280px] px-3 sm:px-6 lg:px-8">
        <RelatedProducts relatedProducts={relatedProducts} />
      </div>
    </div>
  );
}
