import Image from "next/image";
import Link from "next/link";
import {
  FiShoppingBag,
  FiChevronLeft,
  FiGift,
} from "react-icons/fi";

import { ROUTES } from "@/config/routes";
import Button from "@/components/ui/Button/Button";

import styles from "./HeroSection.module.css";

export default function HeroSection() {
  return (
    <section
      dir="rtl"
      aria-labelledby="hero-title"
      className="
        relative isolate w-full overflow-hidden
        bg-surface-hero

        min-h-[clamp(27.5rem,55svh,30rem)]
        md:min-h-[clamp(35rem,82svh,50rem)]
      "
    >
      {/* HERO BACKGROUND */}

      <Image
        src="/images/Hero.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="
          object-cover
          object-[65%_center]
          sm:object-[60%_center]
          md:object-center
        "
      />

      {/* BACKGROUND OVERLAY */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute inset-0 z-0

          bg-linear-to-l
          from-surface-hero/90
          via-surface-hero/45
          to-transparent

          sm:from-surface-hero/75
          sm:via-surface-hero/30

          md:from-surface-hero/50
          md:via-transparent

          lg:bg-none
        "
      />

      {/* CONTENT CONTAINER */}

      <div
        className="
          relative z-10 mx-auto

          flex
          min-h-[clamp(27.5rem,55svh,30rem)]
          md:min-h-[clamp(35rem,82svh,50rem)]

          w-full max-w-[1800px]
          items-center

          px-5 pt-24 pb-12

          sm:px-8
          md:px-12

          lg:px-16
          lg:pt-28
          lg:pb-16

          xl:px-20
          2xl:px-24
        "
      >
        {/* TEXT CONTENT */}

        <div
          className="
            flex w-full max-w-160
            flex-col items-center

            text-center

            lg:w-[45%]
            lg:-translate-y-5
          "
        >
          {/* HERO TITLE */}

          <h1
            id="hero-title"
            className="
              w-full

              text-[clamp(2.25rem,8vw,3rem)]
              md:text-[clamp(3rem,4.5vw,5.5rem)]
              font-semibold
              leading-tight
              tracking-normal

              text-text-primary
            "
          >
            {/* FIRST LINE */}

            <span
              className="
                block
                lg:translate-x-20
                2xl:translate-x-12
              "
            >
              <span className={styles.titleFirst}>
                روایتِ تو،
              </span>
            </span>

            {/* SECOND LINE */}

            <span
              className="
                block
                lg:-translate-x-8
                2xl:-translate-x-12
              "
            >
              <span className={styles.titleSecond}>
                در یک رایحه
              </span>
            </span>
          </h1>

          {/* HERO DESCRIPTION */}

          <p
            className={`
              ${styles.description}

              mt-6 lg:mt-7

              flex w-full items-center
              justify-center
              gap-3 xl:gap-4

              text-sm
              sm:text-base
              lg:text-lg
              2xl:text-xl

              leading-relaxed
              text-text-secondary
            `}
          >
            {/* RIGHT LINE */}

            <span
              aria-hidden="true"
              className="
                h-px shrink-0
                w-4 sm:w-8 xl:w-14 2xl:w-20

                bg-linear-to-l
                from-transparent
                to-text-primary/70
              "
            />

            {/* DESCRIPTION TEXT */}

            <span>
              خاطره‌هایی که هنوز عطرشان حس می‌شود
            </span>

            {/* LEFT LINE */}

            <span
              aria-hidden="true"
              className="
                h-px shrink-0
                w-4 sm:w-8 xl:w-14 2xl:w-20

                bg-linear-to-r
                from-transparent
                to-text-primary/70
              "
            />
          </p>

          {/* ACTION BUTTON */}

          {/* ACTION BUTTONS */}

<div
  className={`
    ${styles.actions}

    mt-7 lg:mt-8 2xl:mt-10

    flex w-full justify-center
  `}
>
 <div
  className="
    grid
    w-full
    max-w-72
    grid-cols-1
    gap-3

    sm:max-w-110
    sm:grid-cols-2
  "
>
    {/* PRIMARY BUTTON */}

    <Button
      as={Link}
      variant="primary"
      href={ROUTES.PRODUCTS}
      className="
        h-12
        w-full
        gap-2.5
        px-4
        text-sm
        leading-none

        sm:h-14
        sm:w-auto
        sm:flex-1
        sm:gap-3
        sm:px-5
        sm:text-base
      "
    >
      <FiShoppingBag
        size={20}
        aria-hidden="true"
        className="shrink-0"
      />

      <span className="whitespace-nowrap">
        مشاهده محصولات
      </span>

      <FiChevronLeft
        size={18}
        aria-hidden="true"
        className="shrink-0"
      />
    </Button>

    {/* OUTLINE BUTTON */}

    <Button
      as={Link}
      variant="outline"
      href={ROUTES.PRODUCTS}
      className="
        h-12
        w-full
        gap-2.5
        px-4
        text-sm
        leading-none

        sm:h-14
        sm:w-auto
        sm:flex-1
        sm:gap-3
        sm:px-5
        sm:text-base
      "
    >
      <FiGift
        size={20}
        aria-hidden="true"
        className="shrink-0"
      />

      <span className="whitespace-nowrap">
        گیفت
      </span>

      <FiChevronLeft
        size={18}
        aria-hidden="true"
        className="shrink-0"
      />
    </Button>
  </div>
</div>
        </div>
      </div>
    </section>
  );
}
