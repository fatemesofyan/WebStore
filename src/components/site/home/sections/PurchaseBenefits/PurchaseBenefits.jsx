import { FiShield, FiTag, FiHeadphones, FiTruck } from "react-icons/fi";

const benefits = [
  {
    id: "quality",
    title: "تضمین کیفیت",
    description: "رایحه‌های منتخب و باکیفیت",
    icon: FiShield,
  },
  {
    id: "fair-price",
    title: "قیمت منصفانه",
    description: "کیفیت بالا، قیمت مناسب",
    icon: FiTag,
  },
  {
    id: "support",
    title: "پشتیبانی تخصصی",
    description: "مشاوره انتخاب رایحه",
    icon: FiHeadphones,
  },
  {
    id: "delivery",
    title: "ارسال سریع",
    description: "به سراسر کشور",
    icon: FiTruck,
  },
];

function BenefitItem({ title, description, icon: Icon }) {
  return (
    <article
      className="
        flex flex-col items-center justify-center
        gap-1.5 px-2 py-2 sm:gap-2 text-center
        lg:flex-row lg:gap-4 lg:px-4 lg:text-start

        sm:min-h-24 sm:py-2 lg:min-h-20
        sm:border-s sm:border-border-default
        sm:first:border-s-0
      "
    >
      {/* Benefit Icon */}
      <span
        className="
          grid size-10 shrink-0 place-items-center
          rounded-full
          border border-border-default
          bg-surface-card
          text-brand-ink

          sm:size-12
        "
      >
        <Icon
          aria-hidden="true"
          className="size-6 stroke-[1.8]"
        />
      </span>

      {/* Benefit Content */}
      <div className="space-y-0.5">
        <h3 className="text-sm font-bold text-text-primary sm:text-base">
          {title}
        </h3>

        <p className="text-sm leading-6 text-text-secondary">
          {description}
        </p>
      </div>
    </article>
  );
}

export default function PurchaseBenefits() {
  return (
    <section
      aria-label="مزایای خرید از ممورا"
      className="mx-auto mt-5 w-full max-w-7xl px-4 sm:mt-7 sm:px-6 lg:px-8"
    >
      {/* Background */}
      <div
        className="
          relative isolate
          w-full overflow-hidden

          rounded-2xl border border-border-default
          bg-surface-card

          px-3 py-2

          sm:px-7

          lg:px-4 lg:py-2
        "
      >
        {/* Benefits Grid */}
        <div
          className="
            relative z-10
            mx-auto grid max-w-7xl grid-cols-2 items-stretch
            gap-y-2

            sm:grid-cols-4 sm:gap-y-0
          "
        >
          {benefits.map(({ id, ...benefit }) => (
            <BenefitItem key={id} {...benefit} />
          ))}
        </div>
      </div>
    </section>
  );
}
