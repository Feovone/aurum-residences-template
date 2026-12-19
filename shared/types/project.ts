import type { Image, LinkItem, ResidenceSummary, ScriptTitle, TitledText } from './common'

export interface LabelValue {
  label: string
  value: string
}

export interface ProjectName {
  script: string
  title: string
  full: string
  place: string[]
}

export interface ProjectHeroBlock {
  image: Image
  statement: string
  intro: string
  facts: LabelValue[]
}

export interface ProjectVideo {
  cover: Image
  caption: string
  duration: string
  src: string
}

export interface ProjectTour {
  title: string
  text: string
  cta: string
  href: string
}

export interface ProjectMedia {
  title: ScriptTitle
  lead: string
  video?: ProjectVideo
  tour?: ProjectTour
  gallery: Image[]
}

export interface ProjectInteriors {
  title: ScriptTitle
  text: string
  photos: Image[]
}

export interface ProjectAbout {
  title: ScriptTitle
  text: string
  rows: TitledText[]
  image: Image
}

export interface DeveloperColumn {
  title: string
  items: LabelValue[]
}

export interface DeveloperFact {
  figure: string
  text: string
  image: Image
}

export interface ProjectDeveloper {
  name: string
  title: ScriptTitle
  left: DeveloperColumn
  right: DeveloperColumn
  facts: DeveloperFact[]
  legal: string
}

export interface PricingReserved {
  done: number
  total: number
  word: string
  text: string
}

export interface PricingRow {
  label: string
  value: string
  text: string
}

export interface ProjectPricing {
  title: ScriptTitle
  text: string
  ctas: LinkItem[]
  reserved?: PricingReserved
  rows: PricingRow[]
}

export interface ProgressStage {
  label: string
  date: string
  text: string
}

export interface ProjectProgress {
  title: ScriptTitle
  text: string
  now: number
  stages: ProgressStage[]
}

export interface NeighborhoodArea {
  name: string
  time: string
  places: string[]
}

export interface ProjectNeighborhood {
  title: ScriptTitle
  text: string
  image: Image
  areas: NeighborhoodArea[]
}

export type ProjectWellness = FeatureBlock

export interface FeatureItem {
  title: string
  text?: string
}

export interface FeatureBlock {
  title: ScriptTitle
  text: string
  figure?: { value: string, label: string }
  items: FeatureItem[]
  note?: string
}

export type ProjectServices = FeatureBlock

export interface FloorPlanLayout {
  name: string
  unit: string[]
  suiteSqft: number
  balconySqft?: number
  plan?: Image
}

export interface FloorPlanType {
  name: string
  layouts: FloorPlanLayout[]
}

export interface ProjectFloorPlans {
  label: string
  downloadLabel: string
  types: FloorPlanType[]
  empty: { text: string, cta: string }
}

export interface AmenityItem {
  name: string
  text?: string
  image?: Image
}

export interface ProjectAmenities {
  title: ScriptTitle
  moreLabel: string
  items: AmenityItem[]
}

export interface MapPoint {
  name: string
  note: string
  x: number
  y: number
  labelSide?: string
}

export interface LocationDistance {
  icon: string
  time: string
  place: string
}

export interface ProjectLocation {
  title: ScriptTitle
  address: string[]
  mapsUrl: string
  coords: { lat: number, lng: number }
  ctas: { call: LinkItem, maps: string }
  map: { land: string, main: MapPoint, points: MapPoint[] }
  distances: LocationDistance[]
}

export interface ProjectRequest {
  title: ScriptTitle
  text: string
  wants: string[]
}

export interface Project {
  slug: string
  market: string
  status: string
  collections: string[]
  building: { residences: number, floors: number }
  name: ProjectName
  hero: ProjectHeroBlock
  media: ProjectMedia
  interiors: ProjectInteriors
  about: ProjectAbout
  developer: ProjectDeveloper
  pricing: ProjectPricing
  progress: ProjectProgress
  neighborhood: ProjectNeighborhood
  wellness: ProjectWellness
  services: ProjectServices
  floorPlans: ProjectFloorPlans
  amenities: ProjectAmenities
  location: ProjectLocation
  request: ProjectRequest
  brochureLabel: string
  disclaimer: string
  priceFromUsd?: number
  recommended?: boolean
}

export interface ResidencePage {
  project: Project
  residence: ResidenceSummary
  more: ResidenceSummary[]
}
