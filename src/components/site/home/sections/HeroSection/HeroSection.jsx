"use client";

import { useEffect, useState } from "react";
import { getImageProps } from "next/image";
import Link from "next/link";
import { SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css/pagination";
import Carousel from "@/components/ui/Carousel/Carousel";
import { heroBanners } from "./heroBanners";
import styles from "./HeroSection.module.css";

const heroModules = [Autoplay, Pagination];
const autoplay = {
  delay: 5000,
  disableOnInteraction: false,
  pauseOnMouseEnter: false,
};
const pagination = { clickable: true };
const accessibility = {
  prevSlideMessage: "بنر قبلی",
  nextSlideMessage: "بنر بعدی",
  paginationBulletMessage: "نمایش بنر {{index}}",
};

function HeroBanner({ banner, isFirst }) {
  const common = { alt: banner.alt, sizes: "100vw", quality: 75 };
  const { props: mobile } = getImageProps({
    ...common,
    src: banner.mobile,
    width: 1200,
    height: 600,
  });
  const { props: desktop } = getImageProps({
    ...common,
    src: banner.desktop,
    width: 2400,
    height: 800,
    loading: isFirst ? "eager" : "lazy",
    fetchPriority: isFirst ? "high" : "auto",
  });

  return (
    <Link
      href={banner.href}
      prefetch={false}
      draggable={false}
      className={styles.banner}
    >
      <picture>
        <source
          media="(max-width: 767px)"
          srcSet={mobile.srcSet}
          sizes={mobile.sizes}
          width={mobile.width}
          height={mobile.height}
        />
        {/* getImageProps supplies optimized src/srcSet for picture art direction. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img {...desktop} draggable={false} />
      </picture>
    </Link>
  );
}

export default function HeroSection() {
  const [swiper, setSwiper] = useState(null);
  const [isPlaying, setIsPlaying] = useState(true);

  // Honor reduced motion on initialization and when the preference changes.
  useEffect(() => {
    if (!swiper || swiper.destroyed) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const stopForReducedMotion = () => {
      if (preference.matches && !swiper.destroyed) swiper.autoplay.stop();
    };
    stopForReducedMotion();
    preference.addEventListener("change", stopForReducedMotion);
    return () => preference.removeEventListener("change", stopForReducedMotion);
  }, [swiper]);

  function toggleAutoplay() {
    if (!swiper || swiper.destroyed) return;
    if (swiper.autoplay.running) swiper.autoplay.stop();
    else swiper.autoplay.start();
  }

  return (
    <section aria-label="پیشنهادهای ممورا" dir="rtl" className={styles.section}>
      <Carousel
        data-hero-carousel="true"
        className={styles.hero}
        modules={heroModules}
        slidesPerView={1}
        navigation={false}
        autoplay={autoplay}
        onSwiper={setSwiper}
        onAutoplayStart={() => setIsPlaying(true)}
        onAutoplayStop={() => setIsPlaying(false)}
        pagination={pagination}
        a11y={accessibility}
        rewind
      >
        {heroBanners.map((banner, index) => (
          <SwiperSlide key={banner.id}>
            <HeroBanner banner={banner} isFirst={index === 0} />
          </SwiperSlide>
        ))}
      </Carousel>
      {/* Keep a text-only pause control for keyboard and assistive technology users. */}
      <button
        type="button"
        className={styles.autoplayControl}
        aria-label={isPlaying ? "توقف حرکت خودکار بنرها" : "شروع حرکت خودکار بنرها"}
        onClick={toggleAutoplay}

      >
        {isPlaying ? "توقف حرکت خودکار بنرها" : "شروع حرکت خودکار بنرها"}
      </button>
    </section>
  );
}
