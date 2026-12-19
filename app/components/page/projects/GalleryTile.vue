<script setup lang="ts">
import type { ComponentPublicInstance } from 'vue'
import type { BrowserCard } from '#shared/types/projects-page'

interface Props {
  card: BrowserCard
  index: number
  repeat?: number
}

const PRIORITY_TILES = 3

const props = withDefaults(defineProps<Props>(), { repeat: 0 })
const start = props.repeat % props.card.images.length
const linkRef = useTemplateRef<ComponentPublicInstance>('linkRef')
const root = computed<HTMLElement | null>(() => (linkRef.value?.$el as HTMLElement | undefined) ?? null)

const { current, markLoaded, onPointerEnter, onPointerLeave, onTouchStart } = useShotCycle({
  key: `${props.card.slug}-${props.index}-${props.repeat}`,
  count: props.card.images.length,
  start,
  root,
})
</script>

<template>
  <li class="slot">
    <NuxtLink
      ref="linkRef"
      :to="`/projects/${card.slug}`"
      class="link hover-card-df"
      :tabindex="repeat > 0 ? -1 : undefined"
      :aria-hidden="repeat > 0 || undefined"
      @pointerenter="onPointerEnter"
      @pointerleave="onPointerLeave"
      @touchstart.passive="onTouchStart"
    >
      <div class="media">
        <div class="shots" hover="img">
          <CommonPhoto
            v-for="(image, imageIndex) in card.images"
            :key="image.src"
            :image="image"
            sizes="(min-width: 1024px) 34vw, 50vw"
            :parallax="false"
            :priority="index < PRIORITY_TILES && imageIndex === start"
            :class="['shot', { on: imageIndex === current }]"
            @load="markLoaded(imageIndex)"
          />
        </div>
        <UiRecommendedBadge v-if="card.recommended" :label="card.recommended" class="badge" />
        <div data-tone="dark" class="caption">
          <span class="t-h4 name">{{ card.name }}</span>
          <span class="t-label">{{ card.place.join(' · ') }}</span>
          <UiProjectFigures :card="card" :reveal="false" class="figures" />
        </div>
      </div>
    </NuxtLink>
  </li>
</template>

<style scoped>
.slot{min-width:0}
.link{color:inherit;display:block;text-decoration:none}
.media{aspect-ratio:4/5;background:var(--c-navy);min-height:0;min-width:0;overflow:hidden;position:relative}
.shot,.shots{inset:0;position:absolute}
.shot{opacity:0;transition:opacity var(--dur-s) var(--custom-ease-out)}
.on{opacity:1}
.badge{left:var(--seg-pad);top:var(--seg-pad);z-index:2}
.caption{background:linear-gradient(180deg,#050d2f00,#050d2f73);bottom:0;color:var(--fg);display:grid;gap:.625rem;left:0;padding:6rem var(--seg-pad) var(--seg-pad);pointer-events:none;position:absolute;right:0;z-index:1}
@media (max-width:1023px){.caption{gap:.375rem;padding-top:3rem}}
@media (min-width:1024px)and (hover:hover){.caption{opacity:0;transition:opacity var(--dur-s) var(--custom-ease-out)}}
.figures{display:flex}
@media (min-width:1024px){.figures{border-top:1px solid var(--line);margin-top:.625rem;padding-top:.75rem}}
@media (max-width:1023px){.figures{display:none}}
.name{font-size:var(--t-h4)}
@media (max-width:1023px){.name{font-size:var(--t-caption)}}
@media (min-width:1024px)and (hover:hover){.caption > :deep(*){transition:translate var(--dur-s) var(--custom-ease-out);translate:0 .5rem}}
@media (min-width:1024px)and (hover:hover){.link:focus-visible .caption,.link:hover .caption{opacity:1}}
@media (min-width:1024px)and (hover:hover){.link:focus-visible .caption > :deep(*),.link:hover .caption > :deep(*){translate:0 0}}
.link:focus-visible{outline:1px solid var(--c-white);outline-offset:-.25rem}
@media (prefers-reduced-motion:reduce){.caption,.caption > :deep(*){transition:none}}
</style>
