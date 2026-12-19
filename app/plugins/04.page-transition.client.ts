import type { RouteLocationNormalized } from 'vue-router'

type TransitionPhase = 'idle' | 'leaving' | 'playing'

interface TransitionRun {
  ghost: Promise<HTMLElement>
  revealed: boolean
  timeline: gsap.core.Timeline | null
  safety: ReturnType<typeof setTimeout> | null
  unhook: () => void
}

const SAFETY_TIMEOUT_MS = 8000

const captureGhost = (page: HTMLElement): Promise<HTMLElement> =>
  new Promise((resolve) => {
    const onTick = (): void => {
      gsap.ticker.remove(onTick)
      resolve(createPageGhost(page))
    }
    gsap.ticker.add(onTick)
  })

const killOrphanTriggers = (): void => {
  ScrollTrigger.getAll().forEach((trigger) => {
    const el = trigger.trigger
    if (el && !el.isConnected) trigger.kill()
  })
}

export default defineNuxtPlugin((nuxtApp) => {
  const navigation = useState<boolean>(STATE_KEY.navigation, () => false)
  const { lockScroll } = useScrollLock()
  const { animateHideVisibleElems, initCommonAnimations } = useAnimations()
  const control: { phase: TransitionPhase, run: TransitionRun | null } = { phase: 'idle', run: null }

  const reveal = (run: TransitionRun): void => {
    if (run.revealed) return
    run.revealed = true
    initCommonAnimations(document.querySelector(PAGE_ROOT_SELECTOR) ?? document, 0, PAGE_TRANSITION.revealDelay)
  }

  const finish = (run: TransitionRun): void => {
    if (run.safety) clearTimeout(run.safety)
    run.unhook()
    run.timeline?.kill()
    run.ghost.then((ghost) => ghost.remove())
    ScrollTrigger.refresh()
    navigation.value = true
    reveal(run)
    lockScroll(false)
    control.phase = 'idle'
    control.run = null
  }

  const play = (run: TransitionRun, ghost: HTMLElement): void => {
    const page = document.querySelector(PAGE_ROOT_SELECTOR)
    control.phase = 'playing'
    window.scrollTo(0, 0)
    killOrphanTriggers()
    animateHideVisibleElems(ghost)
    run.timeline = gsap.timeline().add(PAGE_TRANSITION.leave(ghost), 0).call(() => finish(run), undefined, PAGE_TRANSITION.duration)
    if (page) run.timeline.add(PAGE_TRANSITION.enter(page), 0)
    run.timeline.call(() => reveal(run), undefined, PAGE_TRANSITION.revealAt)
  }

  const start = (page: HTMLElement): TransitionRun => {
    control.phase = 'leaving'
    lockScroll(true)
    navigation.value = false
    const run: TransitionRun = { ghost: captureGhost(page), revealed: false, timeline: null, safety: null, unhook: () => {} }
    run.safety = setTimeout(() => finish(run), SAFETY_TIMEOUT_MS)
    const unhook = nuxtApp.hook('page:finish', async () => {
      unhook()
      play(run, await run.ghost)
    })
    run.unhook = unhook
    return run
  }

  const onNavigate = async (to: RouteLocationNormalized, from: RouteLocationNormalized): Promise<boolean | undefined> => {
    if (control.phase === 'playing') return false
    if (!to.matched.length || to.path === from.path) return undefined
    if (control.phase === 'leaving' && control.run) {
      await control.run.ghost
      return undefined
    }
    const page = document.querySelector<HTMLElement>(PAGE_ROOT_SELECTOR)
    if (!page) return undefined
    control.run = start(page)
    await control.run.ghost
    return undefined
  }

  addRouteMiddleware('page-transition', (to, from) => {
    if (nuxtApp.isHydrating) return
    return onNavigate(to, from)
  }, { global: true })
})
