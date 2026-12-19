import type {
  Article,
  ArticleBodyBlock,
  ArticleEntry,
  CtaBlock,
  Image,
  LinkItem,
  ProjectCard,
  ScriptTitle,
  TitledText,
} from './common'

export interface LabeledRow {
  label: string
  title: string
  text: string
}

export interface QuestionAnswer {
  q: string
  a: string
}

export interface IntroBlock {
  title: ScriptTitle
  text: string
  meta?: string
}

export interface PageHeroBlock {
  title: ScriptTitle
  text: string
  image: Image
  buttons?: LinkItem[]
}

export interface SplitBlock {
  title: ScriptTitle
  text: string
  rows: TitledText[]
  image: Image
  more?: LinkItem
}

export interface RowsBlock {
  title: ScriptTitle
  text?: string
  rows: LabeledRow[]
}

export interface TableBlock {
  title: ScriptTitle
  text?: string
  head: string[]
  rows: string[][]
}

export interface ScrollStepsBlock {
  title: ScriptTitle
  text?: string
  items: TitledText[]
  cta?: LinkItem
}

export interface FaqBlock {
  title: ScriptTitle
  items: QuestionAnswer[]
  more?: LinkItem
}

export interface MarketsMapBlock {
  title: ScriptTitle
  text: string
  rows: LabeledRow[]
}

export interface ImageCell {
  title: string
  text: string
  image: Image
}

export interface RequestBlock {
  title: ScriptTitle
  text: string
  wants: string[]
}

export interface ScheduleOptions {
  days: string[]
  times: string[]
}

export interface ContactMarket {
  code: string
  city: string
  text: string
}

export interface HomeCollection {
  slug: string
  label: string
  count: number
  image: Image
}

export interface HomePage {
  hero: PageHeroBlock
  story: {
    statement: { title: ScriptTitle, text: string, images: Image[], more: LinkItem }
    quote: { text: string, name: string, role: string }
    points: { items: TitledText[], image: Image }
  }
  projects: { more: LinkItem }
  categories: { title: ScriptTitle, image: Image }
  steps: ScrollStepsBlock
  markets: MarketsMapBlock
  news: { title: ScriptTitle, more: LinkItem }
  cta: CtaBlock
  cards: ProjectCard[]
  collections: HomeCollection[]
  articles: ArticleEntry[]
}

export interface AboutPage {
  intro: IntroBlock
  whatWeDo: SplitBlock
  markets: MarketsMapBlock
  founder: { title: ScriptTitle, paragraphs: string[], name: string, role: string }
  headed: { title: ScriptTitle, items: LabeledRow[] }
  cta: CtaBlock
}

export interface WhyChooseUsPage {
  hero: PageHeroBlock
  reasons: { title: ScriptTitle, items: ImageCell[] }
  challenge: RowsBlock
  compare: TableBlock
  cta: CtaBlock
}

export interface HowItWorksPage {
  intro: IntroBlock
  process: ScrollStepsBlock
  steps: RowsBlock
  buyers: TableBlock
  deposits: SplitBlock
  faq: FaqBlock
  cta: CtaBlock
}

export interface FaqGuideItem {
  label: string
  title: string
  text: string
  href: string
}

export interface FaqPage {
  intro: IntroBlock
  guide: { title: string, items: FaqGuideItem[] }
  groups: { name: string, items: QuestionAnswer[] }[]
  cta: CtaBlock
}

export interface ContactPage {
  title: ScriptTitle
  text: string
  button: LinkItem
  markets: ContactMarket[]
  request: RequestBlock
  questions: QuestionAnswer[]
}

export interface BookACallPage {
  intro: IntroBlock
  headerCta: LinkItem
  request: RequestBlock
  schedule: ScheduleOptions
}

export interface LegalPage {
  title: string
  updated: string
  cta: LinkItem
  body: ArticleBodyBlock[]
}

export interface IntroIndexItem {
  id: string
  label: string
}
