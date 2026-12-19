<script setup lang="ts">
import type { ProjectCard } from '#shared/types/common'

type SlideCard = ProjectCard & { priceUsd?: number }

interface Props {
  cards: SlideCard[]
}

const props = defineProps<Props>()

const PLACE_SEPARATOR = ' · '

const list = ref<HTMLElement | null>(null)
const cursor = ref<HTMLElement | null>(null)
const plate = ref<HTMLElement | null>(null)
const label = ref<HTMLElement | null>(null)

const { onPointerMove, onPointerLeave } = useSlidesCursor({ list, cursor, plate, label })

const metaParts = (card: SlideCard): string[] =>
  [
    card.building && `${card.building.residences} residences`,
    card.priceUsd && card.priceFrom && `from ${card.priceFrom}`,
  ].filter((part): part is string => typeof part === 'string' && part.length > 0)
</script>

<template>
  <section id="projects" data-tone="dark" class="section">
    <ul ref="list" class="slides" @pointermove="onPointerMove" @pointerleave="onPointerLeave">
      <li v-for="(card, index) in props.cards" :key="card.slug" class="slide">
        <NuxtLink :to="`/projects/${card.slug}`" class="link">
          <CommonPhoto v-if="card.images[0]" :image="card.images[0]" sizes="100vw" :priority="index === 0" class="photo">
            <template #layer><span class="shade" /></template>
          </CommonPhoto>
          <span class="t-label place" data-scroll-reveal-type="p">{{ card.place.join(PLACE_SEPARATOR) }}</span>
          <span class="middle">
            <span class="t-h1 name" data-scroll-reveal-type="h">{{ card.name }}</span>
            <span v-if="metaParts(card).length > 0" class="t-metadata meta" data-scroll-reveal-type="p">
              {{ metaParts(card).join(PLACE_SEPARATOR) }}
            </span>
          </span>
        </NuxtLink>
      </li>
    </ul>
    <span
      v-for="(card, index) in props.cards"
      :key="`${card.slug}-snap`"
      class="snap"
      data-snap-section
      aria-hidden="true"
      :style="{ top: `calc(${index} * 100 * var(--svh))` }"
    />
    <span ref="cursor" class="cursor" aria-hidden="true">
      <span ref="plate" class="plate">
        <span ref="label" class="t-label label">View project</span>
      </span>
    </span>
  </section>
</template>

<style scoped>
.section{background:var(--c-navy-fill)}
.section,.slide{position:relative}
.slide{overflow:hidden}
.slide,.snap{height:calc(var(--svh)*100)}
.snap{left:0;pointer-events:none;position:absolute;width:100%;z-index:-1}
.link{align-items:center;color:var(--fg);display:flex;flex-direction:column;height:100%;isolation:isolate;padding:calc(var(--header-h) + 1.5rem) var(--seg-pad) 3.5rem;position:relative;text-align:center}
@media (max-width:1023px){.link{padding:calc(var(--header-h) + 1.5rem) var(--seg-pad) 2.8rem}}
.photo{z-index:-2}
.photo,.shade{inset:0;position:absolute}
.shade{background:linear-gradient(180deg,rgba(5,13,47,.55) 14.2857%,transparent 35.7143%,transparent 53.5714%,rgba(5,13,47,.7) 85.7143%);pointer-events:none}
.place{color:var(--fg)}
.middle{align-content:center;display:grid;flex:1;gap:2rem;justify-items:center}
.name{margin-right:-.4em;text-wrap:balance}
.meta{color:var(--fg)}
.link:focus-visible{outline:1px solid var(--fg);outline-offset:-.5rem}
.cursor{display:none}
@media (min-width:1024px)and (hover:hover){.cursor{display:block;height:7.5rem;left:-3.75rem;pointer-events:none;position:fixed;top:-3.75rem;width:7.5rem;z-index:var(--z-header)}}
.plate{background:var(--c-white);border-radius:50%;color:var(--c-navy);display:grid;height:100%;place-items:center;visibility:hidden;width:100%}
.label,.label :deep(*),.plate{pointer-events:none!important}
.label{color:inherit;font-size:.5625rem;letter-spacing:.2em}
</style>
