<script setup lang="ts">
import { Play, X } from 'lucide-vue-next'
import type { Image } from '#shared/types/common'
import { formatClock } from '~/composables/useVideoScrub'

interface ShowreelVideo {
  cover: Image
  caption: string
  duration?: string
  src?: string
}

interface Props {
  video: ShowreelVideo
}

const props = defineProps<Props>()

const STATE_OPEN = 'open'
const STATE_CLOSING = 'closing'
const COVER_SIZES = '(min-width: 1024px) 45vw, 100vw'

const cardRef = ref<HTMLElement | null>(null)
const filmRef = ref<HTMLVideoElement | null>(null)
const trackRef = ref<HTMLElement | null>(null)
const muted = ref(false)

const scrub = useVideoScrub(filmRef, trackRef)
const { open, closing, playing, show, hide, togglePlay } = useShowreel({ card: cardRef, film: filmRef }, scrub.reset)

const slotState = computed(() => {
  if (open.value) return STATE_OPEN
  return closing.value ? STATE_CLOSING : undefined
})
</script>

<template>
  <div class="slot" :data-showreel="slotState">
    <div class="dark" aria-hidden="true" @click="hide" />
    <ButtonAction v-if="open" icon size="sm" class="close" data-tone="dark" aria-label="Close video" @click="hide">
      <X />
    </ButtonAction>
    <div
      ref="cardRef"
      data-tone="dark"
      :class="['card', { open }]"
      :role="open ? 'dialog' : undefined"
      :aria-modal="open || undefined"
      :aria-label="open ? props.video.caption : undefined"
      :tabindex="open ? -1 : undefined"
    >
      <CommonPhoto :image="props.video.cover" :sizes="COVER_SIZES" zoom :parallax="false" class="frame">
        <video
          v-if="props.video.src"
          ref="filmRef"
          class="film"
          :src="props.video.src"
          :poster="props.video.cover.src"
          :muted="muted"
          playsinline
          preload="metadata"
          @loadedmetadata="scrub.onMetadata"
          @timeupdate="scrub.onTimeUpdate"
          @ended="playing = false"
        />
        <button
          v-if="!open && props.video.src"
          type="button"
          class="hit"
          data-btn-trigger
          data-haptic="medium"
          :aria-label="`Play ${props.video.caption}`"
          @click="show"
        >
          <ButtonDefault icon variant="primary" size="sm" class="play" aria-hidden="true"><Play /></ButtonDefault>
        </button>
        <div v-if="open" class="bar">
          <button type="button" data-haptic="medium" @click="togglePlay">{{ playing ? 'Pause' : 'Play' }}</button>
          <span
            ref="trackRef"
            class="track"
            role="slider"
            tabindex="0"
            aria-label="Seek"
            aria-valuemin="0"
            :aria-valuemax="Math.round(scrub.time.total)"
            :aria-valuenow="Math.round(scrub.time.now)"
            :aria-valuetext="`${formatClock(scrub.time.now)} of ${formatClock(scrub.time.total)}`"
            :style="{ '--p': scrub.progress.value }"
            @pointerdown="scrub.onPointerDown"
            @pointermove="scrub.onPointerMove"
            @pointerup="scrub.onPointerUp"
            @pointercancel="scrub.onPointerUp"
            @keydown="scrub.onKeydown"
          />
          <span>{{ formatClock(scrub.time.now) }} / {{ formatClock(scrub.time.total) }}</span>
          <button type="button" data-haptic="medium" :aria-pressed="muted" @click="muted = !muted">
            {{ muted ? 'Unmute' : 'Mute' }}
          </button>
        </div>
      </CommonPhoto>
    </div>
  </div>
</template>

<style scoped>
.slot{height:auto;min-height:0;min-width:0;position:relative}
@media (min-width:1024px){.slot{aspect-ratio:16/9}}
@media (max-width:1023px){.slot{height:15rem}}
.card{color:var(--fg);position:relative;z-index:1}
.card,.frame{height:100%}
.dark{background:color-mix(in srgb,var(--c-navy-fill) 88%,transparent);cursor:pointer;inset:0;opacity:0;position:fixed;transition:opacity var(--dur-m) var(--custom-ease-in-out),visibility 0s linear var(--dur-m);visibility:hidden;z-index:0}
.slot[data-showreel=open] .dark{opacity:1;transition:opacity var(--dur-m) var(--custom-ease-in-out),visibility 0s;visibility:visible}
.film{height:100%;inset:0;-o-object-fit:cover;object-fit:cover;opacity:0;position:absolute;transition:opacity var(--dur-s) var(--custom-ease-out);width:100%}
.open .film{opacity:1}
.hit{cursor:pointer;inset:0;position:absolute;z-index:1}
.hit:focus-visible{outline-offset:-.25rem}
.play{bottom:1.5rem;left:1.5rem;position:absolute;width:auto}
@media (max-width:1023px){.play{bottom:1.2rem;left:1.2rem}}
.play :deep(svg){fill:currentColor}
.bar{align-items:center;animation:bar-in var(--dur-s) var(--custom-ease-out) calc(var(--dur-m)*.8) both;background:linear-gradient(transparent,#03081e80);bottom:0;display:flex;font:400 var(--t-label)/1.5 var(--font-display);gap:1rem;left:0;letter-spacing:.4em;padding:3rem 1.5rem 1.5rem;position:absolute;right:0;text-transform:uppercase;z-index:2}
@media (max-width:1023px){.bar{gap:.75rem;letter-spacing:.2em;padding:3rem 1rem 1rem}}
.bar button{text-transform:inherit}
.bar button:focus-visible{outline:1px solid currentColor;outline-offset:.25rem}
.track{background:var(--line);cursor:pointer;flex:1;height:1px;position:relative;touch-action:none}
.track:after{content:"";inset:-.75rem 0;position:absolute}
.track:focus-visible{outline:1px solid currentColor;outline-offset:.5rem}
.track:before{background:var(--fg);content:"";inset:0 auto 0 0;position:absolute;width:var(--p,0)}
.close{animation:bar-in var(--dur-s) var(--custom-ease-out) calc(var(--dur-m)*.8) both;position:fixed;right:var(--seg-pad);top:var(--seg-pad);z-index:3}
@keyframes bar-in{0%{opacity:0}}
</style>
