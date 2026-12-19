import type { CtaBlock, LinkItem, ScriptTitle, TitledText } from './common'

export interface SiteContacts {
  phone: string
  phoneHref: string
  email: string
  whatsapp: string
}

export interface SiteRequestBlock {
  title: ScriptTitle
  text: string
  wants: string[]
}

export interface SiteMarket {
  code: string
  city: string
  text: string
}

export interface SitePromo {
  title: ScriptTitle
  text: string
  button: LinkItem
}

export interface Site {
  name: string
  contacts: SiteContacts
  nav: LinkItem[]
  social: LinkItem[]
  process: { title: ScriptTitle, text: string, steps: TitledText[] }
  legal: { copyright: string, privacyLabel: string, privacyHref: string, disclaimer: string }
  budgets: string[]
  form: { bedrooms: string[], sources: string[], error: string, doneTitle: string, doneText: string, demoText: string }
  membership: {
    title: ScriptTitle
    text: string
    google: string
    apple: string
    or: string
    emailLabel: string
    emailButton: string
    sending: string
    error: string
    consent: string
  }
  collections: { slug: string, label: string }[]
  contactPage: {
    title: ScriptTitle
    text: string
    button: LinkItem
    markets: SiteMarket[]
    request: SiteRequestBlock
  }
  notFound: { title: ScriptTitle, text: string, phrases: string[], ctas: LinkItem[] }
  projectsPage: {
    title: ScriptTitle
    pick: string
    text: string
    promos: { tour: SitePromo, prices: SitePromo }
    cta: CtaBlock
  }
}
