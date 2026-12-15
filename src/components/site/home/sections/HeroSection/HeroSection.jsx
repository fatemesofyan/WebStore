import Image from "next/image";
import Link from "next/link";
import { FiShoppingBag, FiChevronLeft, FiGift } from "react-icons/fi";
import { ROUTES } from "@/config/routes";
import Button from "@/components/ui/Button/Button";
import styles from "./HeroSection.module.css";

const actions = [
  { variant: "primary", label: "مشاهده محصولات", Icon: FiShoppingBag },
  { variant: "outline", label: "گیفت", Icon: FiGift },
];

export default function HeroSection() {
  return (
    <section
      dir="rtl"
      aria-labelledby="hero-title"
      className="relative isolate w-full overflow-hidden bg-brand-primary-soft sm:bg-surface-hero sm:min-h-[clamp(27.5rem,55svh,30rem)] md:min-h-[clamp(35rem,82svh,50rem)]"
    >
      <div className="relative h-[clamp(10rem,52vw,14rem)] w-full sm:absolute sm:inset-0 sm:h-auto">
        <Image
          src="/images/Hero.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[left_65%] sm:object-[60%_center] md:object-center"
        />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 hidden sm:block bg-linear-to-l from-surface-hero/90 via-surface-hero/45 to-transparent sm:from-surface-hero/75 sm:via-surface-hero/30 md:from-surface-hero/50 md:via-transparent lg:bg-none"
      />

      <div
        className="relative z-10 mx-auto flex sm:min-h-[clamp(27.5rem,55svh,30rem)] md:min-h-[clamp(35rem,82svh,50rem)] w-full max-w-[1800px] items-center px-4 pt-5 pb-6 sm:px-8 sm:pt-24 sm:pb-12 md:px-12 lg:px-16 lg:pt-28 lg:pb-16 xl:px-20 2xl:px-24"
      >
        <div
          className="flex w-full max-w-160 flex-col items-center text-center lg:w-[45%] lg:-translate-y-5"
        >

          <h1
            id="hero-title"
            className="w-full text-[clamp(1.75rem,7.5vw,2.25rem)] sm:text-[clamp(2.25rem,8vw,3rem)] md:text-[clamp(3rem,4.5vw,5.5rem)] font-semibold leading-tight tracking-normal text-text-primary"
          >

            <span
              className="block lg:translate-x-20 2xl:translate-x-12"
            >
              <span className={styles.titleFirst}>
                روایتِ تو،
              </span>
            </span>

            <span
              className="block lg:-translate-x-8 2xl:-translate-x-12"
            >
              <span className={styles.titleSecond}>
                در یک رایحه
              </span>
            </span>
          </h1>

          <p
            className={`
              ${styles.description}

              mt-3 sm:mt-6 lg:mt-7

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

            <span
              aria-hidden="true"
              className="h-px shrink-0 w-4 sm:w-8 xl:w-14 2xl:w-20 bg-linear-to-l from-transparent to-text-primary/70"
            />

            <span>
              خاطره‌هایی که هنوز عطرشان حس می‌شود
            </span>

            <span
              aria-hidden="true"
              className="h-px shrink-0 w-4 sm:w-8 xl:w-14 2xl:w-20 bg-linear-to-r from-transparent to-text-primary/70"
            />
          </p>

          <div className={`${styles.actions} mt-4 sm:mt-7 lg:mt-8 2xl:mt-10 flex w-full justify-center`}>
            <div className="grid w-full max-w-72 grid-cols-1 gap-2 sm:gap-3 sm:max-w-110 sm:grid-cols-2">
              {actions.map(({ variant, label, Icon }) => (
                <Button key={variant} as={Link} variant={variant} href={ROUTES.PRODUCTS}
                  className="h-11 w-full gap-2.5 px-4 text-sm leading-none sm:h-14 sm:w-auto sm:flex-1 sm:gap-3 sm:px-5 sm:text-base">
                  <Icon size={20} aria-hidden="true" className="shrink-0" />
                  <span className="whitespace-nowrap">{label}</span>
                  <FiChevronLeft size={18} aria-hidden="true" className="shrink-0" />
                </Button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
