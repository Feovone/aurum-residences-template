<script setup lang="ts">
import type { ProjectsCollection } from '#shared/types/projects-page'

interface Props {
  open: boolean
  collections: ProjectsCollection[]
  counts: Record<string, number>
  active: string | null
}

const ESCAPE_KEY = 'Escape'
const LIST_ITEM_TAG = 'LI'

const props = defineProps<Props>()
const emit = defineEmits<{ pick: [slug: string | null], close: [] }>()
const { lockScroll } = useScrollLock()
const listRef = useTemplateRef<HTMLUListElement>('listRef')

const onBackdrop = (event: MouseEvent): void => {
  const target = event.target as HTMLElement
  if (target === event.currentTarget || target.tagName === LIST_ITEM_TAG) emit('close')
}

const onKeydown = (event: KeyboardEvent): void => {
  if (event.key === ESCAPE_KEY) emit('close')
}

watch(() => props.open, (open, _previous, onCleanup) => {
  if (!open) return
  lockScroll(true)
  listRef.value?.querySelector('button')?.focus({ preventScroll: true })
  window.addEventListener('keydown', onKeydown)
  onCleanup(() => {
    window.removeEventListener('keydown', onKeydown)
    lockScroll(false)
  })
})
</script>

<template>
  <div
    id="collections"
    role="dialog"
    aria-modal="true"
    aria-label="Collections"
    data-tone="dark"
    :data-open="open ? '' : undefined"
    :inert="!open"
    data-lenis-prevent=""
    class="overlay"
    @click="onBackdrop"
  >
    <p class="sr-only">Collections</p>
    <ul ref="listRef" class="list">
      <li v-for="(collection, index) in collections" :key="collection.slug" class="li" :style="{ '--i': index }">
        <button
          v-if="(counts[collection.slug] ?? 0) > 0"
          type="button"
          class="item"
          :aria-current="active === collection.slug ? 'true' : undefined"
          data-haptic="medium"
          @click="emit('pick', collection.slug)"
        >
          {{ collection.label }} <span class="t-label n">{{ counts[collection.slug] ?? 0 }}</span>
        </button>
        <span v-else class="item soon">{{ collection.label }} <span class="t-label n">Soon</span></span>
      </li>
    </ul>
    <button v-if="active" type="button" class="t-caption all" data-haptic="medium" @click="emit('pick', null)">
      Show all projects
    </button>
  </div>
</template>

<style scoped>
.overlay{background:var(--pinstripe),var(--g-navy);display:grid;grid-template-rows:auto 1fr auto;inset:0;opacity:0;overflow-y:auto;padding:calc(var(--header-h) + 1.5rem) var(--seg-pad) calc(var(--s-control) + 2rem);position:fixed;transition:opacity var(--dur-m) var(--custom-ease-out),translate var(--dur-m) var(--custom-ease-out),visibility 0s linear var(--dur-m);translate:0 4%;visibility:hidden;z-index:var(--z-lightbox)}
.overlay[data-open]{opacity:1;transition:opacity var(--dur-l) var(--custom-ease-out),translate var(--dur-l) var(--custom-ease-out),visibility 0s;translate:0 0;visibility:visible}
.list{align-self:center;display:grid;gap:.25rem;justify-items:end;text-align:right}
.li{opacity:0;transition:opacity var(--dur-s) var(--custom-ease-out),translate var(--dur-s) var(--custom-ease-out);translate:0 1.5rem}
.overlay[data-open] .li{opacity:1;transition-delay:calc(.15s + var(--i)*.08s);transition-duration:var(--dur-l);translate:0 0}
.item{align-items:flex-start;color:var(--fg);display:inline-flex;font:400 var(--t-h1)/1.2 var(--font-display);gap:.75rem;letter-spacing:.16em;padding:0;text-align:right;text-transform:uppercase;transition:color var(--dur-s) var(--custom-ease-out)}
.item[aria-current]{text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:.2em}
.soon{color:var(--faint)}
.n{color:inherit;opacity:.7;padding-top:.6em}
@media (min-width:1024px)and (hover:hover){.list:hover .item:not(:hover){color:var(--faint)}}
.all{color:var(--muted);justify-self:end;margin-top:1.5rem;padding:0}
@media (min-width:1024px)and (hover:hover){.all:hover{color:var(--fg)}}
@media (prefers-reduced-motion:reduce){.li,.overlay{translate:none}}
</style>
