<script setup lang="ts">
import type { Image } from '#shared/types/common'

const HOVER_TARGET = 'img'
const REVEAL_IMAGE = 'image'

interface Props {
  image: Image
  sizes?: string
  parallax?: boolean
  zoom?: boolean
  hover?: boolean
  priority?: boolean
  reveal?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  sizes: undefined,
  parallax: true,
  zoom: false,
  hover: false,
  priority: false,
  reveal: false,
})
const emit = defineEmits<{ load: [] }>()

const imgRef = ref<HTMLImageElement | null>(null)
const measuredSizes = usePhotoSizes(imgRef, () => ({ image: props.image, zoom: props.zoom, hover: props.hover }))

const imgAttrs = computed(() => ({
  src: props.image.src,
  srcset: props.image.sources?.map((source) => `${source.url} ${source.width}w`).join(', '),
  sizes: measuredSizes.value ?? props.sizes,
  alt: props.image.alt,
  width: props.image.width,
  height: props.image.height,
  loading: props.priority ? 'eager' as const : 'lazy' as const,
  fetchpriority: props.priority ? 'high' as const : undefined,
  decoding: 'async' as const,
}))
const hoverAttr = computed<string | undefined>(() => (props.hover ? HOVER_TARGET : undefined))

const onLoad = (): void => emit('load')
onMounted(() => {
  if (imgRef.value?.complete) emit('load')
})
</script>

<template>
  <span
    class="photo-frame"
    :class="{ zoom, 'hover-zoom': hover }"
    data-photo
    :data-scroll-reveal-type="reveal ? REVEAL_IMAGE : undefined"
  >
    <span v-if="parallax" class="inner" data-parallax-w :hover="hoverAttr">
      <span v-if="$slots.layer" class="layer" data-parallax-img>
        <img ref="imgRef" class="img fill" v-bind="imgAttrs" @load="onLoad">
        <slot name="layer" />
      </span>
      <img v-else ref="imgRef" class="img" data-parallax-img v-bind="imgAttrs" @load="onLoad">
    </span>
    <img v-else ref="imgRef" class="img still" :hover="hoverAttr" v-bind="imgAttrs" @load="onLoad">
    <slot />
  </span>
</template>

<style scoped>
:where(.photo-frame) {
    background: var(--c-navy);
    min-height: 0;
    min-width: 0;
    overflow: hidden;
    position: relative;
}
.photo-frame {
    display: block;
}
.hover-zoom {
    overflow: hidden;
}
.inner[data-parallax-w] {
    inset: 0;
    position: absolute;
}
.img {
    -o-object-fit: cover;
    object-fit: cover;
    transition: scale var(--dur-m) var(--custom-ease-out);
}
.img,
.layer {
    display: block;
}
.layer {
    position: relative;
}
.fill,
.still {
    height: 100%;
    inset: 0;
    position: absolute;
    width: 100%;
}
@media (min-width: 1024px) and (hover: hover) {
    .zoom:hover .img {
        scale: 1.2;
        transition-duration: var(--dur-l);
    }
}
</style>
