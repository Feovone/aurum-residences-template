import type { CtaBlock, LinkItem, ProjectCard, ResidenceSummary, ScriptTitle } from './common'

export interface ProjectsPromo {
  title: ScriptTitle
  text: string
  button: LinkItem
}

export type ProjectsPromoKey = 'tour' | 'prices'

export interface ProjectsCollection {
  slug: string
  label: string
}

export interface BrowserCard extends ProjectCard {
  priceUsd?: number
}

export interface ProjectsPage {
  title: ScriptTitle
  pick: string
  text: string
  promos: Record<ProjectsPromoKey, ProjectsPromo>
  cta: CtaBlock
  cards: BrowserCard[]
  residences: ResidenceSummary[]
  collections: ProjectsCollection[]
}
