<script setup lang="ts">
const props = defineProps<{ done: number, total: number, word: string }>()

const RADIUS = 45.3
const CIRCUMFERENCE = 2 * Math.PI * RADIUS
const PERCENT = 100

const share = computed(() => Math.min(1, props.done / props.total))
const percent = computed(() => Math.round(share.value * PERCENT))
const ringRef = useTemplateRef<HTMLElement>('ringRef')
const arcRef = useTemplateRef<SVGCircleElement>('arcRef')
const shown = ref(percent.value)

const progressFor = (ring: HTMLElement): number => {
  if (prefersReducedMotion()) return 1
  const rect = ring.getBoundingClientRect()
  const vh = window.innerHeight
  const raw = Math.min(1, Math.max(0, (vh - rect.top) / (vh - (vh - rect.height) / 2)))
  return 1 - (1 - raw) ** 3
}

useScrollFrame(() => {
  const ring = ringRef.value
  const arc = arcRef.value
  if (!ring || !arc) return
  const progress = progressFor(ring)
  arc.style.strokeDashoffset = (CIRCUMFERENCE * (1 - share.value * progress)).toFixed(2)
  shown.value = Math.round(percent.value * progress)
})
</script>

<template>
  <div
    ref="ringRef"
    class="ring"
    role="img"
    :aria-label="`${percent}% of residences are ${word.toLowerCase()}`"
  >
    <svg viewBox="0 0 100 100" class="svg" aria-hidden="true">
      <circle cx="50" cy="50" r="47" class="track" vector-effect="non-scaling-stroke" />
      <circle
        ref="arcRef"
        cx="50"
        cy="50"
        :r="RADIUS"
        class="arc"
        :stroke-dasharray="CIRCUMFERENCE.toFixed(1)"
        :stroke-dashoffset="(CIRCUMFERENCE * (1 - share)).toFixed(2)"
      />
    </svg>
    <div class="val" aria-hidden="true">
      <UiFigure :value="`${shown}%`" class="num" />
      <span class="t-label">{{ word }}</span>
    </div>
  </div>
</template>

<style scoped>
.ring{height:15rem;justify-self:start;position:relative;width:15rem}
@media (max-width:1023px){.ring{justify-self:center}}
.svg{height:100%;rotate:-90deg;width:100%}
.track{fill:none;stroke:var(--line);stroke-width:1}
.arc{fill:none;stroke:var(--fg);stroke-linecap:butt;stroke-width:3.4}
.val{display:grid;inset:0;place-content:center;position:absolute;text-align:center}
.num{display:block;font:400 calc(var(--t-num)*.42)/1 var(--font-display);letter-spacing:-.048em}

</style>
