import type { ComputedRef, Ref } from 'vue'
import type { ResidenceSummary } from '#shared/types/common'
import type { BrowserCard, ProjectsCollection } from '#shared/types/projects-page'
import {
  ALL, ANY, BEDROOM_OPTIONS, FEATURED, GROUP_MIN_CARDS, MARKETS, PRICE_OPTIONS, SIZE_OPTIONS, SORT_OPTIONS, VIEW,
  countCollections, fillGallery, groupByArea, matchesBeds, matchesPrice, matchesQuery, pickOption, plural,
  residencePromos, slugify, sortCards, sortResidences, withPromos,
  type AreaGroup, type BrowserItem, type BrowserOption,
} from '~/utils/projects/browser'

export interface ProjectsBrowserSource {
  cards: BrowserCard[]
  residences: ResidenceSummary[]
  collections: ProjectsCollection[]
}

const BROWSER_VIEWS: BrowserOption[] = [
  { id: VIEW.gallery, label: 'Gallery' },
  { id: VIEW.grid, label: 'Grid' },
]

const useBrowserFilters = (source: ProjectsBrowserSource) => {
  const route = useRoute()
  const read = (key: string): string | undefined => {
    const value = route.query[key]
    return typeof value === 'string' ? value : undefined
  }
  const collectionParam = read('collection')
  return {
    view: ref<string>(pickOption(BROWSER_VIEWS, read('view'), VIEW.gallery)),
    market: ref<string>(pickOption(MARKETS, read('market'), ALL)),
    query: ref<string>(read('q') ?? ''),
    area: ref<string | null>(read('area') ?? null),
    beds: ref<string>(pickOption(BEDROOM_OPTIONS, read('beds'), ANY)),
    price: ref<string>(pickOption(PRICE_OPTIONS, read('price'), ANY)),
    sort: ref<string>(pickOption(SORT_OPTIONS, read('sort'), FEATURED)),
    project: ref<string>(source.cards.some((card) => card.slug === read('project')) ? (read('project') ?? ALL) : ALL),
    size: ref<string>(pickOption(SIZE_OPTIONS, read('size'), FEATURED)),
    collection: ref<string | null>(
      source.collections.some((entry) => entry.slug === collectionParam) ? (collectionParam ?? null) : null,
    ),
  }
}

type BrowserFilters = ReturnType<typeof useBrowserFilters>

const buildQuery = (f: BrowserFilters): Record<string, string> => {
  const pairs: [string, string | null, boolean][] = [
    ['view', f.view.value, f.view.value !== VIEW.gallery],
    ['market', f.market.value, f.market.value !== ALL],
    ['area', f.area.value, !!f.area.value],
    ['q', f.query.value, !!f.query.value],
    ['beds', f.beds.value, f.beds.value !== ANY],
    ['price', f.price.value, f.price.value !== ANY],
    ['sort', f.sort.value, f.sort.value !== FEATURED],
    ['project', f.project.value, f.project.value !== ALL],
    ['size', f.size.value, f.size.value !== FEATURED],
    ['collection', f.collection.value, !!f.collection.value],
  ]
  return Object.fromEntries(pairs.filter(([, value, on]) => on && value).map(([key, value]) => [key, value as string]))
}

const useLocations = (source: ProjectsBrowserSource, f: BrowserFilters) => {
  const markets = computed<BrowserOption[]>(() => MARKETS.filter((m) => source.cards.some((c) => c.market === m.id)))
  const marketOptions = computed<BrowserOption[]>(() => [{ id: ALL, label: 'All' }, ...markets.value])
  const districts = computed<BrowserOption[]>(() => {
    if (f.market.value === ALL) return []
    const areas = [...new Set(source.cards.filter((c) => c.market === f.market.value).map((c) => c.area))]
    return areas.length > 1 ? areas.sort().map((area) => ({ id: slugify(area), label: area })) : []
  })
  const districtOptions = computed<BrowserOption[]>(() => [{ id: ALL, label: 'All' }, ...districts.value])
  const districtLabel = computed<string>(() => districts.value.find((d) => d.id === f.area.value)?.label ?? 'All')
  const marketLabel = computed<string>(() => marketOptions.value.find((m) => m.id === f.market.value)?.label ?? 'All')
  return { markets, marketOptions, districts, districtOptions, districtLabel, marketLabel }
}

const inArea = (card: BrowserCard, area: string | null): boolean => !area || (!!card.area && slugify(card.area) === area)

const useCardLists = (source: ProjectsBrowserSource, f: BrowserFilters) => {
  const search = computed<string>(() => f.query.value.trim().toLowerCase())
  const priceOption = computed(() => PRICE_OPTIONS.find((p) => p.id === f.price.value) ?? PRICE_OPTIONS[0]!)
  const filtered = computed<BrowserCard[]>(() => source.cards.filter((card) =>
    (!f.collection.value || card.collections.includes(f.collection.value))
    && (f.market.value === ALL || card.market === f.market.value)
    && inArea(card, f.area.value)
    && (f.view.value === VIEW.gallery || (
      card.bedrooms.some((b) => matchesBeds(f.beds.value, b))
      && matchesPrice(card, priceOption.value)
      && matchesQuery(card, search.value)))))
  const cards = computed<BrowserCard[]>(() => sortCards(filtered.value, f.view.value, f.sort.value))
  const galleryCards = computed<BrowserCard[]>(() => fillGallery(cards.value, !f.collection.value))
  const groups = computed<AreaGroup[] | null>(() =>
    f.view.value === VIEW.grid && f.sort.value === FEATURED && cards.value.length >= GROUP_MIN_CARDS
      ? groupByArea(cards.value)
      : null)
  const gridItems = computed<BrowserItem<BrowserCard>[]>(() => withPromos(cards.value, [{ at: 2, which: 'tour' }]))
  return { cards, galleryCards, groups, gridItems }
}

const useResidenceLists = (source: ProjectsBrowserSource, f: BrowserFilters) => {
  const areaProjects = computed(() => new Set(source.cards.filter((c) => inArea(c, f.area.value)).map((c) => c.slug)))
  const filtered = computed<ResidenceSummary[]>(() => source.residences.filter((r) =>
    (!f.collection.value || r.collections.includes(f.collection.value))
    && (f.market.value === ALL || r.market === f.market.value)
    && (!f.area.value || areaProjects.value.has(r.project))
    && matchesBeds(f.beds.value, r.bedrooms)
    && (f.project.value === ALL || r.project === f.project.value)))
  const residences = computed<ResidenceSummary[]>(() => sortResidences(filtered.value, f.size.value))
  const residenceItems = computed<BrowserItem<ResidenceSummary>[]>(() =>
    withPromos(residences.value, residencePromos(residences.value.length)))
  return { residences, residenceItems }
}

const resetFilters = (f: BrowserFilters): void => {
  f.collection.value = null
  f.market.value = ALL
  f.area.value = null
  f.query.value = ''
  f.beds.value = ANY
  f.price.value = ANY
  f.project.value = ALL
}

export const useProjectsBrowser = (source: ProjectsBrowserSource, section: Readonly<Ref<HTMLElement | null>>) => {
  const filters = useBrowserFilters(source)
  const router = useRouter()
  const { refresh } = useRefreshReveals(section)
  const lists = { ...useCardLists(source, filters), ...useResidenceLists(source, filters) }
  const isResidences = computed<boolean>(() => filters.view.value === VIEW.residences)

  watch(() => buildQuery(filters), (query) => router.replace({ query }))
  watch(Object.values(filters), () => nextTick(() => refresh()))

  const summary: ComputedRef<string> = computed(() => isResidences.value
    ? plural(lists.residences.value.length, 'residence', 'residences')
    : plural(lists.cards.value.length, 'project', 'projects'))
  const isEmpty = computed<boolean>(() =>
    isResidences.value ? lists.residences.value.length === 0 : lists.cards.value.length === 0)
  const collectionCounts = computed<Record<string, number>>(() => countCollections(source.cards))
  const collectionLabel = computed<string | undefined>(() =>
    source.collections.find((entry) => entry.slug === filters.collection.value)?.label)

  return {
    filters,
    views: BROWSER_VIEWS,
    ...lists,
    ...useLocations(source, filters),
    isResidences,
    summary,
    isEmpty,
    collectionCounts,
    collectionLabel,
    reset: () => resetFilters(filters),
  }
}
