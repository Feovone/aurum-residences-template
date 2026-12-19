import { formatSqft } from './projects'
import type { LabelValue, Project } from '#shared/types/project'
import type { ResidenceSummary } from '#shared/types/common'

const LOCALE = 'en-US'
const COMPLETION_LABEL = 'Completion'
const BATH_PATTERN = /bath/i
const PRICE_PATTERN = /price/i
const RESIDENCE_PREFIX = /^residence\s+/i


export const residenceShortName = (residence: ResidenceSummary): string => residence.name.replace(RESIDENCE_PREFIX, '')

export const residencePriceCta = (project: Project) =>
  project.pricing.ctas.find((cta) => PRICE_PATTERN.test(cta.label)) ?? project.pricing.ctas[0]

export const residenceFacts = (project: Project, residence: ResidenceSummary): LabelValue[] => {
  const balcony = residence.balconySqft
  const candidates: { label: string, value: string | undefined }[] = [
    { label: 'Bedrooms', value: residence.unit[0] },
    { label: 'Bathrooms', value: residence.unit.find((item) => BATH_PATTERN.test(item)) },
    { label: 'Interior', value: formatSqft(residence.suiteSqft) },
    { label: 'Terrace', value: balcony ? formatSqft(balcony) : undefined },
    { label: 'Total', value: balcony ? formatSqft(residence.suiteSqft + balcony) : undefined },
    { label: 'Levels', value: residence.levels },
    { label: COMPLETION_LABEL, value: project.hero.facts.find((fact) => fact.label === COMPLETION_LABEL)?.value },
  ]
  return candidates.filter((fact): fact is LabelValue => !!fact.value)
}
