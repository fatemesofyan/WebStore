import Image from "next/image";
import Link from "next/link";
import { FiArrowLeft } from "react-icons/fi";
import { ROUTES } from "@/config/routes";
import styles from "./Articles.module.css";

export default function ArticleCard({ article, headingAs = "h3", imageSizes = "(max-width: 639px) 100vw, 400px" }) {
  const Heading = headingAs;
  return (
    <article className={styles.card} data-article-card={article.slug}>
      <Link href={ROUTES.BLOG_DETAIL(article.slug)} className={styles.cardLink} prefetch={false}>
        <div className={styles.image}>
          <Image src={article.image} alt={article.imageAlt} fill sizes={imageSizes} className={styles.cover} style={article.imagePosition ? { objectPosition: article.imagePosition } : undefined} />
        </div>
        <div className={styles.content}>
          <p className={styles.readingTime}>{article.category} <span aria-hidden="true">·</span> {article.readingMinutes.toLocaleString("fa-IR")} دقیقه مطالعه</p>
          <Heading className={styles.cardTitle}>{article.title}</Heading>
          <p className={styles.excerpt}>{article.excerpt}</p>
          <span className={styles.readMore}>مطالعه مقاله <FiArrowLeft size={16} aria-hidden="true" /></span>
        </div>
      </Link>
    </article>
  );
}
