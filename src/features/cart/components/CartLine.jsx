import Link from "next/link";
import Image from "next/image";
import { FiImage, FiMinus, FiPlus, FiTrash2 } from "react-icons/fi";
import { ROUTES } from "@/config/routes";
import Button from "@/components/ui/Button/Button";

const format = amount => amount.toLocaleString("fa-IR");
const quantityClass = "size-11! min-w-0! rounded-none! border-0! p-0!";
export default function CartLine({ line, onQuantity, onRemove }) {
  const { product, variant, quantity, total, discount } = line;
  const image = product.images?.find(item => item.isPrimary) ?? product.images?.[0];
  const href = ROUTES.PRODUCT_DETAIL(product.slug);
  return <li data-cart-line={line.key} className="grid grid-cols-[80px_minmax(0,1fr)] gap-3 rounded-xl border border-border-default bg-surface-card p-3 sm:grid-cols-[112px_minmax(0,1fr)] sm:gap-5 sm:p-5">
    <Link href={href} aria-label={`مشاهده ${product.name}`} className="relative grid aspect-square w-full place-items-center overflow-hidden rounded-lg bg-surface-card text-brand-ink focus-visible:outline-2 focus-visible:outline-border-focus">
      {image?.url ? <Image src={image.url} alt={image.alt || product.name} fill sizes="(max-width: 639px) 80px, 112px" className="object-contain p-1" /> : <FiImage size={26} aria-hidden="true" />}
      {image?.isIllustration && <span className="absolute bottom-0 bg-surface-card/95 px-1 text-[10px] text-text-secondary">تصویر نمونه</span>}
    </Link>
    <div className="min-w-0 space-y-3">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0"><p dir="auto" className="text-start text-xs font-medium text-brand-ink">{product.brand}</p><h2 className="break-words text-sm font-semibold sm:text-base"><Link href={href} className="hover:text-brand-primary" dir="auto">{product.name}</Link></h2><p className="mt-1 text-xs text-text-secondary">{variant.label}</p></div>
        <Button variant="subtle" aria-label={`حذف ${product.name} از سبد خرید`} onClick={onRemove} className="size-11! shrink-0 rounded-lg! p-0! text-status-error!"><FiTrash2 size={17} aria-hidden="true" /></Button>
      </div>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="inline-flex items-center overflow-hidden rounded-lg border border-border-default" role="group" aria-label={`تعداد ${product.name} ${variant.label}`}>
          <Button variant="subtle" className={quantityClass} disabled={quantity >= variant.stock} onClick={() => onQuantity(quantity + 1)} aria-label="افزایش تعداد"><FiPlus aria-hidden="true" size={16} /></Button>
          <span data-cart-quantity className="min-w-7 text-center text-sm font-semibold tabular-nums" aria-live="polite">{format(quantity)}</span>
          <Button variant="subtle" className={quantityClass} disabled={quantity <= 1} onClick={() => onQuantity(quantity - 1)} aria-label="کاهش تعداد"><FiMinus aria-hidden="true" size={16} /></Button>
        </div>
        <div className="text-end text-sm tabular-nums">
          <p className="text-xs text-text-secondary">هر عدد {format(variant.price)} تومان</p>
          {discount > 0 && <del className="block text-xs text-text-muted">{format(total + discount)} تومان</del>}
          <strong className="text-base text-brand-ink">{format(total)} <span className="text-xs font-medium">تومان</span></strong>
        </div>
      </div>
      {quantity >= variant.stock && <p className="text-xs text-status-warning">به حداکثر موجودی این گزینه رسیده‌اید.</p>}
    </div>
  </li>;
}
