<script setup lang="ts">
import type { ResidenceSummary } from '#shared/types/common'
import type { Project } from '#shared/types/project'

const props = defineProps<{ project: Project, residence: ResidenceSummary, more: ResidenceSummary[] }>()

const RAIL_MEDIA = '(max-width: 1023px)'
const ON_REQUEST = /request/i
const PLACE_SEPARATOR = ' · '

const cards = useTemplateRef<HTMLElement>('cards')
useRail(cards, { media: RAIL_MEDIA })

const facts = computed(() => residenceFacts(props.project, props.residence))
const priceFrom = computed(() => props.project.pricing.rows[0]?.value)
const priceCta = computed(() => residencePriceCta(props.project))
const shortName = computed(() => residenceShortName(props.residence))
</script>

<template>
  <section data-tone="light" class="section">
    <nav aria-label="Breadcrumb" class="seg-pad crumb">
      <ol class="t-label" data-scroll-reveal-group="link">
        <li><NuxtLink to="/projects" data-scroll-reveal-type="link">Projects</NuxtLink></li>
        <li>
          <NuxtLink :to="`/projects/${project.slug}`" data-scroll-reveal-type="link">{{ project.name.full }}</NuxtLink>
        </li>
        <li aria-current="page" data-scroll-reveal-type="p">{{ residence.name }}</li>
      </ol>
    </nav>
    <div class="seg-pad layout">
      <div class="frame">
        <CommonPhoto
          v-if="residence.plan"
          reveal
          :image="residence.plan"
          :priority="true"
          sizes="(min-width: 1024px) 55vw, 100vw"
          class="plan"
          :parallax="false"
        />
        <span v-else class="t-caption none" data-scroll-reveal-type="p">Plan on request</span>
      </div>
      <div class="facts">
        <p class="t-label type" data-scroll-reveal-type="p">{{ residence.type }}</p>
        <UiTitle as="h1" script="Residence" :text="shortName" />
        <p class="t-label project" data-scroll-reveal-type="p">
          <NuxtLink :to="`/projects/${project.slug}`">{{ project.name.full }}</NuxtLink>
          {{ PLACE_SEPARATOR + project.name.place.join(PLACE_SEPARATOR) }}
        </p>
        <dl class="rows">
          <div v-for="fact in facts" :key="fact.label" class="row">
            <dt class="t-label" data-scroll-reveal-type="p">{{ fact.label }}</dt>
            <dd class="t-metadata" data-scroll-reveal-type="p">{{ fact.value }}</dd>
          </div>
          <div v-if="priceFrom" class="row">
            <dt class="t-label" data-scroll-reveal-type="p">Prices from</dt>
            <dd class="price">
              <span class="t-metadata" data-scroll-reveal-type="p">{{ priceFrom }}</span>
              <span v-if="!ON_REQUEST.test(priceFrom)" class="t-caption note" data-scroll-reveal-type="p">By floor, on request</span>
            </dd>
          </div>
        </dl>
        <ButtonRow data-scroll-reveal-group="ctn" class="buttons">
          <ButtonAction v-if="priceCta" data-scroll-reveal-type="ctn" :href="priceCta.href" variant="primary">
            {{ priceCta.label }}
          </ButtonAction>
          <ButtonAction data-scroll-reveal-type="ctn" href="#start">
            {{ project.floorPlans.downloadLabel }}
          </ButtonAction>
        </ButtonRow>
      </div>
    </div>
  </section>
  <section v-if="more.length > 0" data-tone="light" class="more" aria-labelledby="more-title">
    <div class="seg-pad">
      <div id="more-title">
        <UiTitle script="More" :text="`in ${project.name.full}`" />
      </div>
      <p class="t-p more-text" data-scroll-reveal-type="p">
        Every plan in the building, with its size and levels. Your concierge has prices by floor.
      </p>
    </div>
    <ul ref="cards" class="seg-pad cards">
      <CardResidence v-for="(card, index) in more" :key="card.code" :card="card" :index="index" :show-project="false" />
    </ul>
  </section>
</template>

<style scoped>
.section{background:var(--c-white);padding-bottom:var(--s-sec);padding-top:calc(var(--header-h) + 1.5rem)}
.crumb ol{color:var(--muted);display:flex;flex-wrap:wrap;gap:.25rem 0}
.crumb li+li:before{color:var(--faint);content:"/";margin:0 .8em}
.crumb a{position:relative;transition:color var(--dur-s) var(--custom-ease-out)}
.crumb a:after{content:"";inset:-.875rem 0;position:absolute}
@media (min-width:1024px)and (hover:hover){.crumb a:hover{color:var(--fg)}}
.crumb [aria-current]{color:var(--fg)}
.layout{display:grid;gap:3rem;margin-top:2.5rem}
@media (min-width:1024px){.layout{align-items:start;-moz-column-gap:var(--seg-gap);column-gap:var(--seg-gap);grid-template-columns:repeat(12,minmax(0,1fr))}}
@media (max-width:1023px){.layout{gap:2.4rem;margin-top:2rem}}
.frame{aspect-ratio:auto;background:var(--c-white);border:1px solid var(--line);display:grid;min-height:0;min-width:0;place-items:center;position:relative}
@media (min-width:1024px){.frame{grid-column:1/span 7;height:min(76 * var(--svh),47.5rem)}}
@media (max-width:1023px){.frame{aspect-ratio:1}}
.plan{inset:0;position:absolute}
.plan :deep(.img){-o-object-fit:contain;object-fit:contain;padding:3rem}
@media (max-width:1023px){.plan :deep(.img){padding:1rem}}
.none{color:var(--faint)}
.facts{align-content:start;display:grid}
@media (min-width:1024px){.facts{grid-column:8/-1;position:sticky;top:calc(var(--header-h) + 1.5rem)}}
.type{margin-bottom:var(--s-lab)}
.project,.type{color:var(--muted)}
.project{margin-top:var(--s-lab)}
.project a{color:var(--fg);text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:.3em}
.rows{margin-top:2.5rem}
@media (max-width:1023px){.rows{margin-top:2rem}}
.row{align-items:baseline;border-top:1px solid var(--line);display:flex;gap:1rem;justify-content:space-between;padding:.75rem 0}
.row:last-child{border-bottom:1px solid var(--line)}
.price{display:grid;gap:.25rem;justify-items:end}
.note{color:var(--muted)}
.buttons{margin-top:2.5rem}
@media (max-width:1023px){.buttons{margin-top:2rem}}
.more{background:var(--c-white);border-top:1px solid var(--line);padding-block:var(--s-sec)}
@media (min-width:1024px){.more{margin-left:0}}
.more-text{color:var(--muted);margin-top:var(--s-lab);max-width:44ch}
.cards{display:grid;gap:3rem var(--seg-pad);grid-auto-columns:auto;grid-auto-flow:row;margin-top:3rem;overflow:hidden;touch-action:pan-y}
@media (min-width:1024px){.cards{-moz-column-gap:var(--seg-gap);column-gap:var(--seg-gap);grid-template-columns:repeat(4,minmax(0,1fr));overflow:visible}}
@media (max-width:1023px){.cards{gap:var(--seg-pad);grid-auto-columns:78%;grid-auto-flow:column;margin-top:2.4rem}}

</style>
