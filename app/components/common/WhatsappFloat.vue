<script setup lang="ts">
const WHATSAPP_ROUTE_PATTERN = /^\/projects\/./

const site = useSite()
const route = useRoute()
const visible = computed<boolean>(() => route.path === '/' || WHATSAPP_ROUTE_PATTERN.test(route.path))
</script>

<template>
  <a
    v-if="visible"
    :href="site.contacts.whatsapp"
    class="wa"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="WhatsApp"
  >
    <IconContact kind="whatsapp" />
  </a>
</template>

<style scoped>
.wa {
    animation: wa-in var(--dur-l) var(--custom-ease-out) 1s backwards;
    background: var(--c-navy);
    border-radius: 50%;
    bottom: 4.5rem;
    box-shadow:
        0 0 0 1px #ffffff40,
        0 6px 20px #03081e4d;
    color: var(--c-white);
    display: grid;
    height: 3rem;
    place-items: center;
    position: fixed;
    right: var(--seg-pad);
    width: 3rem;
    z-index: var(--z-nav);
}
@media (min-width: 1024px) {
    .wa {
        display: none;
    }
}
@media (prefers-reduced-motion: reduce) {
    .wa {
        animation: none;
    }
}
.wa svg {
    height: 0.9625rem;
    width: 0.9625rem;
}
body[data-menu="open"] .wa {
    opacity: 0;
    pointer-events: none;
}
@keyframes wa-in {
    0% {
        opacity: 0;
        translate: 0 1rem;
    }
}
</style>
