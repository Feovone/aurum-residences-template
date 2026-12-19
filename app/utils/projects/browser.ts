import type { ResidenceSummary } from '#shared/types/common'
import type { BrowserCard, ProjectsPromoKey } from '#shared/types/projects-page'

export interface BrowserOption {
  id: string
  label: string
}

export interface PriceOption extends BrowserOption {
  min: number
  max: number
}

export const VIEW = { gallery: 'gallery', grid: 'grid', residences: 'residences' } as const
export const ANY = 'any'
export const ALL = 'all'
export const FEATURED = 'featured'
export const FOUR_PLUS_BEDS = '4'
export const SORT = { price: 'price', completion: 'completion' } as const
export const SIZE = { small: 'small', large: 'large' } as const
export const GALLERY_MIN_TILES = 9
export const GROUP_MIN_CARDS = 8

export const MARKETS: BrowserOption[] = [
  { id: 'miami', label: 'Miami' },
  { id: 'palm-beach', label: 'Palm Beach' },
  { id: 'dubai', label: 'Dubai' },
]

export const BEDROOM_OPTIONS: BrowserOption[] = [
  { id: ANY, label: 'Any bedrooms' },
  { id: '1', label: '1 bedroom' },
  { id: '2', label: '2 bedrooms' },
  { id: '3', label: '3 bedrooms' },
  { id: FOUR_PLUS_BEDS, label: '4+ bedrooms' },
]

export const PRICE_OPTIONS: PriceOption[] = [
  { id: ANY, label: 'Any price', min: 0, max: Number.POSITIVE_INFINITY },
  { id: 'u2', label: 'Under $2M', min: 0, max: 2_000_000 },
  { id: '2-5', label: '$2M – $5M', min: 2_000_000, max: 5_000_000 },
  { id: '5', label: '$5M +', min: 5_000_000, max: Number.POSITIVE_INFINITY },
]

export const SORT_OPTIONS: BrowserOption[] = [
  { id: FEATURED, label: 'Featured' },
  { id: SORT.price, label: 'Lowest price' },
  { id: SORT.completion, label: 'Soonest' },
]

export const SIZE_OPTIONS: BrowserOption[] = [
  { id: FEATURED, label: 'Featured' },
  { id: SIZE.small, label: 'Smallest' },
  { id: SIZE.large, label: 'Largest' },
]

export type BrowserItem<T> =
  | { kind: 'promo', which: ProjectsPromoKey, i: number }
  | { kind: 'card', card: T, i: number }

export interface AreaGroup {
  area: string
  cards: BrowserCard[]
}

export const slugify = (value: string): string =>
  value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

export const matchesBeds = (beds: string, bedrooms: number): boolean =>
  beds === ANY || (beds === FOUR_PLUS_BEDS ? bedrooms >= 4 : bedrooms === Number(beds))

export const matchesPrice = (card: BrowserCard, price: PriceOption): boolean =>
  card.priceUsd === undefined || (card.priceUsd >= price.min && card.priceUsd < price.max)

export const matchesQuery = (card: BrowserCard, query: string): boolean =>
  !query || [card.name, ...card.place].some((value) => value.toLowerCase().includes(query))

const byRecommended = (a: BrowserCard, b: BrowserCard): number => Number(!!b.recommended) - Number(!!a.recommended)

const orderValue = (value: number | undefined): number => value ?? Number.POSITIVE_INFINITY

export const sortCards = (cards: BrowserCard[], view: string, sort: string): BrowserCard[] => {
  if (view !== VIEW.grid || sort === FEATURED) return [...cards].sort(byRecommended)
  return [...cards].sort((a, b) => sort === SORT.price
    ? orderValue(a.priceUsd) - orderValue(b.priceUsd)
    : orderValue(a.year) - orderValue(b.year))
}

export const sortResidences = (residences: ResidenceSummary[], size: string): ResidenceSummary[] =>
  size === FEATURED
    ? residences
    : [...residences].sort((a, b) => (size === SIZE.small ? 1 : -1) * (a.suiteSqft - b.suiteSqft))

export const fillGallery = (cards: BrowserCard[], repeat: boolean): BrowserCard[] =>
  !repeat || !cards.length || cards.length >= GALLERY_MIN_TILES
    ? cards
    : Array.from({ length: GALLERY_MIN_TILES }, (_, index) => cards[index % cards.length] as BrowserCard)

export const groupByArea = (cards: BrowserCard[]): AreaGroup[] =>
  [...new Set(cards.map((card) => card.area))].map((area) => ({
    area,
    cards: cards.filter((card) => card.area === area),
  }))

export const withPromos = <T>(items: T[], promos: { at: number, which: ProjectsPromoKey }[]): BrowserItem<T>[] =>
  items.flatMap((card, i) => {
    const promo = promos.find((entry) => entry.at === i)
    const cardItem: BrowserItem<T> = { kind: 'card', card, i }
    return promo ? [{ kind: 'promo', which: promo.which, i }, cardItem] : [cardItem]
  })

export const residencePromos = (count: number): { at: number, which: ProjectsPromoKey }[] => [
  { at: 5, which: 'prices' },
  ...Array.from({ length: Math.floor(count / 12) }, (_, r) => ({ at: 17 + r * 12, which: 'tour' as const })),
]

export const countCollections = (cards: BrowserCard[]): Record<string, number> =>
  cards.reduce<Record<string, number>>((counts, card) => {
    card.collections.forEach((slug) => (counts[slug] = (counts[slug] ?? 0) + 1))
    return counts
  }, {})

export const pickOption = (options: { id: string }[], value: string | undefined, fallback: string): string =>
  value !== undefined && options.some((option) => option.id === value) ? value : fallback

export const plural = (count: number, one: string, many: string): string => `${count} ${count === 1 ? one : many}`
