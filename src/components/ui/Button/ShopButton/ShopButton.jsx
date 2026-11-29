import Link from "next/link";
import { FiShoppingBag, FiChevronLeft } from "react-icons/fi";

const variants = {
  gradient: `
    border border-accent-gold/40

    bg-linear-to-l
    from-accent-gold-hover
    via-brand-primary-hover
    to-brand-primary-active

    text-text-inverse

    shadow-[0_8px_22px_rgba(104,69,34,0.20)]

    hover:-translate-y-0.5
    hover:shadow-[0_12px_26px_rgba(104,69,34,0.28)]

    active:translate-y-0
  `,
};

export default function ShopButton({
  href,
  children = "مشاهده محصولات",
  variant = "gradient",
  className = "",
}) {
  const variantStyles = variants[variant] ?? variants.gradient;

  return (
    <Link
      href={href}
      className={`
        group relative isolate

        inline-flex h-14 w-full shrink-0
        items-center justify-center
        gap-5 overflow-hidden

        rounded-full px-6

        text-base font-medium
        leading-none

        transition-all
        duration-300
        ease-out

        focus-visible:outline-2
        focus-visible:outline-offset-2
        focus-visible:outline-accent-gold

        sm:w-62.5

        motion-reduce:transform-none
        motion-reduce:transition-none

        ${variantStyles}
        ${className}
      `}
    >
      {/* SHOPPING ICON */}

      <FiShoppingBag
        size={20}
        aria-hidden="true"
        className="
          relative z-10 shrink-0

          transition-transform duration-300
          group-hover:-translate-y-0.5

          motion-reduce:transform-none
          motion-reduce:transition-none
        "
      />

      {/* BUTTON TEXT */}

      <span className="relative z-10 whitespace-nowrap">
        {children}
      </span>

      {/* ARROW ICON */}

      <FiChevronLeft
        size={20}
        aria-hidden="true"
        className="
          relative z-10 shrink-0

          transition-transform duration-300
          group-hover:-translate-x-1

          motion-reduce:transform-none
          motion-reduce:transition-none
        "
      />
    </Link>
  );
}