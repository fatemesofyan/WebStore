import Link from "next/link";
import { FiShoppingBag, FiChevronLeft } from "react-icons/fi";

const variants = {
  // 1. Soft Luxury Gradient
  gradient: `
    border border-accent-gold/50

    bg-linear-to-l
    from-[#B99562]
    via-brand-primary
    to-brand-primary-active

    text-text-inverse

    shadow-[0_8px_22px_rgba(104,69,34,0.20)]

    hover:-translate-y-0.5
    hover:shadow-[0_12px_26px_rgba(104,69,34,0.24)]

    active:translate-y-0
  `,

  // 2. Soft Elevated
  elevated: `
    border border-brand-primary-active

    bg-brand-primary-active
    text-text-inverse

    shadow-[0_5px_0_#4A301A,0_11px_22px_rgba(43,33,28,0.15)]

    hover:translate-y-[2px]
    hover:shadow-[0_3px_0_#4A301A,0_7px_18px_rgba(43,33,28,0.16)]

    active:translate-y-[4px]
    active:shadow-none
  `,

  // 3. Smooth Hover Fill
  fill: `
    border border-brand-primary

    bg-transparent
    text-brand-primary

    before:absolute
    before:inset-0
    before:z-0
    before:translate-x-full
    before:rounded-full
    before:bg-brand-primary-active

    before:transition-transform
    before:duration-500
    before:ease-out

    hover:border-brand-primary-active
    hover:text-text-inverse
    hover:before:translate-x-0

    focus-visible:text-text-inverse
    focus-visible:before:translate-x-0

    motion-reduce:before:transition-none
  `,
};

export default function ShopButton({
  href,
  children = "فروشگاه",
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
        gap-4 overflow-hidden

        rounded-full px-6

        text-sm font-medium
        leading-none

        transition-all
        duration-300
        ease-out

        focus-visible:outline-2
        focus-visible:outline-offset-2
        focus-visible:outline-accent-gold

        sm:w-[200px]

        motion-reduce:transform-none
        motion-reduce:transition-none

        ${variantStyles}
        ${className}
      `}
    >
      {/* Shopping Icon */}
      <FiShoppingBag
        size={17}
        aria-hidden="true"
        className="
          relative z-10 shrink-0
          transition-transform duration-300
          group-hover:-translate-y-0.5
          motion-reduce:transform-none
        "
      />

      {/* Button Text */}
      <span className="relative z-10 whitespace-nowrap">
        {children}
      </span>

      {/* Arrow Icon */}
      <FiChevronLeft
        size={17}
        aria-hidden="true"
        className="
          relative z-10 shrink-0
          transition-transform duration-300
          group-hover:-translate-x-1
          motion-reduce:transform-none
        "
      />
    </Link>
  );
}