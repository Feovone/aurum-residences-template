<script setup lang="ts">
import type { LinkItem } from '#shared/types/common'

const CONTACT_PATH = '/contact'
const HASH_PREFIX = '#'
const HOME_PATH = '/'
const ESCAPE_KEY = 'Escape'

const props = defineProps<{ cta?: LinkItem }>()

const { isOpen, closeMenu } = useMenu()
const site = useSite()
const route = useRoute()
const panelRef = ref<HTMLElement | null>(null)
const closeBtnRef = ref<HTMLElement | null>(null)
const { crossed } = useMenuPanel(panelRef, closeBtnRef, isOpen)

const ctaHref = computed<string>(() => (props.cta?.href.startsWith(HASH_PREFIX) ? props.cta.href : CONTACT_PATH))

const isCurrent = (href: string): boolean => (href === HOME_PATH ? route.path === HOME_PATH : route.path.startsWith(href))

const onPanelClick = (event: MouseEvent): void => {
  const target = event.target as HTMLElement
  if (target === event.currentTarget || target.closest('a')) closeMenu()
}

const onKeydown = (event: KeyboardEvent): void => {
  if (event.key === ESCAPE_KEY && isOpen.value) closeMenu()
}

watch(() => route.path, () => {
  if (isOpen.value) closeMenu()
})
onMounted(() => window.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => window.removeEventListener('keydown', onKeydown))
</script>

<template>
  <div
    id="site-menu"
    ref="panelRef"
    class="panel"
    data-tone="dark"
    data-lenis-prevent
    hidden
    @click="onPanelClick"
  >
    <button
      ref="closeBtnRef"
      type="button"
      class="close"
      aria-label="Close"
      data-haptic="medium"
      @click="closeMenu"
    >
      <span class="burger" :class="{ crossed }" aria-hidden="true"><i /><i /></span>
      <UiRollText text="Close" />
    </button>
    <nav aria-label="Menu" class="nav">
      <ul class="list">
        <li v-for="item in site.nav" :key="item.href">
          <NuxtLink :to="item.href" class="link" :aria-current="isCurrent(item.href) ? 'page' : undefined">
            <UiRollText :text="item.label" class="name" />
          </NuxtLink>
        </li>
      </ul>
    </nav>
    <ButtonAction class="cta" :href="ctaHref" variant="primary">Talk to a concierge</ButtonAction>
    <UiContactLines :reveal="false" class="contacts" :contacts="site.contacts" :social="site.social" />
  </div>
</template>

<style scoped>
.panel {
    background: var(--c-navy-fill);
    display: flex;
    flex-direction: column;
    inset: 0;
    overflow-y: auto;
    overscroll-behavior: contain;
    padding: var(--header-h) var(--seg-pad) 2.5rem;
    position: fixed;
    z-index: var(--z-menu);
}
@media (min-width: 1024px) {
    .panel {
        align-items: end;
        -moz-column-gap: var(--seg-gap);
        column-gap: var(--seg-gap);
        display: grid;
        grid-template-columns: repeat(12, minmax(0, 1fr));
        padding-bottom: 1.5rem;
    }
}
@media (max-width: 1023px) {
    .panel {
        padding: var(--header-h) var(--seg-pad) calc(2rem + env(safe-area-inset-bottom, 0px));
    }
}
.panel[hidden] {
    display: none;
}
.nav {
    margin-block: auto;
    position: relative;
    width: 100%;
    z-index: 1;
}
@media (min-width: 1024px) {
    .nav {
        grid-column: 1 / span 8;
        margin-block: 0;
    }
}
.list {
    display: grid;
    list-style: none;
    margin: 0;
    padding: 0;
}
@media (min-width: 1024px) {
    .list {
        max-width: 40rem;
    }
}
.list li {
    overflow: hidden;
}
.link {
    align-items: baseline;
    color: var(--c-w40);
    display: flex;
    font: 400 1.25rem/1.75rem var(--font-display);
    gap: 1rem;
    letter-spacing: 0.16em;
    padding-block: 1.75rem 3rem;
    text-transform: uppercase;
    transition: color var(--dur-s) var(--custom-ease-out);
    width: 100%;
}
@media (min-width: 1024px) {
    .link {
        font-size: 2.75rem;
        gap: 1.5rem;
        line-height: 1.1;
        padding-block: 0.375rem;
    }
}
@media (max-width: 1023px) {
    .link {
        align-items: center;
        gap: 1rem;
        padding-block: 0.375rem;
    }
}
.link:focus-visible,
.link[aria-current] {
    color: var(--c-white);
}
@media (min-width: 1024px) and (hover: hover) {
    .link:hover {
        color: var(--c-white);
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
.close {
    align-items: center;
    color: var(--c-white);
    display: flex;
    font: 400 var(--t-btn)/1rem var(--font-display);
    gap: 1rem;
    letter-spacing: 0.4em;
    padding: 0.75rem 0.5rem;
    position: absolute;
    right: auto;
    text-transform: uppercase;
    top: calc(var(--header-h) / 2);
    translate: 0 -50%;
    z-index: 2;
}
@media (min-width: 1024px) {
    .close {
        left: calc(var(--seg-pad) - 0.5rem);
    }
}
@media (max-width: 1023px) {
    .close {
        right: calc(var(--seg-pad) - 0.5rem);
    }
}
@media (max-width: 1023px) {
    .close > :deep(.roll-text) {
        display: none;
    }
}
.cta {
    display: none;
}
@media (max-width: 1023px) {
    .cta {
        display: flex;
        margin-top: 2rem;
    }
}
.contacts {
    position: relative;
    z-index: 1;
}
@media (min-width: 1024px) {
    .contacts {
        align-self: end;
        grid-column: 9/-1;
        padding-bottom: 0.875rem;
    }
}
@media (max-width: 1023px) {
    .contacts {
        margin-top: 2rem;
    }
}
@media (min-width: 1024px) {
    .name {
        margin-block: -0.05em;
    }
}
@media (max-width: 1023px) {
    .name {
        margin-block: 0.125rem;
    }
}
</style>
