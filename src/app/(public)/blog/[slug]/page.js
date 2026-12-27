import ArticleDetail from "@/features/articles/components/ArticleDetail";
import { notFound } from "next/navigation";
import { ROUTES } from "@/config/routes";
import { getArticleBySlug, getArticleStaticParams, getRelatedArticles } from "@/features/articles/services/articleService";

export function generateStaticParams() { return getArticleStaticParams(); }

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return { title: "مقاله پیدا نشد" };
  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: ROUTES.BLOG_DETAIL(slug) },
  };
}

export default async function ArticlePage({ params }) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();
  return <ArticleDetail article={article} relatedArticles={getRelatedArticles(slug)} />;
}
