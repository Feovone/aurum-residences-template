<script setup lang="ts">
import type { LinkItem } from '#shared/types/common'

const CTA_LABEL = 'Talk to a concierge'
const CONTACT_PATH = '/contact'
const HASH_PREFIX = '#'
const WHATSAPP_ROUTE_PATTERN = /^\/projects\/./

interface Props {
  cta: LinkItem
  tone?: string
}

const props = withDefaults(defineProps<Props>(), { tone: 'dark' })

const { isOpen, toggleMenu } = useMenu()
const site = useSite()
const route = useRoute()
const headerRef = ref<HTMLElement | null>(null)

const showWhatsapp = computed<boolean>(() => route.path === '/' || WHATSAPP_ROUTE_PATTERN.test(route.path))
const ctaHref = computed<string>(() => (props.cta.href.startsWith(HASH_PREFIX) ? props.cta.href : CONTACT_PATH))

useHeaderState(headerRef, isOpen)
</script>

<template>
  <header ref="headerRef" class="header" :data-tone="tone">
    <div class="bar">
      <div class="left">
        <button
          id="menu-open-btn"
          type="button"
          class="menu-btn"
          aria-controls="site-menu"
          aria-label="Menu"
          :aria-expanded="isOpen"
          data-haptic="medium"
          @click="toggleMenu"
        >
          <span class="burger" :class="{ crossed: isOpen }" aria-hidden="true"><i /><i /></span>
          <UiRollText text="Menu" />
        </button>
        <span class="divider" aria-hidden="true" />
        <NuxtLink to="/projects" class="nav-link"><UiRollText text="Projects" /></NuxtLink>
      </div>
      <div class="start">
        <ButtonAction :href="ctaHref" icon size="sm" :aria-label="CTA_LABEL">
          <IconContact kind="phone" />
        </ButtonAction>
      </div>
      <NuxtLink class="brand" to="/" aria-label="Aurum Residences, home">
        <IconLockup class="lockup" />
      </NuxtLink>
      <div class="right">
        <ButtonAction
          v-if="showWhatsapp"
          :href="site.contacts.whatsapp"
          icon
          size="sm"
          class="wa wa-d"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp"
        >
          <IconContact kind="whatsapp" />
        </ButtonAction>
        <ButtonAction class="cta" :href="ctaHref" variant="primary" size="sm">{{ CTA_LABEL }}</ButtonAction>
      </div>
    </div>
  </header>
</template>

<style scoped>
.header {
    inset: 0 0 auto;
    position: fixed;
    z-index: var(--z-header);
    --rule: var(--c-w20);
    transition:
        background-color var(--dur-s) var(--custom-ease-out),
        color var(--dur-s) var(--custom-ease-out),
        translate var(--dur-l) var(--custom-ease-out);
}
.header[data-fill="1"] {
    --fg: var(--c-navy);
    --muted: var(--c-n60);
    --line: var(--c-n10);
    --control-line: var(--c-sn10);
    --rule: var(--c-sn10);
    --btn-bg: var(--c-navy);
    --btn-fg: var(--c-white);
    background: var(--c-white);
}
.header[data-tone="light"] {
    --rule: var(--c-sn10);
}
.header[data-hidden="1"] {
    transition:
        background-color var(--dur-s) var(--custom-ease-out),
        color var(--dur-s) var(--custom-ease-out),
        translate var(--dur-m) var(--custom-ease-in-out);
    translate: 0 -100%;
}
.bar {
    background: linear-gradient(var(--rule), var(--rule)) 0 100%/100% 1px no-repeat;
    container-type: inline-size;
    display: grid;
    gap: 1rem;
    grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
    height: var(--header-h);
    padding: 0 var(--seg-pad);
}
.bar,
.left {
    align-items: center;
}
.left {
    display: flex;
    gap: 1.5rem;
    grid-column: 1;
    grid-row: 1;
    justify-content: flex-start;
}
@media (max-width: 1023px) {
    .left {
        grid-column: 3;
        justify-content: flex-end;
    }
}
@media (min-width: 1024px) {
    .left {
        gap: 0;
    }
}
.divider {
    display: none;
}
@media (min-width: 1024px) {
    .divider {
        background: var(--rule);
        display: block;
        flex: none;
        height: 0.75rem;
        margin-inline: calc(1.5rem - var(--t-btn) * 0.4) 1.5rem;
        width: 1px;
    }
}
.menu-btn {
    align-items: center;
    display: flex;
    gap: 1rem;
}
@media (max-width: 1023px) {
    .menu-btn > :deep(.roll-text) {
        display: none;
    }
}
@media (min-width: 1024px) {
    .left .nav-link {
        justify-self: start;
    }
}
@media (max-width: 1023px) {
    .left .nav-link {
        display: none;
    }
}
.start {
    align-items: center;
    display: flex;
    grid-column: 1;
    grid-row: 1;
}
@media (min-width: 1024px) {
    .start {
        display: none;
    }
}
.brand {
    display: block;
    grid-column: 2;
    grid-row: 1;
}
.right {
    align-items: center;
    display: flex;
    justify-content: flex-end;
}
@media (max-width: 1023px) {
    .right {
        display: none;
    }
}
.lockup {
    display: block;
    height: 4.5rem;
    width: auto;
}
@media (max-width: 1023px) {
    .lockup {
        height: 3.25rem;
    }
}
.menu-btn {
    color: var(--fg);
    font: 400 var(--t-btn)/1rem var(--font-display);
    letter-spacing: 0.4em;
    margin-right: 0;
    padding: 0.75rem 0.5rem;
    text-transform: uppercase;
}
@media (min-width: 1024px) {
    .menu-btn {
        margin-left: -0.5rem;
    }
}
@media (max-width: 1023px) {
    .menu-btn {
        margin-right: -0.5rem;
    }
}
.nav-link {
    color: var(--fg);
    font: 400 var(--t-btn)/1rem var(--font-display);
    letter-spacing: 0.4em;
    padding: 0.75rem 0.5rem;
    text-transform: uppercase;
}
@media (max-width: 1023px) {
    .nav-link {
        margin-left: calc(-0.5rem - 0.05em);
    }
}
.burger {
    flex: none;
    height: 1.5rem;
    position: relative;
    width: 2rem;
}
.burger i {
    background: currentColor;
    height: 1px;
    left: 0;
    position: absolute;
    transition:
        rotate var(--dur-s) var(--custom-ease-out),
        scale var(--dur-s) var(--custom-ease-out),
        translate var(--dur-s) var(--custom-ease-out) var(--dur-s);
    width: 100%;
}
.burger i:first-child {
    top: 0.5rem;
}
.burger i:last-child {
    top: 0.9375rem;
}
.burger.crossed i {
    scale: 0.625 1;
    transition:
        translate var(--dur-s) var(--custom-ease-out),
        rotate var(--dur-s) var(--custom-ease-out) var(--dur-s),
        scale var(--dur-s) var(--custom-ease-out) var(--dur-s);
}
.burger.crossed i:first-child {
    rotate: 45deg;
    translate: 0 calc(0.25rem - 0.5px);
}
.burger.crossed i:last-child {
    rotate: -45deg;
    translate: 0 calc(-0.1875rem - 0.5px);
}
.menu-btn:focus-visible,
.nav-link:focus-visible {
    outline: 1px solid currentColor;
    outline-offset: 2px;
}
.wa-d {
    margin-right: 0.5rem;
}
@media (max-width: 1023px) {
    .wa-d {
        display: none;
    }
}
.cta {
    display: inline-flex;
}
@media (max-width: 1023px) {
    .cta {
        display: none;
    }
}
.cta :deep(.btn) {
    font-size: var(--t-btn);
}
</style>
