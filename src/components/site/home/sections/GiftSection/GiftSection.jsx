import Image from "next/image";
import Link from "next/link";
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
      className="w-full pt-8 pb-12 sm:pt-10 sm:pb-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Main Container */}
        <div
          className="
            grid grid-cols-1
            overflow-hidden
            rounded-2xl sm:rounded-3xl
            border border-border-default
            bg-surface-gift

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
              px-5 py-8 sm:py-10
              text-center
bg-surface-gift
              sm:px-10
              lg:px-10
            "
          >

            {/* Section Label */}
            <span
              className="
                mb-3
                text-sm font-semibold
                text-brand-ink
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

                sm:text-3xl
              "
            >
              هدیه‌ای که رایحه‌اش،
              <span className="block text-brand-ink">
                یادآور شماست
              </span>
            </h2>

            {/* Description */}
            <p
              className="
                mt-4
                max-w-md
                text-base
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
                mt-5
                flex flex-wrap
                items-center justify-center
                gap-2.5
              "
            >
              {occasions.map(({ id, title, icon: Icon }) => (
                <li
                  key={id}
                  className="
                    flex items-center gap-2
                    rounded-full
                   border border-border-default
                    bg-surface-card
                    px-3 py-2
                    text-xs font-medium
                    text-text-primary

                    sm:text-sm
                  "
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

            {/* Action */}
            <div className="mt-6 flex justify-center">
              <Button
                as={Link}
                href="/products"
                variant="luxury"
                shape="pill"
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
