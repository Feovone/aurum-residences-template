<script setup lang="ts">
import type { ProjectCard } from '#shared/types/common'

const PHOTO_SIZES = '(min-width: 1024px) 25vw, 100vw'
const META_SEPARATOR = ' · '

const props = defineProps<{ card: ProjectCard, index?: number }>()

const status = computed<string>(() =>
  [PROJECT_STATUS_LABELS[props.card.status], props.card.kind].filter(Boolean).join(META_SEPARATOR))
const place = computed<string>(() => props.card.place.join(META_SEPARATOR))
</script>

<template>
  <li data-scroll-reveal-type="rise">
    <NuxtLink :to="`/projects/${card.slug}`" class="link hover-card-df">
      <div class="frame">
        <CommonPhoto :image="card.images[0]!" :sizes="PHOTO_SIZES" hover :parallax="false" class="photo" />
        <UiRecommendedBadge v-if="card.recommended" :label="card.recommended" />
      </div>
      <p class="t-label status">{{ status }}</p>
      <h3 class="t-h4 name">{{ card.name }}</h3>
      <p class="t-label place">{{ place }}</p>
      <UiProjectFigures :card="card" :reveal="false" class="figures" />
    </NuxtLink>
  </li>
</template>

<style scoped>
.link {
    color: inherit;
    display: flex;
    flex-direction: column;
    height: 100%;
    text-decoration: none;
}
.frame {
    margin-bottom: 1.25rem;
    position: relative;
}
@media (max-width: 1023px) {
    .frame {
        margin-bottom: 1rem;
    }
}
.photo {
    aspect-ratio: 4/3;
}
.status {
    margin-bottom: 0.625rem;
}
.name {
    margin-bottom: 0.375rem;
    transition: color var(--dur-s) var(--custom-ease-out);
}
@media (min-width: 1024px) and (hover: hover) {
    .link:hover .name {
        color: var(--muted);
    }
}
.place {
    margin-bottom: 1.25rem;
}
@media (max-width: 1023px) {
    .place {
        margin-bottom: 1rem;
    }
}
.figures {
    border-top: 1px solid var(--line);
    margin-top: auto;
    padding-top: 0.75rem;
}
</style>
