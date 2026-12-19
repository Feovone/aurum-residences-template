<script setup lang="ts">
import type { LinkItem, ScriptTitle } from '#shared/types/common'
import type { IntroIndexItem } from '#shared/types/pages'

interface Props {
  title: ScriptTitle
  text: string
  meta?: string
  button?: LinkItem
  index?: IntroIndexItem[]
  center?: boolean
}

const props = defineProps<Props>()
const slots = useSlots()

const ROMAN_NUMERALS = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'] as const
</script>

<template>
  <section id="overview" data-tone="dark" class="section">
    <div :class="['seg-grid inner', { center: props.center, 'has-below': slots.default }]">
      <UiTitle as="h1" :script="props.title.script" :text="props.title.text" class="title" />
      <p class="t-p text" data-scroll-reveal-type="p">{{ props.text }}</p>
      <div v-if="props.button" class="button">
        <ButtonAction data-scroll-reveal-type="ctn" :href="props.button.href" variant="primary">
          {{ props.button.label }}
        </ButtonAction>
      </div>
      <p v-if="props.meta" class="t-metadata meta" data-scroll-reveal-type="p">{{ props.meta }}</p>
    </div>
    <div v-if="slots.default" class="below">
      <slot />
    </div>
    <nav v-if="props.index && props.index.length > 0" class="index" aria-label="On this page">
      <ol class="index-list" data-scroll-reveal-group="link">
        <li v-for="(item, position) in props.index" :key="item.id">
          <a :href="`#${item.id}`" class="index-link" data-scroll-reveal-type="link">
            <span class="t-label">{{ ROMAN_NUMERALS[position] }}</span>
            <span class="t-caption">{{ item.label }}</span>
          </a>
        </li>
      </ol>
    </nav>
  </section>
</template>

<style scoped>
.section{background:var(--pinstripe),var(--g-navy)}
.inner{display:grid;padding-bottom:var(--s-sec);padding-top:calc(var(--header-h) + var(--s-sec));row-gap:var(--s-lab)}
@media (min-width:1024px){.inner{align-items:end}}
.title{max-width:14em}
@media (min-width:1024px){.title{grid-column:1/span 8}}
.text{max-width:44ch}
@media (min-width:1024px){.text{grid-column:1/span 5}}
.meta{color:var(--muted)}
@media (min-width:1024px){.meta{grid-column:8/-1;text-align:right}}
.button{justify-self:start}
@media (min-width:1024px){.button{grid-column:1/span 5}}
.center{justify-items:center;text-align:center}
@media (min-width:1024px){.center > :deep(*){grid-column:1/-1}}
.center .button{justify-self:center}
.has-below{padding-bottom:calc(var(--s-sec)/2)}
.index{border-top:1px solid var(--line);margin-left:0}
.index-list{display:grid;flex-wrap:wrap;gap:.5rem 2rem}
@media (min-width:1024px){.index-list{gap:0;grid-template-columns:repeat(12,minmax(0,1fr));padding-block:1.25rem}}
@media (max-width:1023px){.index-list{display:grid;gap:0;grid-template-columns:1fr 1fr;padding:0}}
.index-link{align-items:baseline;color:var(--muted);display:flex;gap:.75rem;padding:.5rem var(--seg-pad);transition:color var(--dur-s) var(--custom-ease-out)}
@media (max-width:1023px){.index-link{align-items:center;min-height:4rem;padding:1rem var(--seg-pad);transition:color var(--dur-s) var(--custom-ease-out),background-color var(--dur-s) var(--custom-ease-out)}}
@media (min-width:1024px)and (hover:hover){.index-link:hover{color:var(--fg)}}
.index-link:focus-visible{outline:1px solid var(--fg);outline-offset:.25rem}
.index-link :deep(.t-label){color:inherit}
@media (min-width:1024px){.index-list>li{grid-column:span 3}}
@media (max-width:1023px){.index-list>li{border-bottom:1px solid var(--line);display:grid}}
@media (max-width:1023px){.index-list>li:nth-child(odd){border-right:1px solid var(--line)}}
@media (max-width:1023px){.index-list>li:nth-last-child(-n+2):nth-child(odd),.index-list>li:nth-last-child(-n+2):nth-child(odd)~li{border-bottom:0}}
@media (max-width:1023px){.index-link:active{background:#ffffff0f}}
</style>
