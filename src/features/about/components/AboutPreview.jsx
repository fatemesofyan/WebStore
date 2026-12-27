import Image from "next/image";
import Link from "next/link";
import { FiArrowLeft } from "react-icons/fi";
import Button from "@/components/ui/Button/Button";
import { ROUTES } from "@/config/routes";
import styles from "./AboutPreview.module.css";

export default function AboutPreview() {
  return (
    <section className={styles.section} aria-labelledby="about-preview-title" data-about-preview>
      <div className={styles.panel}>
        <div className={styles.copy}>
          <h2 id="about-preview-title" className={styles.heading}>درباره ممورا</h2>
          <p className={styles.tagline}>هر رایحه، روایت یک خاطره.</p>
          <p className={styles.description}>
            عطر برای ما فقط یک محصول نیست؛ بخشی از هویت و خاطرات شماست.
            در ممورا، به شما کمک می‌کنیم دنیای رایحه‌ها را بهتر بشناسید و عطری متناسب با سلیقه خود انتخاب کنید.
          </p>
          <Button as={Link} href={ROUTES.ABOUT} className={styles.action}>
            آشنایی با ممورا <FiArrowLeft size={17} aria-hidden="true" />
          </Button>
        </div>
        <div className={styles.visual}>
          <Image
            src="/images/55.png"
            alt="بطری عطر ممورا در نور گرم کنار پنجره"
            fill
            sizes="(max-width: 767px) 100vw, (max-width: 1279px) 46vw, 560px"
            className={styles.image}
          />
        </div>
      </div>
    </section>
  );
}
