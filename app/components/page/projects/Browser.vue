<script setup lang="ts">
import { ChevronUp, Columns3, LayoutGrid, Plus } from 'lucide-vue-next'
import type { Component } from 'vue'
import type { ResidenceSummary } from '#shared/types/common'
import type { BrowserCard, ProjectsCollection, ProjectsPromo, ProjectsPromoKey } from '#shared/types/projects-page'
import { ALL, VIEW } from '~/utils/projects/browser'

interface Props {
  title: string
  cards: BrowserCard[]
  residences: ResidenceSummary[]
  collections: ProjectsCollection[]
  promos: Record<ProjectsPromoKey, ProjectsPromo>
}

const VIEW_ICONS: Record<string, Component> = { [VIEW.gallery]: Columns3, [VIEW.grid]: LayoutGrid }
const EMPTY_TEXT = {
  residences: 'No residences match yet. Your concierge has the full list of plans and what is still available.',
  projects: 'No projects match yet. Your concierge can tell you what is about to launch.',
} as const

const props = defineProps<Props>()
const section = useTemplateRef<HTMLElement>('sectionRef')
const plusIn = useTemplateRef<HTMLButtonElement>('plusInRef')
const locRef = useTemplateRef<HTMLElement>('locRef')
const distRef = useTemplateRef<HTMLElement>('distRef')
const valueTextRef = useTemplateRef<HTMLElement>('valueTextRef')
const distTextRef = useTemplateRef<HTMLElement>('distTextRef')

const browser = useProjectsBrowser(props, section)
const { filters, views, isResidences, isEmpty, summary, residenceItems, galleryCards, cards: sortedCards, groups, gridItems } = browser
const { markets, marketOptions, districts, districtOptions, marketLabel, districtLabel, collectionCounts, collectionLabel } = browser
const { overlayOpen, shown, locOpen, distOpen } = useBrowserDock({ section, locRef, distRef })
const marketWidth = useMeasuredWidth(valueTextRef, marketLabel)
const districtWidth = useMeasuredWidth(distTextRef, districtLabel)
const scrollToSection = useScrollToSection()

const scrollToList = (): void => {
  if (section.value) scrollToSection(section.value)
}
const pickMarket = (id: string): void => {
  if (id !== filters.market.value) filters.area.value = null
  filters.market.value = id
  locOpen.value = false
  scrollToList()
}
const pickDistrict = (id: string): void => {
  filters.area.value = id === ALL ? null : id
  distOpen.value = false
  scrollToList()
}
const pickCollection = (slug: string | null): void => {
  filters.collection.value = slug
  overlayOpen.value = false
  scrollToList()
}
const closeOverlay = (): void => {
  overlayOpen.value = false
  plusIn.value?.focus()
}
const flag = (on: boolean): string | undefined => (on ? '' : undefined)
</script>

<template>
  <section id="list" ref="sectionRef" data-tone="light" class="section">
    <h1 class="sr-only">{{ title }}</h1>
    <div aria-live="polite">
      <div v-if="isEmpty" class="seg-pad empty">
        <p class="t-p">{{ isResidences ? EMPTY_TEXT.residences : EMPTY_TEXT.projects }}</p>
        <ButtonAction @click="browser.reset()">{{ isResidences ? 'Show all residences' : 'Show all projects' }}</ButtonAction>
      </div>
      <ul v-else-if="isResidences" class="seg-pad homes">
        <template v-for="item in residenceItems" :key="item.kind === 'promo' ? `promo-${item.i}` : `${item.card.project}-${item.card.code}`">
          <PageProjectsPromoTile v-if="item.kind === 'promo'" v-bind="promos[item.which]" :index="item.i" />
          <CardResidence v-else :card="item.card" :index="item.i" />
        </template>
      </ul>
      <ul v-else-if="filters.view.value === VIEW.gallery" class="gallery">
        <PageProjectsGalleryTile
          v-for="(card, index) in galleryCards"
          :key="`${card.slug}-${index}`"
          :card="card"
          :index="index"
          :repeat="Math.floor(index / sortedCards.length)"
        />
      </ul>
      <template v-else-if="groups">
        <div v-for="group in groups" :key="group.area" class="group">
          <h2 class="seg-pad t-label group-name">{{ group.area }} · {{ group.cards.length }}</h2>
          <ul class="seg-pad cards">
            <CardProject v-for="(card, index) in group.cards" :key="card.slug" :card="card" :index="index" />
          </ul>
        </div>
      </template>
      <ul v-else class="seg-pad cards">
        <template v-for="item in gridItems" :key="item.kind === 'promo' ? `promo-${item.i}` : item.card.slug">
          <PageProjectsPromoTile v-if="item.kind === 'promo'" v-bind="promos[item.which]" :index="item.i" />
          <CardProject v-else :card="item.card" :index="item.i" />
        </template>
      </ul>
    </div>
    <div class="dock" :data-shown="flag(shown || overlayOpen)" :data-open="flag(overlayOpen)" :data-dist="flag(districts.length > 0)">
      <button
        ref="plusInRef"
        type="button"
        class="plus plus-in"
        :data-shown="flag(shown || overlayOpen)"
        :data-open="flag(overlayOpen)"
        :aria-expanded="overlayOpen"
        aria-controls="collections"
        :aria-label="overlayOpen ? 'Close collections' : 'Collections'"
        data-haptic="medium"
        @click="overlayOpen = !overlayOpen"
      >
        <Plus aria-hidden="true" />
        <span class="plus-label">{{ collectionLabel ?? 'Collections' }}</span>
      </button>
      <div v-if="markets.length > 1" ref="locRef" class="dock-loc">
        <button
          type="button"
          class="dock-tab loc-btn"
          :aria-expanded="locOpen"
          aria-controls="dock-locations"
          :tabindex="overlayOpen ? -1 : undefined"
          data-haptic="medium"
          @click="locOpen = !locOpen"
        >
          <span class="loc-key">Location</span>
          <span class="loc-value" :style="marketWidth ? { width: `${marketWidth}px` } : undefined">
            <span :key="marketLabel" ref="valueTextRef" class="loc-value-text">{{ marketLabel }}</span>
          </span>
          <ChevronUp class="loc-chevron" aria-hidden="true" />
        </button>
        <ul v-show="locOpen" id="dock-locations" class="loc-list" role="list">
          <li v-for="option in marketOptions" :key="option.id">
            <button
              type="button"
              class="loc-option"
              :aria-pressed="filters.market.value === option.id"
              data-haptic="medium"
              @click="pickMarket(option.id)"
            >{{ option.label }}</button>
          </li>
        </ul>
      </div>
      <Transition :css="false" @enter="onWidthEnter" @leave="onWidthLeave">
        <div v-if="districts.length > 0" ref="distRef" class="dock-loc dock-dist">
          <button
            type="button"
            class="dock-tab loc-btn"
            :aria-expanded="distOpen"
            aria-controls="dock-districts"
            :tabindex="overlayOpen ? -1 : undefined"
            data-haptic="medium"
            @click="distOpen = !distOpen"
          >
            <span class="loc-key">District</span>
            <span class="loc-value" :style="districtWidth ? { width: `${districtWidth}px` } : undefined">
              <span :key="districtLabel" ref="distTextRef" class="loc-value-text">{{ districtLabel }}</span>
            </span>
            <svg class="loc-chevron" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M3.5 10l4.5-4.5L12.5 10" fill="none" stroke="currentColor" stroke-width="1.5" />
            </svg>
          </button>
          <ul v-show="distOpen" id="dock-districts" class="loc-list" role="list">
            <li v-for="option in districtOptions" :key="option.id">
              <button
                type="button"
                class="loc-option"
                :aria-pressed="(filters.area.value ?? ALL) === option.id"
                data-haptic="medium"
                @click="pickDistrict(option.id)"
              >{{ option.label }}</button>
            </li>
          </ul>
        </div>
      </Transition>
      <span class="dock-rule" aria-hidden="true" />
      <div class="dock-views" role="group" aria-label="View">
        <button
          v-for="view in views"
          :key="view.id"
          type="button"
          class="dock-tab"
          :aria-pressed="filters.view.value === view.id"
          :aria-label="view.label"
          :title="view.label"
          :tabindex="overlayOpen ? -1 : undefined"
          data-haptic="medium"
          @click="filters.view.value = view.id"
        >
          <component :is="VIEW_ICONS[view.id]" aria-hidden="true" />
        </button>
      </div>
      <span class="sr-only" aria-live="polite">{{ summary }}</span>
    </div>
    <PageProjectsCollectionsOverlay
      :open="overlayOpen"
      :collections="collections"
      :counts="collectionCounts"
      :active="filters.collection.value"
      @pick="pickCollection"
      @close="closeOverlay"
    />
  </section>
</template>

<style scoped>
.section{background:var(--c-white);padding-bottom:var(--s-sec);padding-top:var(--header-h)}
.group+.group{margin-top:6rem}
@media (max-width:1023px){.group+.group{margin-top:4.8rem}}
.group-name{color:var(--muted);display:block;padding-top:3rem}
@media (max-width:1023px){.group-name{padding-top:2.4rem}}
.gallery{display:grid;grid-template-columns:repeat(3,minmax(0,1fr))}
@media (max-width:1023px){.gallery{grid-template-columns:minmax(0,1fr)}}
.cards{display:grid;gap:3rem var(--seg-pad);grid-template-columns:repeat(auto-fill,minmax(max(17.5rem,(100% - 3 * var(--seg-pad))/4),1fr));padding-top:3rem}
@media (max-width:1023px){.cards{grid-template-columns:minmax(0,1fr);padding-top:2.4rem}}
.homes{display:grid;gap:3rem var(--seg-gap);grid-template-columns:repeat(4,minmax(0,1fr));padding-top:3rem}
@media (max-width:1023px){.homes{grid-template-columns:minmax(0,1fr);padding-top:2.4rem}}
.empty{display:grid;gap:var(--s-lab);justify-items:start;padding-top:5.5rem}
@media (max-width:1023px){.empty{padding-top:4.4rem}}
.dock{--row:2.5rem}
@media (min-width:1024px){.dock{--row:3rem}}
.dock{align-items:center;background:var(--c-ghost-solid);border-radius:999px;bottom:.75rem;box-shadow:0 .25rem 1.125rem #050d2f1a;color:var(--c-navy);display:flex;font:500 var(--t-label)/1.2 var(--font-display);height:calc(var(--row) + .5rem);left:50vw;letter-spacing:.3em;opacity:0;padding:.25rem;pointer-events:none;position:fixed;text-transform:uppercase;transition:opacity var(--dur-s) var(--custom-ease-out),translate var(--dur-s) var(--custom-ease-out);translate:-50% 1rem;white-space:nowrap;z-index:calc(var(--z-lightbox) + 1)}
@media (max-width:1023px){.dock{bottom:.5rem;left:50vw}}
.dock[data-shown]{opacity:1;pointer-events:auto;translate:-50% 0}
.plus{align-items:center;background:var(--c-navy);border-radius:999px;color:var(--c-white);display:flex;flex:none;gap:.625rem;height:var(--row);justify-content:center;min-width:var(--row);transition:background-color var(--dur-s) var(--custom-ease-out),color var(--dur-s) var(--custom-ease-out),opacity var(--dur-s) var(--custom-ease-out)}
@media (min-width:1024px){.plus{padding:0 calc(1.25rem - .3em) 0 .875rem}}
.plus svg{flex:none;height:1.25rem;transition:rotate var(--dur-s) var(--custom-ease-out);width:1.25rem}
.plus-label{text-box:trim-both cap alphabetic}
@media (max-width:1023px){.plus-label{display:none}}
body[data-menu=open] .dock{opacity:0;pointer-events:none}
.plus[data-open]{background:transparent;box-shadow:inset 0 0 0 1px #ffffff73;color:var(--c-white)}
.dock[data-open]{background:transparent;box-shadow:none}
.plus[data-open] svg{rotate:45deg}
.dock-tab:focus-visible,.loc-option:focus-visible,.plus:focus-visible{outline:1px solid var(--c-navy);outline-offset:-2px}
.dock-loc,.dock-rule,.dock-views{transition:opacity var(--dur-s) var(--custom-ease-out)}
.dock[data-open] :deep(:is(.dock-loc,.dock-views,.dock-rule)){opacity:0;pointer-events:none}
.dock-loc{align-self:stretch;display:flex;margin-left:.25rem;position:relative}
.dock-dist{flex:none}
@media (max-width:1023px){.dock[data-dist]{letter-spacing:.2em}}
.loc-btn{align-items:center;color:var(--c-navy);display:flex;gap:.5rem}
.loc-key{color:var(--c-n40)}
@media (max-width:1023px){.loc-key{display:none}}
.loc-chevron,.loc-value{color:var(--c-navy)}
.loc-value{display:block;overflow:hidden;transition:width var(--dur-s) var(--custom-ease-out)}
.loc-value-text{animation:label-in var(--dur-l) var(--custom-ease-out) both;display:block;width:-moz-max-content;width:max-content}
@keyframes label-in{0%{translate:0 110%}}
.loc-chevron{flex:none;height:.75rem;transition:rotate var(--dur-s) var(--custom-ease-out);width:.75rem}
.loc-btn[aria-expanded=true] .loc-chevron{rotate:180deg}
.loc-list{--pad:.25rem;background:var(--c-ghost-solid);border-radius:var(--r-panel);bottom:calc(100% + .75rem);box-shadow:0 .25rem 1.125rem #050d2f1a;left:50%;list-style:none;margin:0;min-width:100%;padding:var(--pad);position:absolute;translate:-50% 0}
.loc-option{align-items:center;border-radius:calc(var(--r-panel) - var(--pad));color:var(--c-navy);display:flex;font:500 var(--t-label)/1 var(--font-display);height:2.5rem;justify-content:center;letter-spacing:.3em;padding:0 calc(1rem - .3em) 0 1rem;text-transform:uppercase;transition:color var(--dur-s) var(--custom-ease-out),background-color var(--dur-s) var(--custom-ease-out);white-space:nowrap;width:100%}
@media (min-width:1024px)and (hover:hover){.loc-option:not([aria-pressed=true]):hover{background:var(--c-sn10)}}
.loc-option[aria-pressed=true]{background:var(--c-navy);color:var(--c-white)}
.dock-rule{background:var(--c-sn10);flex:none;height:1rem;margin:0 .25rem;width:1px}
.dock-views{align-items:stretch;align-self:stretch;display:flex;gap:.25rem;padding:0 .25rem}
.dock-tab{align-items:center;color:var(--c-n40);display:flex;height:100%;padding:0 .625rem;transition:color var(--dur-s) var(--custom-ease-out)}
@media (max-width:1023px){.dock-tab{padding:0 .5rem}}
.dock-tab svg{height:1.125rem;stroke-width:1.5;width:1.125rem}
@media (min-width:1024px)and (hover:hover){.dock-tab:hover,.dock-tab[aria-pressed=true]{color:var(--c-navy)}}
.dock-tab[aria-pressed=true]{color:var(--c-navy)}
</style>
