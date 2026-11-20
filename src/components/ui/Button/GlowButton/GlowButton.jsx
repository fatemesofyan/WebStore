import Link from "next/link";
import { FiShoppingBag, FiChevronLeft } from "react-icons/fi";

import styles from "./GlowButton.module.css";

export default function GlowButton({
  href,
  children = "فروشگاه",
  className = "",
}) {
  return (
    <Link
      href={href}
      className={`${styles.button} ${className}`}
    >
      <svg
        className={styles.border}
        viewBox="0 0 200 56"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <rect
          x="1.5"
          y="1.5"
          width="197"
          height="53"
          rx="26.5"
          className={styles.baseBorder}
        />

        <rect
          x="1.5"
          y="1.5"
          width="197"
          height="53"
          rx="26.5"
          pathLength="100"
          className={styles.glowTrail}
        />

        <rect
          x="1.5"
          y="1.5"
          width="197"
          height="53"
          rx="26.5"
          pathLength="100"
          className={styles.midTrail}
        />

        <rect
          x="1.5"
          y="1.5"
          width="197"
          height="53"
          rx="26.5"
          pathLength="100"
          className={styles.lightBorder}
        />
      </svg>

      <span
        className={styles.surface}
        aria-hidden="true"
      />

      <span className={styles.content}>
        <FiShoppingBag size={17} aria-hidden="true" />

        <span>{children}</span>

        <FiChevronLeft size={17} aria-hidden="true" />
      </span>
    </Link>
  );
}