<script setup lang="ts">
import type { MapPoint, ProjectLocation } from '#shared/types/project'

const props = defineProps<{ map: ProjectLocation['map'] }>()

const VIEW_WIDTH = 1920
const VIEW_HEIGHT = 1020
const RING_DURATION_MS = 3600
const BEND = 0.35
const LIFT = 0.15
const ESCAPE_KEY = 'Escape'
const LEFT_SIDE = 'left'

const rootRef = ref<HTMLElement | null>(null)
const lineRef = ref<SVGPathElement | null>(null)
const active = ref<number | null>(null)
const pulse = ref(0)

const toView = (point: MapPoint): [number, number] => [(point.x / 100) * VIEW_WIDTH, (point.y / 100) * VIEW_HEIGHT]

const routePath = (from: MapPoint, to: MapPoint): string => {
  const [x1, y1] = toView(from)
  const [x2, y2] = toView(to)
  const dx = x2 - x1
  const dy = y2 - y1
  const length = Math.hypot(dx, dy)
  const cx = (x1 + x2) / 2 + dy * BEND
  const cy = (y1 + y2) / 2 - Math.abs(dx) * BEND - length * LIFT
  return `M${x1} ${y1}Q${cx} ${cy} ${x2} ${y2}`
}

const route = computed(() => {
  const point = active.value === null ? undefined : props.map.points[active.value]
  return point ? routePath(props.map.main, point) : null
})

const onMain = (event: MouseEvent): void => {
  event.stopPropagation()
  active.value = null
  pulse.value++
}

const onPoint = (event: MouseEvent, index: number): void => {
  event.stopPropagation()
  active.value = active.value === index ? null : index
}

const drawRoute = (): void => {
  const line = lineRef.value
  if (active.value === null || !line) return
  gsap.killTweensOf(line)
  gsap.fromTo(line, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: MOTION.durL, ease: 'custom.out' })
}

const bindDismiss = (onCleanup: (fn: () => void) => void): void => {
  const section = rootRef.value?.closest('section')
  const close = (event?: Event): void => {
    const target = event?.target
    if (target instanceof Element && rootRef.value?.contains(target) && target.closest('button')) return
    active.value = null
  }
  const onKey = (event: KeyboardEvent): void => {
    if (event.key === ESCAPE_KEY) close()
  }
  window.addEventListener('keydown', onKey)
  section?.addEventListener('click', close)
  onCleanup(() => {
    window.removeEventListener('keydown', onKey)
    section?.removeEventListener('click', close)
  })
}

watch(active, drawRoute, { flush: 'post' })
watch(active, (value, _previous, onCleanup) => {
  if (value !== null) bindDismiss(onCleanup)
})
watch(pulse, (value, _previous, onCleanup) => {
  if (!value) return
  const timer = setTimeout(() => (pulse.value = 0), RING_DURATION_MS)
  onCleanup(() => clearTimeout(timer))
})
</script>

<template>
  <div ref="rootRef" class="window">
    <div
      class="frame"
      :class="{ 'has-route': active !== null }"
      :style="{ '--mx': `${map.main.x}%`, '--my': `${map.main.y}%` }"
    >
      <div class="land" :style="{ '--land': `url('${map.land}')` }" aria-hidden="true" />
      <svg class="route" :viewBox="`0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`" preserveAspectRatio="none" aria-hidden="true">
        <template v-if="route">
          <path :key="`t${active}`" :d="route" class="trail" />
          <path :key="`l${active}`" ref="lineRef" :d="route" pathLength="1" class="line" />
        </template>
      </svg>
      <button type="button" class="mk main" :style="{ left: `${map.main.x}%`, top: `${map.main.y}%` }" @click="onMain">
        <span v-if="pulse > 0" :key="pulse" class="ring" aria-hidden="true" />
        <span class="label">
          <b>{{ map.main.name }}</b>
          <small>{{ map.main.note }}</small>
        </span>
      </button>
      <button
        v-for="(point, index) in map.points"
        :key="point.name"
        type="button"
        :aria-pressed="active === index"
        class="mk"
        :class="{ left: point.labelSide === LEFT_SIDE, on: active === index }"
        :style="{ left: `${point.x}%`, top: `${point.y}%` }"
        @click="onPoint($event, index)"
      >
        <span v-if="active === index" class="ring" aria-hidden="true" />
        <span class="label">
          <b>{{ point.name }}</b>
          <small>{{ point.note }}</small>
        </span>
      </button>
    </div>
  </div>
</template>

<style scoped>
.window{height:auto;-webkit-mask:none;mask:none;overflow:hidden;position:absolute}
@media (min-width:1024px){.window{inset:0}}
@media (max-width:1023px){.window{height:35rem;-webkit-mask:linear-gradient(transparent,#000 14%,#000 80%,transparent);mask:linear-gradient(transparent,#000 14%,#000 80%,transparent);position:relative}}
.frame{aspect-ratio:1920/1020;left:50%;min-height:0;min-width:0;position:absolute;top:50%;transform:translate(-50%,-50%);width:max(100%,125 * var(--svh) * 1920/1020,47.5rem)}
@media (max-width:1023px){.frame{top:76%;transform:translate(calc(var(--mx)*-1),calc(var(--my)*-1));width:290vw}}
.land{background:repeating-linear-gradient(90deg,hsla(0,0%,100%,.05) 0 .4911%,transparent .4911% 1.2273%);inset:0;-webkit-mask:var(--land) 0 0/100% 100% no-repeat;mask:var(--land) 0 0/100% 100% no-repeat;pointer-events:none;position:absolute}
@media (max-width:1023px){.land{background:repeating-linear-gradient(90deg,hsla(0,0%,100%,.08) 0 .4911%,transparent .4911% 1.2273%)}}
.route{height:100%;inset:0;overflow:visible;pointer-events:none;position:absolute;width:100%}
.route path{fill:none;opacity:.85;stroke:var(--c-white);stroke-linecap:round;stroke-width:1.25;vector-effect:non-scaling-stroke}
.route .trail{opacity:.35;stroke-dasharray:2 6}
.line{stroke-dasharray:1}
.mk{background:var(--c-white);border:0;border-radius:50%;color:var(--fg);cursor:pointer;height:.625rem;margin:-.3125rem 0 0 -.3125rem;padding:0;transition:opacity var(--dur-s) var(--custom-ease-out);width:.625rem}
.mk,.mk:after{position:absolute}
.mk:after{content:"";inset:-.75rem}
.mk:focus-visible{outline:1px solid var(--c-white);outline-offset:.25rem}
.has-route .mk:not(.on,.main){opacity:.45}
.label{display:grid;gap:.25rem;left:1.5rem;opacity:0;pointer-events:none;position:absolute;text-align:left;top:50%;transform:translateY(-50%);transition:opacity var(--dur-s) var(--custom-ease-out);white-space:nowrap}
.label b{font:400 var(--t-caption)/1.2 var(--font-display);letter-spacing:.1em;text-transform:uppercase}
.label small{color:var(--muted);font:400 var(--t-caption)/1.5 var(--font-display);letter-spacing:.05em}
.left .label{left:auto;right:1.5rem;text-align:right}
@media (max-width:1023px){.mk .label{opacity:1}}
.main .label,.mk:focus-visible .label,.mk:hover .label,.on .label{opacity:1}
.main .label{white-space:nowrap;width:auto}
@media (max-width:1023px){.main .label{white-space:normal;width:10.625rem}}
.main .label b{font-size:var(--t-h4)}
.ring{animation:ping 1.8s var(--custom-ease-out) infinite;border:1px solid var(--c-white);border-radius:50%;inset:-1px;position:absolute}
@media (prefers-reduced-motion:reduce){.ring{animation:none;opacity:0}}
@keyframes ping{0%{opacity:.9;transform:scale(1)}to{opacity:0;transform:scale(4)}}

</style>
