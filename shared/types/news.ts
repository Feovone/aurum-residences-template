import type { Article, ArticleEntry, CtaBlock, Image, ProjectCard, ScriptTitle } from './common'

export interface NewsCategory {
  id: string
  label: string
}

export interface NewsPage {
  intro: { title: ScriptTitle, text: string }
  categories: NewsCategory[]
  cta: CtaBlock
  articles: Article[]
}

export interface ArticleFact {
  value: string
  text: string
}

export interface ArticleVideo {
  cover: Image
  caption: string
  duration: string
  src: string
}

export interface ArticleBlock {
  type: string
  text?: string
  cite?: string
  image?: Image
  caption?: string
  images?: Image[]
  video?: ArticleVideo
  items?: ArticleFact[]
  source?: string
}

export interface ArticleDetail extends Omit<Article, 'body'> {
  body: ArticleBlock[]
}

export interface ArticlePage {
  article: ArticleDetail
  category: string
  projects: ProjectCard[]
  more: ArticleEntry[]
  cta: CtaBlock
}
