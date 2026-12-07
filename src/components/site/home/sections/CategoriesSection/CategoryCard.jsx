import Button from "@/components/ui/Button/Button";
import Image from "next/image";
import Link from "next/link";
import { FiArrowLeft } from "react-icons/fi";
import styles from "./CategoryCard.module.css";

export default function CategoryCard({
  title,
  description,
  image,
  href,
  buttonText = "مشاهده",
}) {
  return (
    <Link
      href={href}
      className={`${styles.card} bg-brand-primary-soft`}
    >
      {/* Category Image */}
      {image && (
        <Image
          src={image}
          alt=""
          fill
          sizes="(max-width: 767px) 50vw, 25vw"
          className={styles.image}
        />
      )}

      {/* Image Overlay */}
      <div
        className={styles.overlay}
        aria-hidden="true"
      />

      {/* Card Content */}
      <div className={styles.content}>
        <h3 className="text-sm font-bold leading-6 text-text-inverse sm:text-base lg:text-lg">
          {title}
        </h3>

        {/* Category Description */}
        {description && (
          <div className={styles.description}>
            <div className={styles.descriptionInner}>
              <p
                className="
                  pt-2
                  text-sm
                  font-medium
                  leading-6
                  text-text-inverse
                "
              >
                {description}
              </p>
            </div>
          </div>
        )}

        {/* Category Button */}
        <Button
          as="span"
          variant="category"
          shape="pill"
          className="mt-3 min-h-11 px-3! text-sm! sm:mt-4 sm:px-5!"
        >
          {buttonText}
          <FiArrowLeft
            size={14}
            aria-hidden="true"
          />
        </Button>
      </div>
    </Link>
  );
}
