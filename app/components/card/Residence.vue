<script setup lang="ts">
import type { ResidenceSummary } from '#shared/types/common'

const PLAN_SIZES = '(min-width: 1024px) 25vw, 100vw'

interface Props {
  card: ResidenceSummary
  index?: number
  showProject?: boolean
}

interface ResidenceRow {
  label: string
  value: string | undefined
}

const props = withDefaults(defineProps<Props>(), { index: undefined, showProject: true })

const rows = computed<ResidenceRow[]>(() =>
  [
    { label: 'Interior', value: formatSqft(props.card.suiteSqft) },
    { label: 'Terrace', value: props.card.balconySqft ? formatSqft(props.card.balconySqft) : undefined },
    { label: 'Levels', value: props.card.levels },
  ].filter((row) => !!row.value))

const srcset = computed<string | undefined>(() =>
  props.card.plan?.sources?.map((source) => `${source.url} ${source.width}w`).join(', '))
</script>

<template>
  <li>
    <NuxtLink :to="`/projects/${card.project}/residences/${card.code}`" class="link">
      <span class="frame">
        <img
          v-if="card.plan"
          class="plan"
          :src="card.plan.src"
          :srcset="srcset"
          :sizes="PLAN_SIZES"
          :alt="card.plan.alt"
          loading="lazy"
          decoding="async"
        >
        <span v-else class="t-caption none" data-scroll-reveal-type="p">Plan on request</span>
      </span>
      <span class="t-label type" data-scroll-reveal-type="p">{{ card.type }}</span>
      <span class="t-h4 name" data-scroll-reveal-type="h">{{ card.name }}</span>
      <span v-if="showProject" class="t-label" data-scroll-reveal-type="p">{{ card.projectName }}</span>
      <dl class="rows">
        <div v-for="row in rows" :key="row.label" class="row">
          <dt class="t-label" data-scroll-reveal-type="p">{{ row.label }}</dt>
          <dd class="t-metadata" data-scroll-reveal-type="p">{{ row.value }}</dd>
        </div>
      </dl>
    </NuxtLink>
  </li>
</template>

<style scoped>
.link {
    color: inherit;
    display: grid;
    text-decoration: none;
}
.frame {
    aspect-ratio: 4/3;
    background: var(--c-white);
    border: 1px solid var(--line);
    display: grid;
    margin-bottom: 1.5rem;
    min-height: 0;
    min-width: 0;
    overflow: hidden;
    place-items: center;
    position: relative;
}
@media (max-width: 1023px) {
    .frame {
        margin-bottom: 1.2rem;
    }
}
.plan {
    height: 100%;
    inset: 0;
    -o-object-fit: contain;
    object-fit: contain;
    padding: 1.5rem;
    position: absolute;
    transition: scale var(--dur-s) var(--custom-ease-out);
    width: 100%;
}
.none {
    color: var(--faint);
}
.type {
    color: var(--muted);
    margin-bottom: 0.75rem;
}
.name {
    margin-bottom: 0.5rem;
    transition: color var(--dur-s) var(--custom-ease-out);
}
@media (min-width: 1024px) and (hover: hover) {
    .link:hover .name {
        color: var(--muted);
    }
}
@media (min-width: 1024px) and (hover: hover) {
    .link:hover .plan {
        scale: 1.03;
    }
}
.link:focus-visible {
    outline: 1px solid var(--fg);
    outline-offset: 0.25rem;
}
.rows {
    margin-top: 1.5rem;
}
@media (max-width: 1023px) {
    .rows {
        margin-top: 1.2rem;
    }
}
.row {
    align-items: baseline;
    border-top: 1px solid var(--line);
    display: flex;
    gap: 1rem;
    justify-content: space-between;
    padding: 0.75rem 0;
}
.row:last-child {
    border-bottom: 1px solid var(--line);
}
</style>
