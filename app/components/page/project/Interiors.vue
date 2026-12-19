<script setup lang="ts">
import type { ProjectInteriors } from '#shared/types/project'

const props = defineProps<{ interiors: ProjectInteriors }>()
const { title, text, photos } = props.interiors

const FULL_SIZES = '100vw'
const HALF_SIZES = '(min-width: 1024px) 50vw, 100vw'

const isFull = (index: number, total: number): boolean =>
  index % 3 === 2 || (index % 3 === 0 && index === total - 1)
</script>

<template>
  <section id="interiors" data-tone="light" class="section">
    <div class="seg-pad">
      <UiSectionMeta />
      <UiTitle :script="title.script" :text="title.text" class="title" />
      <div v-if="text" class="grid text">
        <p class="t-p para" data-scroll-reveal-type="p">{{ text }}</p>
      </div>
    </div>
    <div v-if="photos.length > 0" class="stack">
      <CommonPhoto
        v-for="(photo, index) in photos"
        :key="`${photo.src}-${index}`"
        :image="photo"
        :class="isFull(index, photos.length) ? 'full' : 'half'"
        :sizes="isFull(index, photos.length) ? FULL_SIZES : HALF_SIZES"
      />
    </div>
  </section>
</template>

<style scoped>
.section{background:var(--c-white);padding-bottom:var(--s-sec)}
.title{padding-top:calc(var(--s-lab)*4/3)}
.text{padding-top:var(--s-lab)}
.para{grid-column:7/span 6;max-width:44ch}
@media (max-width:1023px){.para{grid-column:1/-1}}
.stack{display:grid;gap:var(--seg-gap);grid-template-columns:repeat(2,minmax(0,1fr));margin-top:var(--s-lab);padding:0 var(--seg-pad)}
@media (min-width:1024px){.stack{padding-left:var(--seg-pad)}}
@media (max-width:1023px){.stack{grid-template-columns:minmax(0,1fr)}}
.half{aspect-ratio:4/5}
.full{aspect-ratio:16/9}
@media (min-width:1024px){.full{grid-column:1/-1}}

</style>
