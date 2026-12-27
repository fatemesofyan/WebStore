import ArticleSection from "@/features/articles/components/ArticleSection";
import { getArticles } from "@/features/articles/services/articleService";

export const metadata = { title: "مجله ممورا", description: "راهنمای انتخاب عطر، شناخت رایحه و خرید هدیه" };

export default function BlogPage() {
  return <ArticleSection articles={getArticles()} headingAs="h1" />;
}
