<script setup lang="ts">
import { Flag } from 'lucide-vue-next'

defineProps<{ label: string }>()
</script>

<template>
  <span class="badge">
    <Flag class="flag" aria-hidden="true" />
    <span class="word">{{ label }}</span>
  </span>
</template>

<style scoped>
.badge {
    align-items: center;
    background: var(--c-white);
    border-radius: var(--r-pill);
    box-shadow: 0 2px 0.625rem #050d2f1f;
    color: var(--c-navy);
    display: inline-flex;
    font: 500 var(--t-label)/1 var(--font-display);
    gap: 0.5rem;
    height: 1.75rem;
    left: 1rem;
    letter-spacing: 0.3em;
    padding: 0 0.875rem 0 0.625rem;
    pointer-events: none;
    position: absolute;
    text-transform: uppercase;
    top: 1rem;
    z-index: 1;
}
@media (max-width: 1023px) {
    .badge {
        left: 0.75rem;
        top: 0.75rem;
    }
}
.flag {
    height: 0.875rem;
    width: 0.875rem;
}
.word {
    margin-right: -0.3em;
}
</style>
