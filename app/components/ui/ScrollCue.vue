<script setup lang="ts">
defineProps<{ href: string }>()

const gradientId = useId()
</script>

<template>
  <a class="scroll-cue" :href="href" aria-label="Scroll to the next section">
    <span data-scroll-reveal-type="link">Scroll</span>
    <svg width="9.28" height="34.56" viewBox="0 0 9.27853 34.5642" fill="none" aria-hidden="true">
      <defs>
        <linearGradient :id="gradientId" x1="4.64" y1="6.86" x2="4.64" y2="33.86" gradientUnits="userSpaceOnUse">
          <stop stop-color="currentColor" stop-opacity="0" />
          <stop offset="1" stop-color="currentColor" />
        </linearGradient>
      </defs>
      <path
        d="M8.92498 29.5714L4.63927 33.8571L0.353553 29.5714M4.63927 33.8571V0"
        :stroke="`url(#${gradientId})`"
        stroke-opacity="0.7"
      />
    </svg>
  </a>
</template>

<style scoped>
.scroll-cue {
    display: flex;
}
@media (min-width: 1024px) {
    .scroll-cue {
        align-items: center;
        color: var(--fg);
        flex-direction: column;
        gap: 0.75rem;
        height: 6.0625rem;
        width: 0.75rem;
    }
}
@media (max-width: 1023px) {
    .scroll-cue {
        display: none;
    }
}
@media (min-width: 1024px) {
    .scroll-cue span {
        flex: none;
        font: 400 0.5625rem/.75rem var(--font-display);
        height: 2.8125rem;
        letter-spacing: 0.4em;
        rotate: 180deg;
        text-transform: uppercase;
        writing-mode: vertical-rl;
    }
}
@media (min-width: 1024px) {
    .scroll-cue svg {
        flex: none;
    }
}
</style>
