"use client";

import { Children, useRef } from "react";
import { SwiperSlide } from "swiper/react";
import { Keyboard } from "swiper/modules";
import Carousel from "./Carousel";
import styles from "./Carousel.module.css";

const modules = [Keyboard];
const breakpoints = {
  640: { spaceBetween: 16 },
  1024: { spaceBetween: 20 },
};
const keyboard = { enabled: false, onlyInViewport: true };

// Shared manual, RTL card shelf. Features own their card sizes and labels.
export default function ShelfCarousel({ children, className, a11y, ...options }) {
  const swiperRef = useRef(null);

  function enableKeyboard() {
    swiperRef.current?.keyboard?.enable();
  }

  function disableKeyboard(event) {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      swiperRef.current?.keyboard?.disable();
    }
  }

  return (
    <Carousel
      {...options}
      className={[styles.shelf, className].filter(Boolean).join(" ")}
      modules={modules}
      slidesPerView="auto"
      spaceBetween={12}
      breakpoints={breakpoints}
      keyboard={keyboard}
      a11y={a11y}
      onSwiper={swiper => { swiperRef.current = swiper; }}
      onFocusCapture={enableKeyboard}
      onBlurCapture={disableKeyboard}
    >
      {Children.map(children, child => child == null ? null : <SwiperSlide>{child}</SwiperSlide>)}
    </Carousel>
  );
}
