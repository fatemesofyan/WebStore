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
        gap-3 px-2 py-3 text-center

        sm:min-h-25 sm:py-2
        sm:border-s sm:border-[#D6B78C]/20
        sm:first:border-s-0
      "
    >
      {/* Benefit Icon */}
      <span
        className="
          grid size-11 shrink-0 place-items-center
          rounded-full
          border border-[#D6B78C]/80
          bg-[#D6B78C]/5
          text-[#D6B78C]

          sm:size-10
        "
      >
        <Icon
          aria-hidden="true"
          className="size-6 stroke-[1.8]"
        />
      </span>

      {/* Benefit Content */}
      <div className="space-y-1.5">
        <h3 className="text-sm font-bold text-text-inverse">
          {title}
        </h3>

        <p className="text-xs text-text-inverse/90">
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
      className="w-full py-10"
    >
      {/* Background */}
      <div
        className="
          relative isolate
          w-full overflow-hidden

          border-y border-[#D6B78C]/25

          bg-[#64412B]
          bg-[linear-gradient(90deg,#492E1E_0%,#543522_25%,#64412B_50%,#714A30_75%,#7A5436_100%)]

          px-5 py-4

          sm:px-7

          lg:min-h-27.5
          lg:px-10 lg:py-3
        "
      >
        {/* Benefits Grid */}
        <div
          className="
            relative z-10
            grid grid-cols-2 items-stretch
            gap-y-3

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