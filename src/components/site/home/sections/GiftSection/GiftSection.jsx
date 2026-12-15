import Image from "next/image";
import { FiGift, FiHeart, FiBriefcase, FiArrowLeft } from "react-icons/fi";
import Link from "next/link";
import { ROUTES } from "@/config/routes";
import Button from "@/components/ui/Button/Button";

const occasions = [
  {
    id: "birthday",
    title: "تولد",
    icon: FiGift,
  },
  {
    id: "anniversary",
    title: "سالگرد ازدواج",
    icon: FiHeart,
  },
  {
    id: "corporate",
    title: "هدیه شرکتی",
    icon: FiBriefcase,
  },
];

export default function GiftSection() {
  return (
    <section
      aria-labelledby="gift-section-title"
      className="w-full pt-6 pb-8 sm:pt-10 sm:pb-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        <div
          className="grid grid-cols-1 overflow-hidden rounded-2xl sm:rounded-3xl border border-border-default bg-surface-gift md:grid-cols-2"
        >

          <div
            className="relative overflow-hidden min-h-52 sm:min-h-80 lg:min-h-96"
          >
            <Image
              src="/images/gift/gift-section.png"
              alt="باکس هدیه اختصاصی عطر ممورا"
              fill
              unoptimized
              sizes="(max-width: 767px) 100vw, 50vw"
              className="object-cover object-center"
            />
          </div>
          <div
            className="flex flex-col items-center justify-center px-4 py-5 sm:py-10 text-center bg-surface-gift sm:px-10 lg:px-10"
          >

            <span
              className="mb-2 sm:mb-3 text-sm font-semibold text-brand-ink"
            >
              هدایای اختصاصی ممورا
            </span>

            <h2
              id="gift-section-title"
              className="text-xl font-bold leading-relaxed text-text-primary sm:text-3xl"
            >
              هدیه‌ای که رایحه‌اش،
              <span className="block text-brand-ink">
                یادآور شماست
              </span>
            </h2>

            <p
              className="mt-3 sm:mt-4 max-w-md text-sm sm:text-base leading-7 sm:leading-8 text-text-secondary lg:text-base"
            >
              باکس‌های هدیه اختصاصی ممورا برای مناسبت‌های
              خاص، همراه با بسته‌بندی لوکس و امکان طراحی نام.
            </p>

            <ul
              className="mt-3 sm:mt-5 flex flex-wrap items-center justify-center gap-2.5"
            >
              {occasions.map(({ id, title, icon: Icon }) => (
                <li
                  key={id}
                  className="flex items-center gap-2 rounded-full border border-border-default bg-surface-card px-3 py-2 text-xs font-medium text-text-primary sm:text-sm"
                >
                  <Icon
                    aria-hidden="true"
                    size={17}
                    strokeWidth={1.8}
                    className="shrink-0 text-brand-ink"
                  />

                  <span>{title}</span>
                </li>
              ))}
            </ul>

            <div className="mt-4 sm:mt-6 flex justify-center">
              <Button
                as={Link}
                href={ROUTES.PRODUCTS}
                className="min-h-12 min-w-48 gap-3 px-8 py-3"
              >
                مشاهده محصولات

                <FiArrowLeft
                  size={18}
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
              </Button>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
