import Image from "next/image";
import Button from "@/components/ui/Button/Button";

import {
  FiGift,
  FiHeart,
  FiBriefcase,
  FiArrowLeft,
} from "react-icons/fi";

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
      className="w-full py-12 sm:py-16 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Main Container */}
        <div
          className="
            grid grid-cols-1
            overflow-hidden
            rounded-3xl
             border-[2.5px] border-border-subtle
            bg-brand-soft

            md:grid-cols-2
          "
        >

          {/* Original Quality Image */}
          <div
            className="
              relative
              overflow-hidden
              min-h-64
              sm:min-h-80
              lg:min-h-96
            "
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

          {/* Content */}
          <div
            className="
              flex flex-col
              items-center justify-center
              px-6 py-10
              text-center

              sm:px-10
              lg:px-14 lg:py-14
            "
          >

            {/* Section Label */}
            <span
              className="
                mb-4
                text-sm font-medium
                text-brand-primary
              "
            >
              هدایای اختصاصی ممورا
            </span>

            {/* Title */}
            <h2
              id="gift-section-title"
              className="
                text-2xl
                font-bold
                leading-relaxed
                text-text-primary

                lg:text-3xl
                xl:text-4xl
              "
            >
              هدیه‌ای که رایحه‌اش،
              <span className="block text-brand-primary">
                یادآور شماست
              </span>
            </h2>

            {/* Description */}
            <p
              className="
                mt-5
                max-w-md
                text-sm
                leading-8
                text-text-secondary

                lg:text-base
              "
            >
              باکس‌های هدیه اختصاصی ممورا برای مناسبت‌های
              خاص، همراه با بسته‌بندی لوکس و امکان طراحی نام.
            </p>

            {/* Occasions */}
            <ul
              className="
                mt-7
                flex flex-wrap
                items-center justify-center
                gap-3
              "
            >
              {occasions.map(({ id, title, icon: Icon }) => (
                <li
                  key={id}
                  className="
                    flex items-center gap-2
                    rounded-full
                    border border-accent-gold/40
                    bg-surface-card/60
                    px-4 py-2.5
                    text-xs font-medium
                    text-text-primary

                    sm:text-sm
                  "
                >
                  <Icon
                    aria-hidden="true"
                    size={17}
                    strokeWidth={1.8}
                    className="shrink-0 text-brand-primary"
                  />

                  <span>{title}</span>
                </li>
              ))}
            </ul>

            {/* Action */}
            <div className="mt-8 flex justify-center">
              <Button
                variant="luxury"
                shape="pill"
                type="button"
                className="min-w-48 gap-3 px-8 py-3"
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