const FIGURE_PATTERN = /^([\d.,]+)\s*(.*)$/
const DATE_FORMAT = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })

export interface FigureParts {
  digits: string
  suffix: string
}

export const splitFigure = (value: string): FigureParts => {
  const match = value.match(FIGURE_PATTERN)
  return match ? { digits: match[1] ?? value, suffix: match[2] ?? '' } : { digits: value, suffix: '' }
}

export const padTwo = (value: number | string): string => String(value).padStart(2, '0')

export const formatDate = (isoDate: string): string => DATE_FORMAT.format(new Date(`${isoDate}T00:00:00Z`))
