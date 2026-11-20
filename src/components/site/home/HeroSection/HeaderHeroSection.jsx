import Image from "next/image";
import Link from "next/link";

import { ROUTES } from "@/config/routes";
import GlowButton from "@/components/ui/Button/GlowButton/GlowButton";

import styles from "./HeaderHeroSection.module.css";
import ShopButton from "@/components/ui/Button/ShopButton/ShopButton";

export default function HeaderHeroSection() {
  return (
    <section
      aria-labelledby="hero-title"
      className="
        relative isolate w-full overflow-hidden
        bg-surface-section

        min-h-110
        sm:min-h-120
        md:min-h-130
        lg:min-h-137.5
        xl:min-h-150
      "
    >
      {/* =====================================
          HERO BACKGROUND
      ===================================== */}

      <Image
        src="/images/26.png"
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

      {/* =====================================
          BACKGROUND OVERLAY
      ===================================== */}

      <div
        aria-hidden="true"
        className="
          absolute inset-0 z-0

          bg-linear-to-l
          from-surface-section/90
          via-surface-section/55
          to-transparent

          sm:from-surface-section/80
          sm:via-surface-section/35

          lg:from-transparent
          lg:via-transparent
        "
      />

      {/* =====================================
          CONTENT CONTAINER
      ===================================== */}

      <div
        className="
          relative z-10 mx-auto
          flex w-full max-w-360
          min-h-110 items-center

          px-5 py-12

          sm:min-h-120
          sm:px-8

          md:min-h-130
          md:px-12

          lg:min-h-137.5
          lg:px-16

          xl:min-h-150
          xl:px-20
        "
      >
        {/* Text Content + Buttons */}
        <div
          className="
            w-full max-w-md text-right

            sm:max-w-lg
            md:max-w-xl
            lg:max-w-xl
          "
        >
          {/* =====================================
              HERO TITLE
          ===================================== */}

          <h1
            id="hero-title"
            className="
              font-semibold
              leading-[1.65]
              tracking-normal
              text-text-primary

              text-[clamp(1.75rem,5vw,3.5rem)]
            "
          >
            {/* First Animated Line */}
            <span className={styles.titleFirst}>
              داستان زندگی
            </span>

            {/* Second Animated Line */}
            <span
              className={`
                ${styles.titleSecond}
                text-brand-primary
              `}
            >
              در رایحه نهفته است
            </span>
          </h1>

          {/* =====================================
              HERO DESCRIPTION
          ===================================== */}

          <p
            className={`
              ${styles.description}

              mt-4 max-w-md
              text-sm leading-7
              text-text-secondary

              sm:mt-5
              sm:text-base
              sm:leading-8

              lg:mt-6
              lg:text-lg
              lg:leading-9
            `}
          >
            خاطره‌هایی که هنوز عطرشان حس می‌شود.
          </p>

          {/* =====================================
              ACTION BUTTONS
          ===================================== */}

          {/* =====================================
    ACTION BUTTONS - DESIGN PREVIEW
===================================== */}

<div
  className={`
    ${styles.actions ?? ""}

    mt-7 grid w-full
    grid-cols-1 gap-5

    sm:mt-8
    sm:grid-cols-2
  `}
>
  {/* MODEL 1 - GRADIENT */}
  <div className="flex flex-col gap-3">
    <span className="text-xs text-text-muted">
      مدل ۱ - گرادیانت ملایم
    </span>

    <ShopButton
      href={ROUTES.PRODUCTS}
      variant="gradient"
    >
      فروشگاه
    </ShopButton>
  </div>

  {/* MODEL 2 - ELEVATED */}
  <div className="flex flex-col gap-3">
    <span className="text-xs text-text-muted">
      مدل ۲ - برجسته و سایه‌دار
    </span>

    <ShopButton
      href={ROUTES.PRODUCTS}
      variant="elevated"
    >
      فروشگاه
    </ShopButton>
  </div>

  {/* MODEL 3 - HOVER FILL */}
  <div className="flex flex-col gap-3">
    <span className="text-xs text-text-muted">
      مدل ۳ - پرشدن تدریجی
    </span>

    <ShopButton
      href={ROUTES.PRODUCTS}
      variant="fill"
    >
      فروشگاه
    </ShopButton>
  </div>
</div>
        </div>
      </div>
    </section>
  );
}