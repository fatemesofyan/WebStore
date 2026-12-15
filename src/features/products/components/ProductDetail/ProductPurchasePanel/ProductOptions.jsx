import { FiMinus, FiPlus } from "react-icons/fi";
import Button from "@/components/ui/Button/Button";
import { getInventoryStatus } from "../../../utils/productPurchase";

function ProductVolumeOptions({ options, selectedKey, onSelect, disabled }) {
  if (options.length <= 1) {
    return null;
  }

  return (
    <fieldset className="space-y-2 sm:space-y-3" disabled={disabled}>
      <legend className="text-sm font-semibold text-text-primary">انتخاب حجم</legend>
      <div className="grid grid-cols-2 min-[360px]:grid-cols-3 gap-2 sm:gap-3">
        {options.map((option) => {
          const selected = option.key === selectedKey;

          return (
            <Button
              key={option.key}
              type="button"
              variant={selected ? "outline" : "subtle"}
              aria-pressed={selected}
              onClick={() => onSelect(option.key)}
              className={`min-h-14! flex-col gap-1 rounded-lg! px-2! py-2 text-xs! sm:text-base! ${selected ? "bg-surface-card font-bold inset-ring-1 inset-ring-brand-primary/60" : "font-medium"
                }`}
            >
              <span>{option.label}</span>
              {option.price == null && <span className="text-xs leading-5 text-text-secondary sm:text-sm">قیمت نامشخص</span>}
              {option.price != null && option.stock === 0 && <span className="text-xs leading-5 text-text-secondary sm:text-sm">ناموجود</span>}
            </Button>
          );
        })}
      </div>
    </fieldset>
  );
}

const tones = {
  unknown: ["text-status-neutral", "bg-status-neutral"],
  out: ["text-product-out-of-stock", "bg-product-out-of-stock"],
  low: ["text-product-low-stock", "bg-product-low-stock"],
  available: ["text-product-in-stock", "bg-product-in-stock"],
};

function ProductInventoryStatus({ stock }) {
  const { label, tone } = getInventoryStatus(stock);
  const [textClass, dotClass] = tones[tone];
  return (
    <span className={`inline-flex items-center gap-1.5 text-sm font-medium ${textClass}`}>
      <span aria-hidden="true" className={`size-2 rounded-full ${dotClass}`} />
      {label}
    </span>
  );
}

function ProductQuantityControl({ quantity, stock, onDecrease, onIncrease, disabled }) {
  const canChange = Number.isSafeInteger(stock) && stock > 0 && !disabled;

  return (
    <div className="flex items-center justify-between gap-4">
      <span className="text-sm font-semibold text-text-primary">تعداد</span>
      <div className="flex items-center overflow-hidden rounded-xl border border-border-default bg-surface-card">
        <Button
          variant="subtle"
          type="button"
          aria-label="کاهش تعداد"
          disabled={!canChange || quantity <= 1}
          onClick={onDecrease}
          className="size-11 sm:size-10 shrink-0 min-h-11! sm:min-h-10! rounded-none! border-0! px-0!"
        >
          <FiMinus aria-hidden="true" size={15} className="shrink-0" />
        </Button>
        <output aria-live="polite" className="grid h-11 sm:h-10 min-w-10 sm:min-w-12 place-items-center border-x border-border-subtle text-sm font-semibold tabular-nums text-text-primary">
          {quantity.toLocaleString("fa-IR")}
        </output>
        <Button
          variant="subtle"
          type="button"
          aria-label="افزایش تعداد"
          disabled={!canChange || quantity >= stock}
          onClick={onIncrease}
          className="size-11 sm:size-10 shrink-0 min-h-11! sm:min-h-10! rounded-none! border-0! px-0!"
        >
          <FiPlus aria-hidden="true" size={15} className="shrink-0" />
        </Button>
      </div>
    </div>
  );
}

export default function ProductOptions({
  variants,
  selectedVariant,
  quantity,
  disabled,
  onSelect,
  onQuantityChange,
}) {
  return (
    <>
      <ProductVolumeOptions
        options={variants}
        selectedKey={selectedVariant.key}
        onSelect={onSelect}
        disabled={disabled}
      />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <ProductQuantityControl
          quantity={quantity}
          stock={selectedVariant.stock}
          onDecrease={() => onQuantityChange(-1)}
          onIncrease={() => onQuantityChange(1)}
          disabled={disabled}
        />
        <ProductInventoryStatus stock={selectedVariant.stock} />
      </div>
    </>
  );
}
