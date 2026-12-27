import Image from "next/image";
import Link from "next/link";
import { FiBookOpen, FiClock, FiArrowLeft, FiChevronLeft } from "react-icons/fi";
import Button from "@/components/ui/Button/Button";
import { ROUTES } from "@/config/routes";
import ArticleSection from "./ArticleSection";
import styles from "./ArticleDetail.module.css";

function ArticleBreadcrumb({ title }) {
  return (
    <nav aria-label="مسیر مقاله" className={styles.breadcrumb}>
      <Link href={ROUTES.HOME}>خانه</Link><FiChevronLeft aria-hidden="true" />
      <Link href={ROUTES.BLOG}>مجله ممورا</Link><FiChevronLeft aria-hidden="true" />
      <span aria-current="page">{title}</span>
    </nav>
  );
}

function ArticleContents({ sections }) {
  return (
    <nav aria-label="فهرست مطالب" className={styles.contents}>
      <h2><FiBookOpen aria-hidden="true" size={18} />فهرست مطالب</h2>
      <ol>
        {sections.map((section, index) => (
          <li key={section.title}><a href={`#article-section-${index + 1}`}>{section.title}</a></li>
        ))}
      </ol>
    </nav>
  );
}

export default function ArticleDetail({ article, relatedArticles }) {
  return (
    <>
      <article className={styles.article} data-article-detail>
        <ArticleBreadcrumb title={article.title} />
        <header className={styles.hero}>
          <div className={styles.heroCopy}>
            <p className={styles.category}>{article.category}</p>
            <h1>{article.title}</h1>
            <p className={styles.intro}>{article.excerpt}</p>
            <div className={styles.byline}>
              <span>مجله ممورا</span><span className={styles.dot} aria-hidden="true" />
              <span><FiClock aria-hidden="true" size={16} />{article.readingMinutes.toLocaleString("fa-IR")} دقیقه مطالعه</span>
            </div>
          </div>
          <div className={styles.heroImage}>
            <Image src={article.image} alt={article.imageAlt} fill loading="eager" fetchPriority="high" sizes="(max-width: 767px) 100vw, (max-width: 1200px) 45vw, 560px" className={styles.cover} style={article.imagePosition ? { objectPosition: article.imagePosition } : undefined} />
          </div>
        </header>
        <div className={styles.readingLayout}>
          <ArticleContents sections={article.sections} />
          <div className={styles.body}>
            {article.sections.map(({ title, text }, index) => (
              <section key={title} id={`article-section-${index + 1}`} className={styles.bodySection}>
                <h2>{title}</h2>
                <p>{text}</p>
              </section>
            ))}
            <aside className={styles.takeaway} aria-label="نکته کلیدی">
              <strong>نکته کلیدی</strong>
              <p>{article.takeaway}</p>
            </aside>
            <div className={styles.cta}>
              <div><h2>رایحه دلخواهتان را پیدا کنید</h2><p>مجموعه محصولات ممورا را بر اساس سلیقه خود مرور کنید.</p></div>
              <Button as={Link} href={ROUTES.PRODUCTS}>مشاهده محصولات <FiArrowLeft size={17} aria-hidden="true" /></Button>
            </div>
          </div>
        </div>
      </article>
      {relatedArticles.length > 0 && (
        <ArticleSection articles={relatedArticles} title="مطالعه بیشتر" description="مقالات مرتبط با دنیای رایحه" sectionId="related-articles-title" layout="carousel" showAllLink />
      )}
    </>
  );
}
