<script setup lang="ts">
import type { Image, ScriptTitle } from '#shared/types/common'
import type { HomeCollection } from '#shared/types/pages'
import type { DriftState } from '~/utils/category-drift'

interface Props {
  id?: string
  block: { title: ScriptTitle, image: Image }
  collections: HomeCollection[]
}

const props = withDefaults(defineProps<Props>(), { id: undefined })

const SHOT_FADE_DURATION = 0.2
const SHOT_START_SCALE = 1.2
const SHOT_SIZES = '(min-width: 1024px) 34vw, 40vw'
const DRIFT_SELECTOR = '[data-drift]'

const shots = computed<Image[]>(() => {
  const images: Image[] = [props.block.image]
  for (const collection of props.collections) {
    if (collection.image && !images.some((image) => image.src === collection.image.src)) images.push(collection.image)
  }
  return images
})

const building = useTemplateRef<HTMLElement>('building')
const list = useTemplateRef<HTMLElement>('list')
const stage = useTemplateRef<HTMLElement>('stage')
const shown = ref(0)
const layer = ref(1)
const drift: DriftState = { progress: [], time: 0 }

const showShot = (collection: HomeCollection): void => {
  const index = shots.value.findIndex((image) => image.src === collection.image.src)
  const shot = building.value?.querySelector<HTMLElement>(`[data-shot="${index}"]`)
  if (index < 1 || !shot || index === shown.value) return
  shown.value = index
  layer.value += 1
  gsap.set(shot, { zIndex: layer.value })
  if (prefersReducedMotion()) {
    gsap.set(shot, { autoAlpha: 1 })
    return
  }
  gsap.fromTo(shot, { autoAlpha: 0 }, { autoAlpha: 1, duration: SHOT_FADE_DURATION, ease: 'custom.out', overwrite: true })
  gsap.fromTo(shot.firstElementChild, { scale: SHOT_START_SCALE }, { scale: 1, duration: MOTION.durL, ease: 'custom.out', overwrite: true })
}

const updateDrift = (): void => {
  if (!list.value || !stage.value) return
  const words = [...stage.value.querySelectorAll<HTMLElement>(DRIFT_SELECTOR)]
  if (prefersReducedMotion()) {
    words.forEach((word) => { word.style.transform = '' })
    return
  }
  const rect = list.value.getBoundingClientRect()
  if (!isDriftVisible(rect)) return
  if (applyDrift(words, rect, drift)) requestAnimationFrame(updateDrift)
}

useScrollFrame(updateDrift)
</script>

<template>
  <section :id="props.id" data-tone="light" class="section">
    <div class="seg-pad head">
      <UiSectionMeta />
      <UiTitle as="h2" :script="props.block.title.script" :text="props.block.title.text" />
    </div>
    <div ref="stage" class="seg-pad stage">
      <div ref="building" class="building">
        <CommonPhoto
          v-for="(image, index) in shots"
          :key="image.src"
          :reveal="index === 0"
          :parallax="false"
          :image="image"
          :sizes="SHOT_SIZES"
          :class="['shot', { alt: index > 0 }]"
          :data-shot="index"
          :aria-hidden="index > 0 || undefined"
        />
      </div>
      <ul ref="list" class="list">
        <li v-for="(collection, index) in props.collections" :key="collection.slug">
          <NuxtLink
            :to="`/projects?collection=${collection.slug}`"
            class="link"
            @pointerenter="showShot(collection)"
            @focus="showShot(collection)"
          >
            <span :data-drift="index" class="word">
              {{ collection.label }}<sup class="t-label count">{{ padTwo(collection.count) }}</sup>
            </span>
          </NuxtLink>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.section{background:var(--c-white);overflow:hidden;padding-block:var(--s-sec)}
@media (min-width:1024px){.section{clip-path:inset(0 0 0 -1px)}}
.head{display:grid;gap:var(--s-head)}
.stage{margin-top:var(--s-head);padding-block:3.5rem;position:relative}
@media (max-width:1023px){.stage{padding-block:0 2rem}}
.building{bottom:-3rem;position:absolute;top:-3rem;--col:calc(8.33333% - var(--seg-pad)*2/12 - var(--seg-gap)*11/12);isolation:isolate;overflow:hidden;right:calc(var(--seg-pad) + var(--col) + var(--seg-gap));width:calc(var(--col)*4 + var(--seg-gap)*3)}
@media (max-width:1023px){.building{inset:auto;position:relative;--col:calc(25% - var(--seg-gap)*3/4);aspect-ratio:3/4;margin-left:auto;width:calc(var(--col)*3 + var(--seg-gap)*2)}}
.shot{inset:0;overflow:hidden;position:absolute}
.alt{opacity:0;visibility:hidden}
.list{display:grid;mix-blend-mode:exclusion;position:relative}
@media (max-width:1023px){.list{margin-top:-4.5rem}}
.link{color:#faf2d0;display:inline-block;padding-block:.375rem;transition:opacity var(--dur-s) var(--custom-ease-out)}
@media (max-width:1023px){.link{padding-block:.25rem}}
@media (prefers-reduced-motion:reduce){.link{transition:none}}
.word{display:inline-block;font:400 var(--t-word)/1.05 var(--font-display);letter-spacing:.06em;text-transform:uppercase;will-change:transform}
@media (min-width:1024px){.word{white-space:nowrap}}
.count{color:inherit;margin-left:.5em;opacity:.9;vertical-align:top}
@media (min-width:1024px)and (hover:hover){.list:hover .link{opacity:.35}}
.link:focus-visible,.list .link:hover{opacity:1}
.link:focus-visible{outline:1px solid currentColor;outline-offset:.25rem}
</style>
