export interface ImageSource {
  url: string
  width: number
}

export interface Image {
  src: string
  alt: string
  width: number
  height: number
  sources: ImageSource[]
}

export interface ScriptTitle {
  script: string
  text: string
}

export interface LinkItem {
  label: string
  href: string
}

export interface TitledText {
  title: string
  text: string
}

export interface CtaBlock {
  title: ScriptTitle
  text: string
  button: LinkItem
}

export type ProjectStatus = 'prelaunch' | 'selling' | 'construction' | 'soldout'

export interface ProjectCard {
  slug: string
  name: string
  place: string[]
  market: string
  status: ProjectStatus
  images: Image[]
  priceFrom: string
  deposit: string
  plan: string
  kind: string
  completion: string
  collections: string[]
  area: string
  bedrooms: number[]
  year: number
  building: { residences: number, floors: number }
  recommended?: string
}

export interface ResidenceSummary {
  project: string
  projectName: string
  market: string
  collections: string[]
  code: string
  name: string
  type: string
  bedrooms: number
  unit: string[]
  levels: string
  suiteSqft: number
  balconySqft: number
  plan: Image
}

export interface ArticleBodyBlock {
  type: string
  text: string
}

export interface Article {
  slug: string
  category: string
  date: string
  readTime: string
  title: string
  standfirst: string
  image: Image
  body: ArticleBodyBlock[]
  projects: string[]
}

export interface ArticleEntry {
  article: Article
  category: string
}
