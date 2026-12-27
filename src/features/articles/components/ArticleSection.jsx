import Link from "next/link";
import { FiArrowLeft } from "react-icons/fi";
import Button from "@/components/ui/Button/Button";
import ShelfCarousel from "@/components/ui/Carousel/ShelfCarousel";
import { ROUTES } from "@/config/routes";
import ArticleCard from "./ArticleCard";
import styles from "./Articles.module.css";

const accessibility = {
  prevSlideMessage: "مقاله‌های قبلی",
  nextSlideMessage: "مقاله‌های بعدی",
};

export default function ArticleSection({
  articles,
  showAllLink = false,
  headingAs = "h2",
  title = "مجله ممورا",
  description = "دنیای رایحه‌ها را بهتر بشناسید",
  sectionId = "articles-title",
  layout = "grid",
}) {
  const Heading = headingAs;
  const isCarousel = layout === "carousel";
  const cards = articles.map(article => (
    <ArticleCard
      key={article.slug}
      article={article}
      headingAs={headingAs === "h1" ? "h2" : "h3"}
      imageSizes={isCarousel
        ? "(max-width: 639px) 68vw, (max-width: 1023px) 33vw, 300px"
        : "(max-width: 479px) 100vw, (max-width: 899px) 50vw, (max-width: 1023px) 33vw, 300px"}
    />
  ));
  return (
    <section aria-labelledby={sectionId} className={styles.section}>
      <div className={styles.header}>
        <div>
          <Heading id={sectionId} className="text-xl font-bold text-text-primary sm:text-3xl">{title}</Heading>
          <p className="mt-1 text-sm leading-6 text-text-secondary sm:text-base">{description}</p>
        </div>
        {showAllLink && (
          <Button as={Link} href={ROUTES.BLOG} variant="outline" aria-label="مشاهده همه مقالات" className="shrink-0 min-h-11 gap-1.5 px-2.5! text-xs! sm:text-sm! sm:px-7!">
            مشاهده همه <FiArrowLeft size={16} aria-hidden="true" />
          </Button>
        )}
      </div>
      {isCarousel ? (
        <ShelfCarousel
          data-article-list
          data-article-layout="carousel"
          className={styles.carousel}
          a11y={accessibility}
        >
          {cards}
        </ShelfCarousel>
      ) : (
        <div className={styles.grid} data-article-list data-article-layout="grid">
          {cards}
        </div>
      )}
    </section>
  );
}
