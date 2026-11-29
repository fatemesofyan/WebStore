import Image from "next/image";

import { ROUTES } from "@/config/routes";

import styles from "./HeaderHeroSection.module.css";

import ShopButton from "@/components/ui/Button/ShopButton/ShopButton";

export default function HeaderHeroSection() {
  return (
    <section
      dir="rtl"
      aria-labelledby="hero-title"
      className="
        relative isolate w-full overflow-hidden
        bg-surface-section
        min-h-[clamp(35rem,82svh,50rem)]
      "
    >
      {/* =====================================
          HERO BACKGROUND
      ===================================== */}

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

      {/* =====================================
          BACKGROUND OVERLAY
      ===================================== */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute inset-0 z-0

          bg-linear-to-l
          from-surface-section/90
          via-surface-section/45
          to-transparent

          sm:from-surface-section/75
          sm:via-surface-section/30

          md:from-surface-section/50
          md:via-transparent

          lg:bg-none
        "
      />

      {/* =====================================
          CONTENT CONTAINER
      ===================================== */}

      <div
        className="
          relative z-10 mx-auto

          flex min-h-[clamp(35rem,82svh,50rem)]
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
        {/* =====================================
            TEXT CONTENT
        ===================================== */}

        <div
          className="
            flex w-full max-w-160
            flex-col items-center

            text-center

            lg:w-[45%]
            lg:-translate-y-5
          "
        >
          {/* =====================================
              HERO TITLE
          ===================================== */}

          <h1
            id="hero-title"
            className="
              w-full

              text-[clamp(3rem,4.5vw,5.5rem)]
              font-medium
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

          {/* =====================================
              HERO DESCRIPTION
          ===================================== */}

          <p
            className={`
              ${styles.description}

              mt-6 lg:mt-7

              flex w-full items-center
              justify-center
              gap-3 xl:gap-4

              text-lg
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

          {/* =====================================
              ACTION BUTTON
          ===================================== */}

          <div
            className={`
              ${styles.actions}

              mt-7 lg:mt-8 2xl:mt-10

              flex w-full justify-center
            `}
          >
            <div
              className="
                w-full
                max-w-64
                lg:max-w-72
                2xl:max-w-96
              "
            >
              <ShopButton
                href={ROUTES.PRODUCTS}
                variant="gradient"
              >
                مشاهده محصولات
              </ShopButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}