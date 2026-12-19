<script setup lang="ts">
import type { AmenityItem, ProjectAmenities } from '#shared/types/project'

const props = defineProps<{ amenities: ProjectAmenities }>()

const FEATURED_COUNT = 4
const WIDE_SIZES = '(min-width: 1024px) 55vw, 100vw'
const NARROW_SIZES = '(min-width: 1024px) 20vw, 100vw'

const featured = computed(() => props.amenities.items.filter((item) => !!item.image).slice(0, FEATURED_COUNT))
const rest = computed(() => {
  const picked = new Set<AmenityItem>(featured.value)
  return props.amenities.items.filter((item) => !picked.has(item))
})
const oddCount = computed(() => featured.value.length % 2 === 1)
const isWide = (index: number): boolean => oddCount.value && index === featured.value.length - 1
</script>

<template>
  <section id="amen" data-tone="light" class="section">
    <div class="seg-pad head">
      <UiTitle :script="amenities.title.script" :text="amenities.title.text" />
    </div>
    <div v-if="featured.length > 0" class="cards">
      <template v-for="(item, index) in featured" :key="item.name">
        <div class="img" :class="{ 'wide-img': isWide(index) }">
          <CommonPhoto
            v-if="item.image"
            reveal
            :image="item.image"
            zoom
            class="photo"
            :sizes="isWide(index) ? WIDE_SIZES : NARROW_SIZES"
          />
        </div>
        <div class="txt" :class="{ 'wide-txt': isWide(index) }">
          <div class="in">
            <span class="t-ghost num" aria-hidden="true" data-scroll-reveal-type="script">{{ padTwo(index + 1) }}</span>
            <h3 class="t-h4 title" data-scroll-reveal-type="h">{{ item.name }}</h3>
            <p class="t-p" data-scroll-reveal-type="p">{{ item.text }}</p>
          </div>
        </div>
      </template>
    </div>
    <PageProjectAmenitiesMore v-if="rest.length > 0" :label="amenities.moreLabel" :items="rest" />
  </section>
</template>

<style scoped>
.section{background:var(--c-white)}
.head{padding-bottom:8.125rem;padding-top:var(--s-sec)}
@media (max-width:1023px){.head{padding-bottom:6rem}}
.cards{display:grid}
@media (min-width:1024px){.cards{border-bottom:1px solid var(--line);border-top:1px solid var(--line);grid-auto-rows:28.0729166667vw;grid-template-columns:repeat(12,minmax(0,1fr))}}
.img{aspect-ratio:auto;margin:0;min-height:0;min-width:0}
@media (min-width:1024px){.img{grid-column:span 2;padding:var(--seg-pad);transition:padding var(--dur-m) var(--custom-ease-out)}}
@media (max-width:1023px){.img{aspect-ratio:4/3;margin:0 var(--seg-pad)}}
@media (prefers-reduced-motion:reduce){.img{transition:none}}
.photo{height:100%;width:100%}
.txt{align-items:center;display:flex;justify-content:center}
@media (min-width:1024px){.txt{grid-column:span 4;padding:0 var(--seg-pad)}}
@media (max-width:1023px){.txt{padding:.5rem var(--seg-pad) 3rem}}
.in{padding-top:calc(var(--t-ghost)*.5167);position:relative;width:100%}
@media (min-width:1024px){.in{min-height:calc(var(--t-ghost)*.5167 + 6.25rem)}}
@media (max-width:1023px){.in{padding-top:5.25rem}}
.num{left:-.033em;pointer-events:none;position:absolute;top:0}
.title{color:var(--fg);margin-bottom:.75rem}
.in p,.title{position:relative}
@media (min-width:1024px){.cards > :deep(:nth-child(n+5)){border-top:1px solid var(--line)}}
@media (min-width:1024px){.cards > :deep(:not(:nth-child(4n+1))){border-left:1px solid var(--line)}}
@media (min-width:1024px){.img:hover{padding:0;transition-duration:var(--dur-l)}}
@media (min-width:1024px){.wide-img{grid-column:1/span 8}}
@media (min-width:1024px){.wide-txt{border-left:1px solid var(--line);grid-column:9/span 4}}

</style>
