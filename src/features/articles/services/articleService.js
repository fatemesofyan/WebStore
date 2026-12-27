import { mockArticles } from "../mocks/articles.js";

function withReadingTime(article) {
  const copy = [article.title, article.excerpt, article.takeaway,
    ...article.sections.flatMap(({ title, text }) => [title, text])].join(" ");
  const words = copy.trim().split(/\s+/u).length;
  return { ...article, readingMinutes: Math.max(1, Math.ceil(words / 180)) };
}

export function getArticles() {
  return mockArticles.map(withReadingTime);
}

export function getArticleBySlug(slug) {
  const article = mockArticles.find(item => item.slug === slug);
  return article ? withReadingTime(article) : null;
}

export function getRelatedArticles(slug, limit = 3) {
  const current = getArticleBySlug(slug);
  if (!current) return [];
  const others = getArticles().filter(article => article.slug !== slug);
  const related = others.filter(article => article.category === current.category);
  const remaining = others.filter(article => article.category !== current.category);
  return [...related, ...remaining].slice(0, limit);
}

export function getArticleStaticParams() {
  return mockArticles.map(({ slug }) => ({ slug }));
}
