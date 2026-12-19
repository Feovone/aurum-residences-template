<script setup lang="ts">
import type { MarketsMapBlock } from '#shared/types/pages'

const maskUrl = `url(${usePublicUrl().asset('/images/map-world-mask.webp')})`

interface Props {
  block: MarketsMapBlock
  id?: string
}

interface MapPin {
  x: number
  y: number
  label: string
  left: boolean
  up?: boolean
}

const props = withDefaults(defineProps<Props>(), { id: undefined })

const PINS: readonly MapPin[] = [
  { x: 24.6, y: 50.4, label: 'Miami', left: false },
  { x: 24.85, y: 48.2, label: 'Palm Beach', left: true, up: true },
  { x: 62.5, y: 50.8, label: 'Dubai', left: true },
]
const PIN_DELAY_BASE = 0.5
const PIN_DELAY_STEP = 0.15
const DUBAI_PIN = 2
const PALM_BEACH_PIN = 1
const MIAMI_PIN = 0

const pinFor = (label: string): number => {
  if (/dubai/i.test(label)) return DUBAI_PIN
  return /palm/i.test(label) ? PALM_BEACH_PIN : MIAMI_PIN
}

const pinStyle = (pin: MapPin, index: number): Record<string, string> => ({
  left: `${pin.x}%`,
  top: `${pin.y}%`,
  animationDelay: `${PIN_DELAY_BASE + index * PIN_DELAY_STEP}s`,
})
</script>

<template>
  <section :id="props.id" data-tone="dark" class="section">
    <div class="seg-pad">
      <UiSectionMeta />
      <UiTitle :script="props.block.title.script" :text="props.block.title.text" class="title" />
      <p v-if="props.block.text" class="t-p lead" data-scroll-reveal-type="p">{{ props.block.text }}</p>
    </div>
    <div class="map" data-parallax-w>
      <div class="map-in" data-parallax-img>
        <div class="world">
          <div class="land" aria-hidden="true" />
          <span
            v-for="(pin, index) in PINS"
            :key="pin.label"
            class="pin"
            :data-pin="index"
            :data-left="pin.left ? '' : undefined"
            :data-up="pin.up ? '' : undefined"
            :style="pinStyle(pin, index)"
          >
            <i />
            <span class="t-label">{{ pin.label }}</span>
          </span>
        </div>
      </div>
    </div>
    <ul class="seg-pad cols">
      <li v-for="row in props.block.rows" :key="row.label" class="col" :data-pin="pinFor(row.label)">
        <span class="t-label label" data-scroll-reveal-type="p">{{ row.label }}</span>
        <h3 class="t-h4" data-scroll-reveal-type="h">{{ row.title }}</h3>
        <p class="t-p text" data-scroll-reveal-type="p">{{ row.text }}</p>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.section{background:var(--g-navy);padding-bottom:var(--s-sec)}
.title{padding-top:var(--s-head)}
.lead{color:var(--muted);margin-top:var(--s-lab);max-width:44ch}
.map{--x0:0;--y0:.08;--span:1;--h:.78;--ww:calc(100cqw/var(--span));--wh:calc(var(--ww)*1272/2400);container-type:inline-size;height:auto;margin-top:4rem;position:relative}
@media (min-width:1024px){.map{margin-left:0}}
@media (max-width:1023px){.map{--h:1;--span:.8;--y0:0;--x0:.1;margin-top:3.2rem}}
.map[data-parallax-w]{display:block;height:auto;overflow:visible}
.map-in[data-parallax-img]{display:block;height:auto;-webkit-mask-image:linear-gradient(180deg,transparent 0,#000 22%,#000 58%,transparent);mask-image:linear-gradient(180deg,transparent 0,#000 22%,#000 58%,transparent);overflow:hidden}
@media (max-width:1023px){.map-in[data-parallax-img]{-webkit-mask-image:none;mask-image:none}}
.world{height:var(--wh);margin-bottom:calc((var(--y0) + var(--h) - 1)*var(--wh));margin-left:calc(var(--x0)*-1*var(--ww));margin-top:calc(var(--y0)*-1*var(--wh));position:relative;width:var(--ww)}
.land{background:repeating-linear-gradient(90deg,hsla(0,0%,100%,.16) 0 .1875rem,transparent .1875rem .5rem);inset:0;-webkit-mask:v-bind(maskUrl) 0 0/100% 100% no-repeat;mask:v-bind(maskUrl) 0 0/100% 100% no-repeat}
.land,.pin{position:absolute}
.pin{align-items:center;animation:pin-drop var(--dur-l) var(--custom-ease-out) both;color:var(--fg);display:flex;gap:.75rem;translate:-.3125rem -.3125rem;white-space:nowrap}
@media (prefers-reduced-motion:reduce){.pin{animation:none}}
.pin[data-left]{flex-direction:row-reverse;translate:calc(-100% + .3125rem) -.3125rem}
@media (max-width:1023px){.pin[data-up]{align-items:flex-start;flex-direction:column-reverse;gap:.375rem;translate:-.3125rem calc(-100% + .3125rem)}}
.pin i{background:var(--fg);border-radius:50%;flex:none;height:.625rem;position:relative;width:.625rem}
.pin{--pulse:calc(var(--dur-l)*1.5)}
.pin i:after,.pin i:before{border:1px solid var(--fg);border-radius:50%;box-sizing:border-box;content:"";height:100%;left:50%;opacity:0;pointer-events:none;position:absolute;top:50%;translate:-50% -50%;width:100%}
.section:has(.col[data-pin="0"]:hover) .pin[data-pin="0"] i:after,.section:has(.col[data-pin="0"]:hover) .pin[data-pin="0"] i:before,.section:has(.col[data-pin="1"]:hover) .pin[data-pin="1"] i:after,.section:has(.col[data-pin="1"]:hover) .pin[data-pin="1"] i:before,.section:has(.col[data-pin="2"]:hover) .pin[data-pin="2"] i:after,.section:has(.col[data-pin="2"]:hover) .pin[data-pin="2"] i:before{animation:pin-pulse var(--pulse) var(--custom-ease-out) infinite}
.section:has(.col[data-pin="0"]:hover) .pin[data-pin="0"] i:after,.section:has(.col[data-pin="1"]:hover) .pin[data-pin="1"] i:after,.section:has(.col[data-pin="2"]:hover) .pin[data-pin="2"] i:after{animation-delay:calc(var(--pulse)/2)}
@media (prefers-reduced-motion:reduce){.section:has(.col[data-pin="0"]:hover) .pin[data-pin="0"] i:before,.section:has(.col[data-pin="1"]:hover) .pin[data-pin="1"] i:before,.section:has(.col[data-pin="2"]:hover) .pin[data-pin="2"] i:before{animation:none;height:250%;opacity:1;width:250%}}
@media (prefers-reduced-motion:reduce){.section:has(.col[data-pin="0"]:hover) .pin[data-pin="0"] i:after,.section:has(.col[data-pin="1"]:hover) .pin[data-pin="1"] i:after,.section:has(.col[data-pin="2"]:hover) .pin[data-pin="2"] i:after{animation:none}}
@keyframes pin-pulse{0%{height:100%;opacity:.8;width:100%}to{height:700%;opacity:0;width:700%}}
@keyframes pin-drop{0%{opacity:0;transform:translateY(-2rem)}}
.cols{display:grid;gap:2.5rem;margin-top:3rem}
@media (min-width:1024px){.cols{-moz-column-gap:var(--seg-gap);column-gap:var(--seg-gap);grid-template-columns:repeat(3,minmax(0,1fr))}}
@media (max-width:1023px){.cols{margin-top:2.4rem}}
.col{align-content:start;display:grid;gap:.75rem;padding-top:1.5rem;position:relative}
.col:after,.col:before{content:"";height:1px;left:0;pointer-events:none;position:absolute;top:0;width:100%}
.col:before{background:#ffffff1a}
.col:after{background:var(--fg);transform:scaleX(0);transform-origin:left center;transition:transform var(--dur-m) var(--custom-ease)}
@media (min-width:1024px)and (hover:hover){.col:hover:after{transform:scaleX(1)}}
.label,.text{color:var(--muted)}
.text{max-width:40ch}
</style>
