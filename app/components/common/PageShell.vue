<script setup lang="ts">
import type { LinkItem } from '#shared/types/common'
import type { DockSection } from '#shared/types/dock'

interface Props {
  sections?: DockSection[]
  headerCta: LinkItem
  headerTone?: string
  disclaimer?: string
  dockCta?: LinkItem
}

withDefaults(defineProps<Props>(), {
  sections: () => [],
  headerTone: undefined,
  disclaimer: undefined,
  dockCta: undefined,
})

const site = useSite()
</script>

<template>
  <div class="page">
    <a href="#main" class="skip">Skip to content</a>
    <CommonHeader :cta="headerCta" :tone="headerTone" />
    <CommonMenu :cta="headerCta" />
    <main id="main" tabindex="-1" class="main"><slot /></main>
    <CommonSectionDock v-if="sections.length > 0" :sections="sections" :cta="dockCta" />
    <CommonWhatsappFloat />
    <CommonFooter :disclaimer="disclaimer ?? site.legal.disclaimer" />
  </div>
</template>

<style scoped>
.skip {
    background: var(--c-navy);
    color: var(--c-white);
    font: 500 var(--t-label)/1.2 var(--font-display);
    left: 0.5rem;
    letter-spacing: 0.3em;
    padding: 0.75rem 1.25rem;
    position: fixed;
    text-transform: uppercase;
    top: 0.5rem;
    transition: translate var(--dur-s) var(--custom-ease-out);
    translate: 0 -200%;
    z-index: calc(var(--z-lightbox) + 2);
}
.skip:focus-visible {
    outline: 1px solid var(--c-white);
    outline-offset: -0.25rem;
    translate: 0 0;
}
@media (hover: none) and (pointer: coarse) {
    .skip:focus-visible {
        translate: 0 -200%;
    }
}
.main:focus {
    outline: 0;
}
@media (max-width: 1023px) {
    .main > :slotted(section[id]:not(:first-child)) {
        scroll-margin-top: var(--header-h);
    }
}
</style>
