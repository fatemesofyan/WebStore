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
    <ul className="grid grid-cols-1 gap-1 rounded-2xl border border-border-default bg-surface-card p-2 sm:grid-cols-3 sm:gap-2 sm:p-3">
      {services.map(({ title, description, Icon }) => (
        <li
          key={title}
          className="flex min-w-0 items-center gap-2.5 px-2 py-1.5 sm:py-2 sm:flex-col sm:justify-center sm:gap-2 sm:px-2 sm:text-center sm:border-s sm:border-border-subtle sm:first:border-s-0"
        >
          <span className="grid size-9 sm:size-10 shrink-0 place-items-center rounded-full border border-border-subtle bg-surface-card text-brand-primary">
            <Icon aria-hidden="true" size={19} />
          </span>
          <span className="min-w-0">
            <span className="block text-sm font-semibold text-text-primary">
              {title}
            </span>
            <span className="mt-1 block text-sm leading-6 text-text-secondary">
              {description}
            </span>
          </span>
        </li>
      ))}
    </ul>
  );
}
