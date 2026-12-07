import Button from "@/components/ui/Button/Button";
import Image from "next/image";
import Link from "next/link";
import { FiArrowLeft } from "react-icons/fi";

export default function PerfumeFinderBanner() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
      <section
        aria-labelledby="perfume-finder-title"
    className="
    relative isolate
    flex w-full flex-col items-center
    overflow-hidden rounded-2xl border border-accent-gold/40 sm:rounded-3xl

    bg-surface-finder
    [background-image:var(--gradient-finder)]

    lg:grid lg:min-h-[280px] lg:aspect-[4/1]
    lg:place-items-center lg:bg-none
  "
      >
        {/* Background image */}
        <div
          className="
            relative h-[clamp(9rem,46vw,14rem)] w-full
            [mask-image:var(--gradient-finder-mask)]

            lg:absolute lg:inset-0 lg:-z-10 lg:h-full
            lg:[mask-image:none]
          "
        >
          <Image
            src="/images/banners/Finder‌Banner7.png"
            alt=""
            fill
            sizes="(max-width: 1279px) 100vw, 1216px"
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

            <span className="text-sm font-semibold text-accent-on-dark lg:text-base">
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
              text-balance text-2xl font-bold leading-relaxed
              text-text-inverse
              sm:text-3xl
            "
          >
            عطر مناسب شما کدام است؟
          </h2>

          {/* Description */}
          <p
            className="
              max-w-sm text-pretty text-sm font-medium leading-7
              text-text-inverse
              lg:max-w-none lg:leading-8 xl:text-base
            "
          >
            با پاسخ به چند سؤال ساده، رایحه‌ای متناسب با سلیقه‌تان پیشنهاد می‌دهیم.
          </p>

          {/* CTA button */}
          <Link
            href="/perfumeFinder"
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

                lg:bg-brand-primary-active/95!
                lg:text-text-inverse!
                lg:hover:bg-brand-primary-hover!
              "
            >
              انتخاب رایحه من
              <FiArrowLeft size={18} aria-hidden="true" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
