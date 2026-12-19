"use client";

import { Swiper } from "swiper/react";
import { A11y, Mousewheel, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import styles from "./Carousel.module.css";

// Keep feature-specific modules and layout options at the call site.
const baseModules = [A11y, Mousewheel, Navigation];
const mousewheelOptions = { forceToAxis: true, releaseOnEdges: true };

export default function Carousel({
  children,
  className,
  modules = [],
  ...options
}) {
  return (
    <Swiper
      dir="rtl"
      navigation
      grabCursor
      watchOverflow
      mousewheel={mousewheelOptions}
      {...options}
      modules={[...baseModules, ...modules]}
      className={[styles.carousel, className].filter(Boolean).join(" ")}
    >
      {children}
    </Swiper>
  );
}
