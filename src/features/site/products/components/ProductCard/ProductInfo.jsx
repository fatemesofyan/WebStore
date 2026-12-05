import Link from "next/link";

export default function ProductInfo({
  name,
  brand,
  description,
  href,
}) {
  return (
    <div className="space-y-2 text-center">

      {/* Brand */}
      <div className="flex items-center justify-center gap-3">

        <span
          aria-hidden="true"
          className="
            h-px w-10
            bg-linear-to-l
            from-accent-gold/70
            to-transparent
          "
        />

        <span
          dir="auto"
          className="
            font-serif
            text-lg font-medium
            tracking-widest
            uppercase
            text-brand-primary
          "
        >
          {brand}
        </span>

        <span
          aria-hidden="true"
          className="
            h-px w-10
            bg-linear-to-r
            from-accent-gold/70
            to-transparent
          "
        />

      </div>

      {/* Product Name */}
      <h3
        dir="auto"
        className="
          line-clamp-2
          text-sm sm:text-base
          font-semibold
          leading-6
          text-text-primary
          transition-colors duration-300
          group-hover:text-brand-primary
        "
      >
        <Link
          href={href}
          className="
            after:absolute
            after:inset-0
            after:z-10
            focus-visible:outline-none
          "
        >
          {name}
        </Link>
      </h3>

      {/* Short Description */}
      {description && (
        <p
          className="
            truncate
            text-xs sm:text-sm
            text-text-secondary
          "
        >
          {description}
        </p>
      )}

    </div>
  );
}