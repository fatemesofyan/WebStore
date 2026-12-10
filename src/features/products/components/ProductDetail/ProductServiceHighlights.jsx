import { FiRefreshCw, FiShield, FiTruck } from "react-icons/fi";

const services = [
  {
    title: "ارسال سریع و مطمئن",
    description: "تحویل سفارش در بسته‌بندی امن",
    Icon: FiTruck,
  },
  {
    title: "پشتیبانی بازگشت کالا",
    description: "مطابق شرایط فروشگاه",
    Icon: FiRefreshCw,
  },
  {
    title: "ضمانت اصالت کالا",
    description: "اطمینان از اصالت محصول",
    Icon: FiShield,
  },
];

export default function ProductServiceHighlights() {
  return (
    <ul className="grid grid-cols-1 gap-2 rounded-2xl border border-border-subtle bg-surface-section p-3 sm:grid-cols-3 sm:gap-3 sm:p-4">
      {services.map(({ title, description, Icon }) => (
        <li
          key={title}
          className="flex min-w-0 items-center gap-3 rounded-xl px-2 py-2 sm:flex-col sm:justify-center sm:gap-2 sm:px-1 sm:text-center"
        >
          <span className="grid size-10 shrink-0 place-items-center rounded-full bg-surface-card text-brand-primary shadow-memora-sm">
            <Icon aria-hidden="true" size={19} />
          </span>
          <span className="min-w-0">
            <span className="block text-xs font-semibold text-text-primary sm:text-sm">
              {title}
            </span>
            <span className="mt-1 block text-[11px] leading-5 text-text-secondary">
              {description}
            </span>
          </span>
        </li>
      ))}
    </ul>
  );
}
