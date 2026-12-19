<script setup lang="ts">
const RING_DEPTHS = [0.04, 0.09, 0.15] as const

const rootRef = ref<HTMLElement | null>(null)
useLostRingsParallax(rootRef, RING_DEPTHS)
</script>

<template>
  <div ref="rootRef" class="rings" aria-hidden="true">
    <span v-for="depth in RING_DEPTHS" :key="depth" class="ring" />
  </div>
</template>

<style scoped>
.rings {
    aspect-ratio: 1;
    left: 50%;
    pointer-events: none;
    top: 50%;
    translate: -50% -50%;
    width: min(28.5rem, 70vw);
}
.ring,
.rings {
    position: absolute;
}
.ring {
    animation: ring-in var(--dur-l) var(--custom-ease-out) both;
    border: 1px solid var(--line);
    border-radius: 50%;
    inset: 0;
    will-change: transform;
}
@media (prefers-reduced-motion: reduce) {
    .ring {
        animation: none;
    }
}
.ring:nth-child(2) {
    animation-delay: 0.12s;
    inset: 6%;
}
.ring:nth-child(3) {
    animation-delay: 0.24s;
    border-color: var(--muted);
    inset: 12%;
}
@keyframes ring-in {
    0% {
        opacity: 0;
        scale: 0.9;
    }
}
</style>
