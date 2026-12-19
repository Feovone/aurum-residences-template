import type { Article, ArticleEntry } from '#shared/types/common'
import type { NewsCategory } from '#shared/types/news'

export const NEWS_ALL_CATEGORY = 'all'

export const categoryLabel = (categories: NewsCategory[], id: string): string =>
  categories.find((category) => category.id === id)?.label ?? ''

export const filterArticles = (articles: Article[], category: string): Article[] =>
  articles.filter((article) => category === NEWS_ALL_CATEGORY || article.category === category)

export const toArticleEntries = (articles: Article[], categories: NewsCategory[]): ArticleEntry[] =>
  articles.map((article) => ({ article, category: categoryLabel(categories, article.category) }))
