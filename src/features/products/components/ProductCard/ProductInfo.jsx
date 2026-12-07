import Link from "next/link";

export default function ProductInfo({
  name,
  brand,
  description,
  href,
}) {
  return (
    <div className="w-full min-w-0 space-y-1.5 text-center">

      {/* Brand */}
      <div className="flex min-w-0 items-center justify-center gap-2 sm:gap-3">
        <span
          aria-hidden="true"
          className="
            h-px w-2 shrink-0
            bg-linear-to-r
            from-accent-gold/70
            to-transparent
            sm:w-4 lg:w-5
          "
        />

        <span
          dir="auto"
          className="
            min-w-0 max-w-full truncate
            font-serif text-xs font-medium
            tracking-wide uppercase
            text-brand-ink
            sm:text-sm sm:tracking-wider
          "
        >
          {brand}
        </span>

        <span
          aria-hidden="true"
          className="
            h-px w-2 shrink-0
            bg-linear-to-l
            from-accent-gold/70
            to-transparent
            sm:w-4 lg:w-5
          "
        />
      </div>

      {/* Product Name */}
      <h3
        dir="auto"
        className="
          line-clamp-2 min-h-10 sm:min-h-12
          text-sm sm:text-base
          font-semibold
          leading-5 sm:leading-6
          text-text-primary
          transition-colors duration-300
          group-hover:text-brand-ink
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
            line-clamp-1
            text-xs leading-5 sm:text-sm sm:leading-6
            text-text-secondary
          "
        >
          {description}
        </p>
      )}

    </div>
  );
}
