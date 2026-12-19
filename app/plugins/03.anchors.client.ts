const HOME_PATH = '/'

const isPlainClick = (event: MouseEvent): boolean =>
  event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey

export default defineNuxtPlugin(() => {
  const { scrollTo } = useSmoothScroll()
  const onAnchorClick = (event: MouseEvent): void => {
    const link = (event.target as Element | null)?.closest?.('a[href^="#"]')
    if (!link || event.defaultPrevented) return
    const href = link.getAttribute('href') ?? ''
    const target = href.length > 1 ? document.getElementById(decodeURIComponent(href.slice(1))) : null
    if (!target) return
    event.preventDefault()
    scrollTo(target)
    history.replaceState(history.state, '', href)
  }
  const onHomeClick = (event: MouseEvent): void => {
    if (window.location.pathname !== HOME_PATH || !isPlainClick(event)) return
    if (!(event.target as Element | null)?.closest?.(`a[href="${HOME_PATH}"]`)) return
    event.preventDefault()
    scrollTo(0)
    history.replaceState(history.state, '', HOME_PATH)
  }
  document.addEventListener('click', onAnchorClick)
  document.addEventListener('click', onHomeClick, true)
})
