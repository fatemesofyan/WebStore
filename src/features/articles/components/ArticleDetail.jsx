import Image from "next/image";
import Link from "next/link";
import { FiBookOpen, FiClock, FiArrowLeft, FiChevronLeft } from "react-icons/fi";
import Button from "@/components/ui/Button/Button";
import { ROUTES } from "@/config/routes";
import ArticleSection from "./ArticleSection";
import ShareArticle from "./ShareArticle";
import { ProductSection } from "@/features/products";
import { getArticleExtras } from "../services/articleContentService";
import { articleCategory } from "../services/magazineService";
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
  const { faq, relatedProducts } = getArticleExtras(article.slug);
  return (
    <>
      <article className={styles.article} data-article-detail>
        <ArticleBreadcrumb title={article.title} />
        <header className={styles.hero}>
          <div className={styles.heroCopy}>
            <Link className={styles.category} href={`/blog/category/${articleCategory(article).slug}`}>{articleCategory(article).label}</Link>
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
            {faq.length > 0 && (
              <div className="mt-6 rounded-xl border border-border-default p-4">
                <h2 className="mb-3 text-lg font-bold">سؤالات متداول</h2>
                {faq.map(({ question, answer }) => (
                  <details key={question} className="border-b border-border-subtle py-3 last:border-0">
                    <summary className="cursor-pointer font-medium">{question}</summary>
                    <p className="mt-2 leading-8 text-text-secondary">{answer}</p>
                  </details>
                ))}
              </div>
            )}
            <ShareArticle title={article.title} />
            <div className={styles.cta}>
              <div><h2>رایحه دلخواهتان را پیدا کنید</h2><p>مجموعه محصولات ممورا را بر اساس سلیقه خود مرور کنید.</p></div>
              <Button as={Link} href={ROUTES.PRODUCTS}>مشاهده محصولات <FiArrowLeft size={17} aria-hidden="true" /></Button>
            </div>
          </div>
        </div>
      </article>
      {relatedProducts.length > 0 && <ProductSection title="محصولات مرتبط با راهنما" products={relatedProducts} layout="carousel" />}
      {relatedArticles.length > 0 && (
        <ArticleSection articles={relatedArticles} title="مطالعه بیشتر" description="مقالات مرتبط با دنیای رایحه" sectionId="related-articles-title" layout="carousel" showAllLink />
      )}
    </>
  );
}
