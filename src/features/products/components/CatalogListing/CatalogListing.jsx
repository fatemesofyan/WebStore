import Link from "next/link";
import ProductCard from "../ProductCard/ProductCard";
import {
  getCatalogListing,
  catalogFilterParams,
  typeOptions,
  audienceOptions,
  sortOptions,
} from "../../services/catalogListing";
import CatalogSort from "./CatalogSort";
import styles from "./CatalogListing.module.css";

const filterLabels = {
  brand: "برند",
  type: "نوع محصول",
  audience: "نوع عطر",
  minPrice: "حداقل قیمت",
  maxPrice: "حداکثر قیمت",
  inStock: "فقط موجود",
  discount: "فقط تخفیف‌دار",
};

function catalogHref(action, params) {
  const query = new URLSearchParams(params).toString();
  return query ? `${action}?${query}` : action;
}

function SelectField({ name, label, options, value }) {
  return (
    <label className={styles.field}>
      {label}
      <select name={name} defaultValue={value}>
        <option value="">همه</option>
        {options.map(([key, title]) => (
          <option key={key} value={key}>{title}</option>
        ))}
      </select>
    </label>
  );
}

function PriceField({ name, label, value, placeholder }) {
  return (
    <label className={styles.field}>
      {label}
      <input type="number" name={name} min="0" step="1" inputMode="numeric"
        defaultValue={value ?? ""} placeholder={placeholder} />
    </label>
  );
}

function FilterPanel({ action, scope, filters, brands, resetHref }) {
  const brandOptions = [...new Set([...brands, ...(filters.brand ? [filters.brand] : [])])]
    .map(brand => [brand, brand]);
  return (
    <aside className={styles.sidebar} aria-label="فیلتر محصولات">
      <details open className={styles.panel}>
        <summary className={styles.panelHeading}>
          فیلترها <span aria-hidden="true">⌄</span>
        </summary>
        <form key={JSON.stringify(filters)} action={action} method="get" className={styles.form}>
          {Object.entries(scope).map(([key, value]) => (
            <input type="hidden" key={key} name={key} value={value} />
          ))}
          <input type="hidden" name="sort" value={filters.sort} />
          <SelectField name="type" label="دسته‌بندی‌ها" options={typeOptions} value={filters.type} />
          <SelectField name="audience" label="نوع عطر" options={audienceOptions} value={filters.audience} />
          <SelectField name="brand" label="برندها" options={brandOptions} value={filters.brand} />
          <fieldset className={styles.price}>
            <legend>محدوده قیمت (تومان)</legend>
            <PriceField name="minPrice" label="از" value={filters.minPrice} placeholder="حداقل" />
            <PriceField name="maxPrice" label="تا" value={filters.maxPrice} placeholder="حداکثر" />
          </fieldset>
          <label className={styles.check}>
            <input name="inStock" type="checkbox" value="1" defaultChecked={filters.inStock} />
            فقط کالاهای موجود
          </label>
          <label className={styles.check}>
            <input name="discount" type="checkbox" value="1" defaultChecked={filters.discount} />
            فقط کالاهای تخفیف‌دار
          </label>
          <button className={styles.apply} type="submit">اعمال فیلترها</button>
          <Link className={styles.clear} href={resetHref}>پاک کردن فیلترها</Link>
        </form>
      </details>
    </aside>
  );
}

function filterValueLabel(key, value) {
  if (key === "inStock" || key === "discount") return "";
  if (key === "minPrice" || key === "maxPrice") return `: ${Number(value).toLocaleString("fa-IR")} تومان`;
  const options = key === "type" ? typeOptions : key === "audience" ? audienceOptions : [];
  return `: ${options.find(([id]) => id === value)?.[1] ?? value}`;
}

function ActiveFilters({ action, params, active }) {
  const entries = Object.entries(active).filter(([key]) => key !== "sort");
  if (!entries.length) return null;
  return (
    <div className={styles.chips} aria-label="فیلترهای فعال">
      {entries.map(([key, value]) => {
        const next = { ...params };
        delete next[key];
        return (
          <Link key={key} href={catalogHref(action, next)} aria-label={`حذف فیلتر ${filterLabels[key]}`}>
            {filterLabels[key]}{filterValueLabel(key, value)} <span aria-hidden="true">×</span>
          </Link>
        );
      })}
    </div>
  );
}

export default function CatalogListing({
  products,
  title = "محصولات ممورا",
  description = "رایحه‌ای برای سلیقه و لحظه‌های شما",
  action = "/products",
  scope = {},
  searchParams = {},
  collectionKey,
}) {
  const { filters, brands, rows } = getCatalogListing(products, searchParams);
  const active = catalogFilterParams(filters);
  const params = { ...scope, ...active };
  const resetHref = catalogHref(action, {
    ...scope,
    ...(filters.sort === "default" ? {} : { sort: filters.sort }),
  });
  const editorialSort = ["best-sellers", "newest", "recommended"].includes(filters.sort);
  const invalidRange = filters.minPrice != null && filters.maxPrice != null && filters.minPrice > filters.maxPrice;

  return (
    <section dir="rtl" className={styles.catalog} data-product-section={collectionKey} aria-labelledby="catalog-title">
      <nav aria-label="مسیر صفحه" className={styles.breadcrumb}>
        <Link href="/">خانه</Link><span aria-hidden="true">/</span>
        {action !== "/products" || collectionKey ? <><Link href="/products">محصولات</Link><span aria-hidden="true">/</span></> : null}
        <span aria-current="page">{title}</span>
      </nav>
      <header className={styles.header}>
        <h1 id="catalog-title" data-products-section-title>{title}</h1>
        {description && <p>{description}</p>}
      </header>
      <div className={styles.layout}>
        <FilterPanel action={action} scope={scope} filters={filters} brands={brands} resetHref={resetHref} />
        <div className={styles.results}>
          <div className={styles.toolbar}>
            <CatalogSort action={action} params={params} value={filters.sort} options={sortOptions} />
            <span role="status">{rows.length.toLocaleString("fa-IR")} نتیجه</span>
          </div>
          <ActiveFilters action={action} params={params} active={active} />
          {editorialSort && <p className={styles.note}>ترتیب بر اساس برچسب‌ها و مجموعه‌های آزمایشی کاتالوگ است؛ آمار فروش و تاریخ انتشار واقعی هنوز متصل نیست.</p>}
          {invalidRange && <p role="alert" className={styles.note}>حداقل قیمت نباید بیشتر از حداکثر باشد.</p>}
          {rows.length ? (
            <div data-product-layout="list" className={styles.grid}>
              {rows.map(({ product, pricing }) => (
                <ProductCard key={product.id} product={product} pricing={pricing} mobileLayout="list" />
              ))}
            </div>
          ) : (
            <div className={styles.empty}>
              <p>محصولی با این شرایط یافت نشد.</p>
              <Link href={resetHref}>حذف فیلترها</Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
