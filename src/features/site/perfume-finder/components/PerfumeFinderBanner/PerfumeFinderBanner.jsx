import Button from "@/components/ui/Button/button";
import Image from "next/image";
import Link from "next/link";
import { FiArrowLeft } from "react-icons/fi";

// Mobile image fade
// Mobile image fade
const mobileImageFade = `
  linear-gradient(
    to bottom,
    black 48%,
    rgb(0 0 0 / 96%) 55%,
    rgb(0 0 0 / 85%) 62%,
    rgb(0 0 0 / 65%) 70%,
    rgb(0 0 0 / 40%) 78%,
    rgb(0 0 0 / 18%) 86%,
    rgb(0 0 0 / 5%) 94%,
    transparent 100%
  )
`;

export default function PerfumeFinderBanner() {
  return (
    // Full-width banner
    <section
      aria-labelledby="perfume-finder-title"
  className="
  relative isolate left-1/2 -translate-x-1/2
  flex w-screen max-w-none flex-col items-center
  overflow-hidden border-y border-accent-gold/40

  bg-[#4C2A13]
  bg-[linear-gradient(90deg,#402410_0%,#4C2A13_25%,#58351B_50%,#634024_75%,#6B4A2D_100%)]

  lg:grid lg:min-h-[280px] lg:aspect-[3.8/1]
  lg:place-items-center lg:bg-none
"
    >
      {/* Background image */}
      <div
        style={{ "--mobile-image-fade": mobileImageFade }}
        className="
          relative h-[clamp(9rem,46vw,14rem)] w-full
          [mask-image:var(--mobile-image-fade)]

          lg:absolute lg:inset-0 lg:-z-10 lg:h-full
          lg:[mask-image:none]
        "
      >
        <Image
          src="/images/banners/Finder‌Banner7.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-right lg:object-[center_60%]"
        />
      </div>

      {/* Banner content */}
      <div
        className="
          relative z-10 -mt-2 flex w-full flex-col items-center
          gap-2.5 px-5 pb-6 text-center

          lg:mt-0 lg:w-[46%] lg:justify-center
          lg:gap-4 lg:px-2 lg:py-6
        "
      >
        {/* Decorative label */}
        <div className="flex items-center gap-2.5 lg:gap-3">
          <span
            aria-hidden="true"
            className="h-px w-7 bg-accent-gold/70 lg:w-12"
          />

          <span
            aria-hidden="true"
            className="size-1.5 rotate-45 bg-accent-gold lg:size-3"
          />

          <span className="text-xs font-semibold text-accent-gold-muted lg:text-base">
            آزمون انتخاب عطر
          </span>

          <span
            aria-hidden="true"
            className="size-1.5 rotate-45 bg-accent-gold lg:size-3"
          />

          <span
            aria-hidden="true"
            className="h-px w-7 bg-accent-gold/70 lg:w-12"
          />
        </div>

        {/* Main title */}
        <h2
          id="perfume-finder-title"
          className="
            text-balance text-xl font-extrabold leading-relaxed
            text-brand-primary-soft
            sm:text-2xl xl:text-[28px] 2xl:text-[32px]
          "
        >
          عطر مناسب شما کدام است؟
        </h2>

        {/* Description */}
        <p
          className="
            max-w-sm text-pretty text-sm font-medium leading-7
            text-accent-gold-muted
            lg:max-w-none lg:leading-8 xl:text-base
          "
        >
          با پاسخ به چند سؤال ساده، رایحه‌ای متناسب با سلیقه‌تان پیشنهاد می‌دهیم.
        </p>

        {/* CTA button */}
        <Link
          href="/perfume-finder"
          className="
            mt-2 inline-flex w-full max-w-72 rounded-full
            focus-visible:outline-2 focus-visible:outline-offset-4
            focus-visible:outline-brand-primary-soft
            lg:mt-3 lg:w-auto lg:max-w-none
          "
        >
          <Button
            as="span"
            variant="category"
            shape="pill"
            className="
              inline-flex min-h-11 w-full items-center justify-center
              gap-3 border border-accent-gold/75! px-7 py-3

              transition-colors duration-300

              bg-none!
              bg-accent-gold-muted!
              text-brand-primary-active!
              hover:bg-brand-primary-soft!

              lg:bg-brand-primary-active!
              lg:text-brand-primary-soft!
              lg:hover:bg-brand-primary-hover!
            "
          >
            انتخاب رایحه من
            <FiArrowLeft size={18} aria-hidden="true" />
          </Button>
        </Link>
      </div>
    </section>
  );
}