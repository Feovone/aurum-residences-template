<script setup lang="ts">
import type { ComponentPublicInstance } from 'vue'
import type { ArticleEntry } from '#shared/types/common'

interface Props {
  items: ArticleEntry[]
}

const props = defineProps<Props>()

const RAIL_MIN_ITEMS = 3

const rail = computed(() => props.items.length > RAIL_MIN_ITEMS)
const position = ref(0)
const cells = useTemplateRef<ComponentPublicInstance>('cells')
const railElement = computed<HTMLElement | null>(() => (rail.value ? (cells.value?.$el as HTMLElement | undefined) ?? null : null))
const { next, prev } = useRail(railElement, { onChange: (index: number) => { position.value = index } })

defineExpose({ rail, next, prev })
</script>

<template>
  <div>
    <SectionArticleCells
      ref="cells"
      :items="props.items"
      photos="open"
      bleed="none"
      :reveal="!rail"
      :class="rail ? 'rail' : undefined"
    />
    <span v-if="rail" class="sr-only" aria-live="polite">{{ position + 1 }} / {{ props.items.length }}</span>
  </div>
</template>

<style scoped>
.rail.rail{grid-auto-columns:25%;grid-auto-flow:column;grid-template-columns:none;overflow:hidden;touch-action:pan-y}
@media (max-width:1023px){.rail.rail{grid-auto-columns:75%;grid-template-columns:none}}
</style>
