<script setup lang="ts">
import { Plus } from 'lucide-vue-next'
import type { ArticleEntry } from '#shared/types/common'

type PhotoMode = 'open' | 'float'
type Bleed = 'both' | 'left' | 'none'

interface Props {
  items: ArticleEntry[]
  photos?: PhotoMode
  reveal?: boolean
  bleed?: Bleed
  perRow?: number
}

const props = withDefaults(defineProps<Props>(), { photos: 'open', reveal: true, bleed: 'both', perRow: 3 })

const OPEN_PHOTOS: PhotoMode = 'open'
const FINE_POINTER_QUERY = '(min-width: 1024px) and (hover: hover) and (pointer: fine)'
const FOLLOW_EASE = 0.12
const MOUSE_POINTER = 'mouse'
const IMAGE_SIZES = '(min-width: 1024px) 280px, 100vw'

const photosOpen = computed(() => props.photos === OPEN_PHOTOS)
const list = useTemplateRef<HTMLUListElement>('list')
const following = ref(false)
const pointer = { x: 0, y: 0 }
const frame = ref(0)
const finePointer = shallowRef<MediaQueryList | null>(null)

const stopFollow = (): void => {
  if (frame.value) cancelAnimationFrame(frame.value)
  frame.value = 0
}

const startFollow = (): void => {
  const el = list.value
  if (!el) return
  const current = { ...pointer }
  const ease = prefersReducedMotion() ? 1 : FOLLOW_EASE
  const step = (): void => {
    current.x += (pointer.x - current.x) * ease
    current.y += (pointer.y - current.y) * ease
    el.style.setProperty('--fx', `${current.x.toFixed(1)}px`)
    el.style.setProperty('--fy', `${current.y.toFixed(1)}px`)
    frame.value = requestAnimationFrame(step)
  }
  step()
}

const onPointerMove = (event: PointerEvent): void => {
  if (photosOpen.value || event.pointerType !== MOUSE_POINTER || !finePointer.value?.matches) return
  pointer.x = event.clientX
  pointer.y = event.clientY
  if (!following.value) following.value = true
}

const onPointerLeave = (): void => {
  following.value = false
}

watch(following, (active) => {
  if (photosOpen.value) return
  if (active) startFollow()
  else stopFollow()
})

onMounted(() => {
  finePointer.value = window.matchMedia(FINE_POINTER_QUERY)
})

onBeforeUnmount(stopFollow)
</script>

<template>
  <ul
    ref="list"
    class="cells"
    :data-photos="photosOpen ? 'open' : undefined"
    :data-bleed="props.bleed"
    :data-per-row="props.perRow"
    @pointermove="onPointerMove"
    @pointerleave="onPointerLeave"
  >
    <li v-for="({ article, category }, index) in props.items" :key="`${article.slug}-${index}`" class="cell">
      <NuxtLink :to="`/news/${article.slug}`" class="link hover-card-df" data-btn-trigger>
        <span :class="photosOpen ? 'top' : 'float'" aria-hidden="true">
          <CommonPhoto :image="article.image" :sizes="IMAGE_SIZES" :hover="photosOpen" :parallax="false" class="photo" />
        </span>
        <span class="t-label cat" data-scroll-reveal-type="p">{{ category }}</span>
        <h3 class="t-h4 title" data-scroll-reveal-type="h">{{ article.title }}</h3>
        <span class="foot">
          <time data-scroll-reveal-type="p" class="t-label date" :datetime="article.date">{{ formatDate(article.date) }}</time>
          <ButtonDefault icon size="sm" class="plus" aria-hidden="true"><Plus /></ButtonDefault>
        </span>
      </NuxtLink>
    </li>
  </ul>
</template>

<style scoped>
.cells{border-bottom:1px solid var(--line);border-top:1px solid var(--line);display:grid}
@media (min-width:1024px){.cells{grid-template-columns:repeat(3,minmax(0,1fr))}}
.cell{border-bottom:1px solid var(--line)}
@media (max-width:1023px){.cell:last-child{border-bottom:0}}
@media (min-width:1024px){.cells:not([data-per-row="4"]) .cell:nth-child(3n+1):nth-last-child(-n+3),.cells:not([data-per-row="4"]) .cell:nth-child(3n+1):nth-last-child(-n+3)~.cell{border-bottom:0}}
.cells[class*=rail] .cell{border-bottom:0}
@media (max-width:1023px){.cells[class*=rail] .cell{box-shadow:inset -1px 0 var(--line)}}
@media (min-width:1024px){.cells[data-per-row="4"] .cell:nth-child(4n+1):nth-last-child(-n+4),.cells[data-per-row="4"] .cell:nth-child(4n+1):nth-last-child(-n+4)~.cell{border-bottom:0}}
.link{display:grid;gap:1rem;padding-block:1.5rem 1.75rem}
@media (min-width:1024px){.link{aspect-ratio:4/5;grid-template-rows:auto 1fr auto;max-height:35rem;padding:1.5rem}}
.float,.top{display:block}
.photo{aspect-ratio:4/5;margin-bottom:.5rem}
@media (min-width:1024px){.photo{margin:0}}
@media (max-width:1023px){.photo{aspect-ratio:3/2}}
.cat,.date{color:var(--muted)}
.title{text-wrap:pretty;transition:color var(--dur-s) var(--custom-ease-out)}
.foot{align-items:center;display:flex;justify-content:space-between}
.plus{flex:none;width:auto}
.link:focus-visible{outline:1px solid var(--fg);outline-offset:.25rem}
@media (min-width:1024px){.cell:not(:nth-child(3n+1)){border-left:1px solid var(--line)}}
@media (min-width:1024px){.cell:nth-child(3n+1) .link{padding-left:0}}
@media (min-width:1024px){.float{clip-path:inset(50% 50% 50% 50%);left:0;pointer-events:none;position:fixed;scale:.9;top:0;transform:translate3d(calc(var(--fx, 0px) + 1.5rem),calc(var(--fy, 0px) - 10.9375rem),0);transition:clip-path var(--dur-m) var(--custom-ease-in),scale var(--dur-m) var(--custom-ease-in);width:17.5rem;z-index:5}}
@media (min-width:1024px){.link:hover .title{color:var(--muted)}}
@media (min-width:1024px)and (min-width:1024px)and (hover:hover){.link:hover .float{clip-path:inset(0 0 0 0);scale:1;transition:clip-path var(--dur-l) var(--custom-ease-out),scale var(--dur-l) var(--custom-ease-out)}}
@media (min-width:1024px){.cells[data-photos=open] .link{aspect-ratio:auto;grid-template-rows:auto auto 1fr auto;height:100%;max-height:none;padding:0 0 1.5rem}}
@media (min-width:1024px){.top .photo{aspect-ratio:auto;height:17.5rem;margin-bottom:.5rem}}
@media (min-width:1024px){.cells[data-photos=open]{margin-inline:calc(var(--seg-pad)*-1)}}
@media (min-width:1024px){.cells[data-photos=open] .link > :deep(:not(.top)){padding-inline:1.5rem}}
@media (min-width:1024px){.cells[data-photos=open] .cell:nth-child(3n+1) .link > :deep(:not(.top)){padding-left:var(--seg-pad)}}
@media (min-width:1024px){.cells[data-photos=open] .cell:nth-child(3n) .link > :deep(:not(.top)){padding-right:var(--seg-pad)}}
@media (min-width:1024px){.cells[data-photos=open] .top .photo{margin-bottom:1rem}}
@media (min-width:1024px){.cells[data-photos=open][class*=rail] .cell:nth-child(n) .link > :deep(:not(.top)){padding-inline:1.5rem}}
@media (min-width:1024px){.cells[data-photos=open] .cell:nth-child(n){border-left:0}}
@media (min-width:1024px){.cells[data-photos=open] .cell:not(:nth-child(3n+1)){box-shadow:inset 1px 0 var(--line)}}
@media (min-width:1024px){.cells[data-photos=open][class*=rail] .cell:nth-child(n){border-right:0;box-shadow:inset -1px 0 var(--line)}}
@media (max-width:1023px){.cells[class*=rail] .link > :deep(:not(.top)){padding-inline:var(--seg-pad)}}
@media (max-width:1023px){.cells[class*=rail] .link{padding-top:0}}
@media (min-width:1024px){.cells[data-bleed=none]{margin-inline:0}}
@media (min-width:1024px){.cells[data-bleed=none] .cell:nth-child(n) .link > :deep(:not(.top)),.cells[data-photos=open][class*=rail][data-bleed=none] .cell:nth-child(n) .link > :deep(:not(.top)){padding-inline:var(--seg-pad)}}
@media (max-width:1023px){.cells[class*=rail][data-bleed=none] .link{padding-inline:0}}
@media (max-width:1023px){.cells[class*=rail][data-bleed=none] .link > :deep(:not(.top)),.cells[data-bleed=none] .link{padding-inline:var(--seg-pad)}}
@media (min-width:1024px){.cells[data-photos=open][data-bleed=left]{margin-right:0}}
@media (min-width:1024px){.cells[data-photos=open][data-bleed=left] .cell:nth-child(3n) .link > :deep(:not(.top)){padding-right:1.5rem}}
@media (min-width:1024px){.cells[data-per-row="4"]{grid-template-columns:repeat(4,minmax(0,1fr))}}
@media (min-width:1024px){.cells[data-per-row="4"] .cell:nth-child(n){border-left:0;box-shadow:inset 1px 0 var(--line)}}
@media (min-width:1024px){.cells[data-per-row="4"] .cell:nth-child(4n+1){box-shadow:none}}
@media (min-width:1024px){.cells[data-per-row="4"] .cell:last-child:not(:nth-child(4n)){box-shadow:inset 1px 0 var(--line),inset -1px 0 var(--line)}}
@media (min-width:1024px){.cells[data-per-row="4"] .cell:last-child:nth-child(4n+1){box-shadow:inset -1px 0 var(--line)}}
</style>
