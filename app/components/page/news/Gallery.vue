<script setup lang="ts">
import type { Image } from '#shared/types/common'

interface Props {
  images: Image[]
}

const ARROW_PREV = 'ArrowLeft'
const ARROW_NEXT = 'ArrowRight'

const props = defineProps<Props>()
const id = useId()
const selector = `[data-slider="${id}"]`
const slider = useSlider({
  wrapper: selector,
  loop: true,
  showByTrigger: { trigger: selector, start: 'top bottom' },
})
const current = slider.targetIndex

onMounted(() => slider.init())

const step = (direction: number): void => {
  if (props.images.length < 2) return
  if (direction > 0) slider.next()
  else slider.prev()
}

const onKeydown = (event: KeyboardEvent): void => {
  if (event.key === ARROW_PREV) step(-1)
  if (event.key === ARROW_NEXT) step(1)
}
</script>

<template>
  <div
    class="gallery"
    :data-slider="id"
    data-common-slider=""
    role="group"
    aria-roledescription="carousel"
    aria-label="Photos"
    @keydown="onKeydown"
  >
    <div class="gallery-frame">
      <div
        v-for="(image, index) in images"
        :key="image.src"
        class="slide"
        :data-slide-wrapper-idx="index"
        :aria-hidden="index !== current"
      >
        <CommonPhoto
          :image="image"
          sizes="(min-width: 1024px) 50vw, 100vw"
          :parallax="false"
          :data-slide-image-wrapper-idx="index"
        />
      </div>
    </div>
    <div v-if="images.length > 1" class="gallery-bar">
      <p class="t-label" aria-live="polite">{{ current + 1 }} / {{ images.length }}</p>
      <UiArrows label="photo" @prev="step(-1)" @next="step(1)" />
    </div>
  </div>
</template>

<style scoped>
.gallery-frame{aspect-ratio:3/2;isolation:isolate;min-height:0;min-width:0;overflow:hidden;position:relative}
.slide{inset:0;position:absolute}
.slide > :deep(*){height:100%;width:100%}
.gallery-bar{align-items:center;display:flex;justify-content:space-between;margin-top:1rem}
</style>
