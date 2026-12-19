const EL_TYPE = { p: 'p', h: 'h', line: 'line', image: 'image', ctn: 'ctn' } as const
type ElType = (typeof EL_TYPE)[keyof typeof EL_TYPE]

const EL_TYPE_SELECTOR = Object.values(EL_TYPE).map((type) => `[data-el-type='${type}']`).join(', ')

const REVEALERS: Record<ElType, (el: HTMLElement, options: RevealOptions) => MotionAnimation> = {
  p: revealLines,
  h: revealChars,
  line: revealWipe,
  image: revealSlide,
  ctn: revealScale,
}

const isElType = (value: string | undefined): value is ElType =>
  value !== undefined && value in REVEALERS

export const revealElTypes = (root: HTMLElement, enter: boolean): void => {
  root.querySelectorAll<HTMLElement>(EL_TYPE_SELECTOR).forEach((el, index) => {
    const type = el.dataset.elType
    if (!isElType(type)) return
    const options: RevealOptions = enter
      ? { type: 'enter', delay: index * STAGGER_STEP }
      : { type: 'leave', delay: type === EL_TYPE.image ? 0 : undefined }
    REVEALERS[type](el, options)
  })
}
