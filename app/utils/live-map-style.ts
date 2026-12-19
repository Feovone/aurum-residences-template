import type { LayerSpecification, StyleSpecification } from 'maplibre-gl'

export const LIVE_MAP_STYLE_URL = 'https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json'

type Paint = Record<string, string | number>

interface MapPalette {
  navy: string
  deep: string
  navy2: string
}

const WHITE = '#ffffff'

const readPalette = (): MapPalette => {
  const styles = getComputedStyle(document.documentElement)
  const read = (name: string, fallback: string): string => styles.getPropertyValue(name).trim() || fallback
  return { navy: read('--c-navy', '#050d2f'), deep: read('--c-navy-fill', '#03081e'), navy2: read('--c-navy-2', '#1a2251') }
}

const roadOpacity = (id: string): number => {
  if (/mot|trunk/.test(id)) return 0.2
  if (/pri/.test(id)) return 0.15
  if (/sec/.test(id)) return 0.11
  return /path|rail/.test(id) ? 0 : 0.07
}

const fillPaint = (id: string, palette: MapPalette): Paint => {
  if (/water/.test(id)) return { 'fill-color': palette.deep, 'fill-opacity': 1 }
  if (/building/.test(id)) return { 'fill-color': palette.navy2, 'fill-opacity': 0.55 }
  return { 'fill-color': palette.navy2, 'fill-opacity': 0.25 }
}

const linePaint = (id: string, palette: MapPalette): Paint => {
  if (/_case|case_/.test(id)) return { 'line-opacity': 0 }
  if (/boundary/.test(id)) return { 'line-color': WHITE, 'line-opacity': 0.08 }
  if (/waterway/.test(id)) return { 'line-color': palette.deep }
  return { 'line-color': WHITE, 'line-opacity': roadOpacity(id) }
}

const symbolPaint = (id: string, palette: MapPalette): Paint => ({
  'text-color': /water/.test(id) ? 'rgba(255,255,255,0.22)' : 'rgba(255,255,255,0.42)',
  'text-halo-color': palette.navy,
  'text-halo-width': 1,
  'icon-opacity': 0,
})

const paintOverrides = (layer: LayerSpecification, palette: MapPalette): Paint => {
  switch (layer.type) {
    case 'background': return { 'background-color': palette.navy }
    case 'fill': return fillPaint(layer.id, palette)
    case 'line': return linePaint(layer.id, palette)
    case 'symbol': return symbolPaint(layer.id, palette)
    default: return {}
  }
}

export const restyleLiveMap = (style: StyleSpecification): StyleSpecification => {
  const palette = readPalette()
  const layers = style.layers.map((layer) => {
    const paint = { ...('paint' in layer && layer.paint ? layer.paint : {}), ...paintOverrides(layer, palette) }
    return { ...layer, paint } as LayerSpecification
  })
  return { ...style, layers }
}
