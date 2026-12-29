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
      data-category-card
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
        <h3 className="text-sm font-bold leading-5 sm:leading-6 text-text-inverse sm:text-base lg:text-lg">
          {title}
        </h3>

        {/* Category Description */}
        {description && (
          <div className={styles.description}>
            <div className={styles.descriptionInner}>
              <p
                className="
                  pt-1 sm:pt-2
                  text-xs sm:text-sm
                  font-medium
                  leading-4 sm:leading-6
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
          className="mt-2 min-h-8 gap-1 px-2! py-1! text-xs! sm:mt-4 sm:min-h-11 sm:gap-2 sm:px-5! sm:py-2! sm:text-sm!"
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
