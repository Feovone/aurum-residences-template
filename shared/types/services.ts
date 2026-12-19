import type { CtaBlock, Image, ScriptTitle, TitledText } from './common'
import type { FaqBlock, RowsBlock } from './pages'

export interface ServiceHero {
  title: ScriptTitle
  text: string
  image: Image
}

export interface Service {
  slug: string
  name: string
  title: ScriptTitle
  summary: string
  points: TitledText[]
  hero: ServiceHero
  steps: { title: ScriptTitle, items: TitledText[] }
  audience: RowsBlock
  faq: FaqBlock
  updated: string
}

export interface ServicesPageContent {
  hero: ServiceHero
  more: string
  askAi: { title: ScriptTitle, text: string, prompt: string }
  others: ScriptTitle
  updated: string
  cta: CtaBlock
}

export interface ServicesPage extends ServicesPageContent {
  services: Service[]
}

export interface ServiceDetail {
  page: ServicesPageContent
  service: Service
  others: Service[]
}
