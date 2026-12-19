<script setup lang="ts">
defineProps<{ title?: string }>()
</script>

<template>
  <svg
    class="icon-emblem"
    viewBox="0 0 32 67"
    fill="currentColor"
    :role="title ? 'img' : undefined"
    :aria-label="title"
    :aria-hidden="title ? undefined : true"
  >
    <ellipse cx="16" cy="33.5" rx="15.4" ry="32.9" fill="none" stroke="currentColor" stroke-width="0.9" />
    <circle cx="16" cy="9.5" r="1.4" />
    <path d="M15.2 16h1.6l8.4 37h-1.7zM16.8 16h-1.6L6.8 53h1.7z" />
    <path d="M15.6 24.5h0.8l4.9 28.5h-0.8zM16.4 24.5h-0.8L10.7 53h0.8z" />
    <path d="M10.6 41h10.8v1.2H10.6z" />
  </svg>
</template>

<style scoped>
.icon-emblem {
    aspect-ratio: 32/67;
    transform: scaleX(1.25);
}
</style>
