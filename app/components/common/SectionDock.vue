<script setup lang="ts">
import { ChevronDown } from 'lucide-vue-next'
import type { LinkItem } from '#shared/types/common'
import type { DockSection } from '#shared/types/dock'

const ESCAPE_KEY = 'Escape'
const MOUSE_POINTER = 'mouse'
const LINK_SELECTOR = 'a'

const props = defineProps<{ sections: DockSection[], cta?: LinkItem }>()

const { isMember } = useMember()
const visibleSections = computed<DockSection[]>(() =>
  isMember.value ? props.sections : props.sections.filter((section) => !section.gated))

const navRef = ref<HTMLElement | null>(null)
const ctaRef = ref<HTMLElement | null>(null)
const toggleRef = ref<HTMLElement | null>(null)
const listRef = ref<HTMLElement | null>(null)
const rowRef = ref<HTMLElement | null>(null)
const barRef = ref<HTMLElement | null>(null)
const listId = useId()
const activeIndex = ref(-1)
const open = ref(false)

const isAway = computed<boolean>(() => activeIndex.value >= visibleSections.value.length)
const currentIndex = computed<number>(() => Math.min(Math.max(activeIndex.value, 0), visibleSections.value.length - 1))
const currentLabel = computed<string | undefined>(() => visibleSections.value[currentIndex.value]?.label)

const close = (): void => {
  open.value = false
}
const expand = (): void => {
  if (!isAway.value) open.value = true
}

useDockTracking({ sections: visibleSections, activeIndex, barRef, ctaRef, navRef }, (index) => {
  if (index >= visibleSections.value.length && open.value) close()
})
const { indicator, style, measure } = useDockLayout({ open, currentIndex, toggleRef, listRef, rowRef, ctaRef })
useDockOpenMotion(open, currentIndex, toggleRef, rowRef)

const onLeave = (element: Element, done: () => void): void => {
  revealScale(element as HTMLElement, { type: 'leave' }).eventCallback('onComplete', done)
}
const onEnter = (element: Element, done: () => void): void => {
  measure()
  revealScale(element as HTMLElement, { type: 'enter', delay: 0 }).eventCallback('onComplete', done)
}

watch(open, (isOpen, _previous, onCleanup) => {
  if (!isOpen) return
  const onKeydown = (event: KeyboardEvent): void => {
    if (event.key !== ESCAPE_KEY) return
    close()
    toggleRef.value?.focus()
  }
  const onPointerdown = (event: PointerEvent): void => {
    if (!navRef.value?.contains(event.target as Node)) close()
  }
  window.addEventListener('keydown', onKeydown)
  window.addEventListener('pointerdown', onPointerdown)
  onCleanup(() => {
    window.removeEventListener('keydown', onKeydown)
    window.removeEventListener('pointerdown', onPointerdown)
  })
})

const onToggle = (event: MouseEvent): void => {
  if (open.value) {
    close()
    return
  }
  expand()
  if (event.detail === 0) {
    requestAnimationFrame(() => rowRef.value?.querySelectorAll<HTMLElement>(LINK_SELECTOR)[currentIndex.value]?.focus())
  }
}
const onPointerenter = (event: PointerEvent): void => {
  if (event.pointerType === MOUSE_POINTER) expand()
}
const onPointerleave = (event: PointerEvent): void => {
  if (event.pointerType === MOUSE_POINTER) close()
}
const onFocusout = (event: FocusEvent): void => {
  if (!navRef.value?.contains(event.relatedTarget as Node | null)) close()
}
</script>

<template>
  <div class="dock" :style="style">
    <nav
      ref="navRef"
      class="nav"
      aria-label="Sections on this page"
      data-tone="light"
      :data-away="isAway ? '' : undefined"
      :data-open="open ? '' : undefined"
      @pointerenter="onPointerenter"
      @pointerleave="onPointerleave"
      @focusout="onFocusout"
    >
      <button
        ref="toggleRef"
        type="button"
        class="toggle"
        :aria-expanded="open"
        :aria-controls="listId"
        :aria-label="`On this page: ${currentLabel}`"
        :tabindex="isAway ? -1 : undefined"
        data-haptic="medium"
        @click="onToggle"
      >
        <span class="chip">
          <Transition mode="out-in" :css="false" @leave="onLeave" @enter="onEnter">
            <span :key="currentIndex" class="chip-text">{{ currentLabel }}</span>
          </Transition>
          <ChevronDown class="chev" aria-hidden="true" />
        </span>
        <span class="progress" aria-hidden="true"><span ref="barRef" class="progress-bar" /></span>
      </button>
      <div :id="listId" ref="listRef" class="list">
        <div ref="rowRef" class="row">
          <span class="indicator" :style="{ '--y': `${indicator.y}px`, '--h': `${indicator.h}px` }" aria-hidden="true" />
          <a
            v-for="(section, index) in visibleSections"
            :key="section.id"
            :href="`#${section.id}`"
            class="link"
            :aria-current="index === currentIndex ? 'location' : undefined"
            @click="close"
          >
            <UiRollText :text="section.label" class="roll" />
          </a>
        </div>
      </div>
    </nav>
    <a
      v-if="cta"
      ref="ctaRef"
      :href="cta.href"
      class="cta"
      :data-away="isAway ? '' : undefined"
      :tabindex="isAway ? -1 : undefined"
      data-haptic="medium"
    >{{ cta.label }}</a>
  </div>
</template>

<style scoped>
.dock {
    --row: 2.5rem;
    --center: 50vw;
    --dock-shift: calc(var(--cta-w, 0px)/2);
}
.nav {
    --dock-pad: 0.25rem;
    animation: bar-in var(--dur-l) var(--custom-ease-out) 0.8s backwards;
    background: var(--c-ghost-solid);
    border-radius: var(--r-panel);
    bottom: 0.75rem;
    height: var(--dock-h, var(--row));
    left: calc(var(--center) - var(--dock-shift));
    max-width: calc(100vw - var(--seg-pad) * 2 - var(--cta-w, 0px));
    overflow: hidden;
    position: fixed;
    transition:
        width var(--dur-s) var(--custom-ease-out),
        height var(--dur-s) var(--custom-ease-out),
        border-radius var(--dur-s) var(--custom-ease-out),
        opacity var(--dur-m) var(--custom-ease-out),
        translate var(--dur-m) var(--custom-ease-out);
    translate: -50% 0;
    width: var(--dock-w, 0);
    z-index: var(--z-nav);
}
@media (max-width: 1023px) {
    .nav {
        bottom: 0.5rem;
        max-width: calc(100vw - var(--seg-pad) * 2 - var(--cta-w, 0px));
    }
}
.nav[data-open] {
    border-radius: 0.5rem;
}
.nav[data-away],
body[data-menu="open"] .nav {
    opacity: 0;
    pointer-events: none;
    translate: -50% 1.5rem;
}
.toggle {
    bottom: 0;
    left: 50%;
    padding: 0;
    position: absolute;
    transition:
        opacity var(--dur-s) var(--custom-ease-out) var(--dur-s),
        visibility 0s;
    translate: -50% 0;
}
.nav[data-open] .toggle {
    opacity: 0;
    transition: none;
    visibility: hidden;
}
.toggle:focus-visible {
    outline: 1px solid var(--c-navy);
    outline-offset: -2px;
}
.chip {
    align-items: center;
    color: var(--c-navy);
    display: flex;
    font: 500 var(--t-label)/1.2 var(--font-display);
    height: var(--row);
    letter-spacing: 0.3em;
    overflow: hidden;
    padding: 0 1rem;
    text-transform: uppercase;
    white-space: nowrap;
}
.chev {
    height: 0.875rem;
    margin-left: 0.625rem;
    width: 0.875rem;
}
.progress {
    background: var(--c-sn10);
    display: none;
    height: 1px;
    left: 0;
    position: absolute;
    right: 0;
    top: 0;
}
.progress-bar {
    background: var(--c-navy);
    display: block;
    height: 100%;
    transform: scaleX(0);
    transform-origin: left;
}
.chip-text {
    display: block;
    margin-right: -0.3em;
}
.list {
    bottom: 0;
    left: 50%;
    opacity: 0;
    padding: var(--dock-pad);
    position: absolute;
    transition:
        opacity var(--dur-s) var(--custom-ease-out),
        visibility 0s linear var(--dur-s);
    translate: -50% 0;
    visibility: hidden;
}
.nav[data-open] .list {
    opacity: 1;
    transition: none;
    visibility: visible;
}
.row {
    display: flex;
    flex-direction: column;
    min-width: calc(var(--dock-w) - var(--dock-pad) * 2);
    position: relative;
    width: -moz-max-content;
    width: max-content;
}
.indicator {
    background: var(--c-navy);
    border-radius: 0.25rem;
    height: var(--h);
    left: 0;
    pointer-events: none;
    position: absolute;
    right: 0;
    top: 0;
    transition:
        translate var(--dur-s) var(--custom-ease-out),
        height var(--dur-s) var(--custom-ease-out);
    translate: 0 var(--y);
    z-index: 0;
}
.indicator,
.link {
    transform: translateY(var(--lift, 0));
}
.link {
    align-items: center;
    color: var(--c-navy);
    display: flex;
    flex: none;
    font: 500 var(--t-label)/1 var(--font-display);
    height: var(--row);
    justify-content: center;
    letter-spacing: 0.3em;
    padding: 0 1rem;
    position: relative;
    text-transform: uppercase;
    transition:
        color var(--dur-s) var(--custom-ease-out),
        background-color var(--dur-s) var(--custom-ease-out);
    white-space: nowrap;
    z-index: 1;
}
@media (min-width: 1024px) and (hover: hover) {
    .link:not([aria-current]):hover {
        background: var(--c-sn10);
        border-radius: 0.25rem;
    }
}
.link[aria-current] {
    color: var(--c-white);
}
.link:focus-visible {
    border-radius: 0.25rem;
    outline: 1px solid currentColor;
    outline-offset: -0.25rem;
}
.roll {
    display: block;
    line-height: 1.2;
    margin-right: -0.3em;
}
.cta {
    align-items: center;
    animation: cta-in var(--dur-l) var(--custom-ease-out) 0.8s backwards;
    background: var(--c-navy);
    border-radius: var(--r-pill);
    bottom: 0.75rem;
    color: var(--c-white);
    display: flex;
    font: 500 var(--t-label)/1 var(--font-display);
    height: var(--row);
    left: calc(var(--center) - var(--dock-shift) + var(--dock-w, 0px) / 2 + 0.375rem);
    letter-spacing: 0.3em;
    padding: 0 calc(1.25rem - 0.3em) 0 1.25rem;
    position: fixed;
    text-decoration: none;
    text-transform: uppercase;
    transition:
        left var(--dur-s) var(--custom-ease-out),
        background-color var(--dur-s) var(--custom-ease-out),
        color var(--dur-s) var(--custom-ease-out),
        opacity var(--dur-m) var(--custom-ease-out),
        translate var(--dur-m) var(--custom-ease-out);
    white-space: nowrap;
    z-index: var(--z-nav);
}
@media (max-width: 1023px) {
    .cta {
        bottom: 0.5rem;
        padding: 0 calc(1.125rem - 0.3em) 0 1.125rem;
    }
}
@media (min-width: 1024px) and (hover: hover) {
    .cta:hover {
        background: color-mix(in srgb, var(--c-navy) 85%, var(--c-white));
    }
}
.cta:focus-visible {
    outline: 1px solid var(--c-white);
    outline-offset: -0.25rem;
}
.cta[data-on-dark] {
    background: var(--c-white);
    color: var(--c-navy);
}
@media (min-width: 1024px) and (hover: hover) {
    .cta[data-on-dark]:hover {
        background: var(--c-ghost-solid);
    }
}
.cta[data-on-dark]:focus-visible {
    outline-color: var(--c-navy);
}
.cta[data-away],
body[data-menu="open"] .cta {
    opacity: 0;
    pointer-events: none;
    translate: 0 1.5rem;
}
@media (min-width: 1024px) {
    .chip,
    .link {
        padding: 0 1.25rem;
    }
}
@keyframes bar-in {
    0% {
        opacity: 0;
        translate: -50% 1.5rem;
    }
}
@keyframes cta-in {
    0% {
        opacity: 0;
        translate: 0 1.5rem;
    }
}
@media (prefers-reduced-motion: reduce) {
    .indicator,
    .list,
    .nav,
    .toggle {
        transition: none;
    }
}
@media (prefers-reduced-motion: reduce) {
    .cta,
    .nav {
        animation: none;
    }
}
</style>
