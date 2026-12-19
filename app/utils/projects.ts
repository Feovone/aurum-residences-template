import type { ProjectStatus } from '#shared/types/common'

export interface ProjectMarket {
  id: string
  label: string
}

export const PROJECT_MARKETS: readonly ProjectMarket[] = [
  { id: 'miami', label: 'Miami' },
  { id: 'palm-beach', label: 'Palm Beach' },
  { id: 'dubai', label: 'Dubai' },
]

export const PROJECT_STATUS_LABELS: Record<ProjectStatus, string> = {
  prelaunch: 'Pre-launch',
  selling: 'Selling',
  construction: 'Under construction',
  soldout: 'Sold out',
}

const SQFT_LOCALE = 'en-US'

export const formatSqft = (value: number): string => `${value.toLocaleString(SQFT_LOCALE)} sq ft`
