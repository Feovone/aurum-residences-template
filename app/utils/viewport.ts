const MOBILE_MAX_WIDTH = 1023

const measureUnit = (unit: string): number => {
  if (!CSS.supports('height', unit)) return window.innerHeight
  const probe = document.createElement('div')
  probe.style.cssText = `position:fixed;top:0;height:${unit};width:0;visibility:hidden`
  document.body.append(probe)
  const height = probe.offsetHeight
  probe.remove()
  return height
}

const applyViewportUnits = (mobile: boolean): void => {
  const style = document.documentElement.style
  style.setProperty('--100svh', `${mobile ? measureUnit('100svh') : window.innerHeight}px`)
  style.setProperty('--100lvh', `${mobile ? measureUnit('100lvh') : window.innerHeight}px`)
}

export const initViewportUnits = (): void => {
  const state = { width: window.innerWidth, mobile: window.innerWidth <= MOBILE_MAX_WIDTH }
  applyViewportUnits(state.mobile)
  window.addEventListener('resize', () => {
    if (window.innerWidth === state.width) return
    state.width = window.innerWidth
    const mobile = window.innerWidth <= MOBILE_MAX_WIDTH
    if (!state.mobile && !mobile) return
    state.mobile = mobile
    applyViewportUnits(mobile)
  }, { capture: true })
  document.documentElement.style.setProperty('--scrollbar-width', `${window.innerWidth - document.documentElement.clientWidth}px`)
}
