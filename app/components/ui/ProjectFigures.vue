<script setup lang="ts">
import { Clock, KeyRound, Tag } from 'lucide-vue-next'
import type { Component } from 'vue'
import type { ProjectCard } from '#shared/types/common'

const REVEAL_TEXT = 'p'

interface Props {
  card: Pick<ProjectCard, 'priceFrom' | 'deposit' | 'plan'>
  reveal?: boolean
}

interface FigureItem {
  label: string
  value: string
  icon: Component
}

const props = withDefaults(defineProps<Props>(), { reveal: true })

const revealType = computed<string | undefined>(() => (props.reveal ? REVEAL_TEXT : undefined))
const figures = computed<FigureItem[]>(() =>
  [
    { label: 'From', value: props.card.priceFrom, icon: Tag },
    { label: 'Deposit', value: props.card.deposit, icon: KeyRound },
    { label: 'Plan', value: props.card.plan, icon: Clock },
  ].filter((item) => !!item.value))
</script>

<template>
  <dl v-if="figures.length" class="figures">
    <div v-for="item in figures" :key="item.label" class="figure">
      <dt class="t-label label" :data-scroll-reveal-type="revealType">
        <component :is="item.icon" class="icon" aria-hidden="true" /> {{ item.label }}
      </dt>
      <dd class="t-caption value" :data-scroll-reveal-type="revealType">{{ item.value }}</dd>
    </div>
  </dl>
</template>

<style scoped>
.figures {
    display: flex;
    gap: 1rem;
}
.figure {
    display: grid;
    flex: 1 1 auto;
    gap: 0.25rem;
    min-width: 0;
}
.label {
    align-items: center;
    color: var(--muted);
    display: flex;
    gap: 0.375rem;
}
.icon {
    height: 0.75rem;
    width: 0.75rem;
}
.value {
    color: var(--fg);
    overflow-wrap: anywhere;
}
</style>
