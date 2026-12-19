<script setup lang="ts">
import { Plus } from 'lucide-vue-next'
import type { LinkItem, ScriptTitle } from '#shared/types/common'
import type { QuestionAnswer } from '#shared/types/pages'

interface FaqGroup {
  name: string
  items: QuestionAnswer[]
}

interface Props {
  groups: FaqGroup[]
  title?: ScriptTitle
  more?: LinkItem
  id?: string
  nav?: boolean
  wideSide?: boolean
  ruleUp?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  title: undefined,
  more: undefined,
  id: 'faq',
  nav: false,
  wideSide: false,
  ruleUp: false,
})

const FALLBACK_GROUP_SLUG = 'all'
const ANSWER_SELECTOR = '.a'

const slugify = (value: string): string =>
  value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

const keyedGroups = computed(() =>
  props.groups.map((group) => ({ ...group, key: `${props.id}-${slugify(group.name) || FALLBACK_GROUP_SLUG}` })))

const navGroups = computed(() => keyedGroups.value.map((group) => ({ id: group.key, name: group.name })))

const onToggle = (event: Event): void => {
  const details = event.currentTarget as HTMLDetailsElement
  const answer = details.querySelector<HTMLElement>(ANSWER_SELECTOR)
  if (answer) revealElTypes(answer, details.open)
}
</script>

<template>
  <section :id="props.id" data-tone="light" class="section">
    <div :class="['seg layout', { 'wide-side': props.wideSide, 'rule-up': props.ruleUp }]">
      <div class="side">
        <UiSectionMeta />
        <UiTitle v-if="props.title" :script="props.title.script" :text="props.title.text" class="title" />
        <SectionFaqNav v-if="props.nav" :groups="navGroups" />
        <div v-if="props.more" class="more">
          <ButtonAction data-scroll-reveal-type="ctn" :href="props.more.href">{{ props.more.label }}</ButtonAction>
        </div>
      </div>
      <div class="main">
        <div v-for="group in keyedGroups" :id="group.key" :key="group.key" class="group">
          <h2 v-if="group.name" class="t-label name" data-scroll-reveal-type="h">{{ group.name }}</h2>
          <div class="list">
            <div v-for="item in group.items" :key="item.q" class="item">
              <details class="details" :name="props.id" @toggle="onToggle">
                <summary class="q" data-haptic="medium">
                  <span class="t-h4" data-scroll-reveal-type="h">{{ item.q }}</span>
                  <Plus class="icon" aria-hidden="true" />
                </summary>
                <div class="a">
                  <p class="t-p a-text" data-el-type="p">{{ item.a }}</p>
                </div>
              </details>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.section{background:var(--c-white);padding-bottom:var(--s-sec)}
.title{padding-top:var(--s-head)}
.more{display:block}
@media (min-width:1024px){.more{margin-top:2.5rem}}
@media (max-width:1023px){.more{display:block;order:3}}
.main{margin-top:0}
@media (min-width:1024px){.main{border-left:1px solid var(--line);grid-column:4/-1;padding-top:var(--s-lab)}}
@media (max-width:1023px){.main{margin-top:2.4rem;order:2}}
.group+.group{margin-top:5rem}
@media (max-width:1023px){.group+.group{margin-top:4rem}}
.name{color:var(--muted);margin-bottom:1.5rem}
.list{border-bottom:1px solid var(--line)}
.item{--faq-p:0rem;border-top:1px solid var(--line);padding-block:var(--faq-p);transition:padding var(--dur-m) var(--custom-ease)}
@media (min-width:1024px)and (hover:hover){.item:hover{--faq-p:.5rem}}
@media (prefers-reduced-motion:reduce){.item{transition:none}}
.details{interpolate-size:allow-keywords}
.details::details-content{height:0;overflow:clip;transition:height var(--dur-s) var(--custom-ease-out),content-visibility var(--dur-s) var(--custom-ease-out) allow-discrete}
@media (prefers-reduced-motion:reduce){.details::details-content{transition:none}}
.details[open]::details-content{height:auto}
.q{align-items:center;cursor:pointer;display:flex;gap:1.5rem;justify-content:space-between;list-style:none;min-height:5.5rem;padding-block:1.25rem}
@media (max-width:1023px){.q{min-height:4.4rem}}
.q::-webkit-details-marker{display:none}
.q:focus-visible{outline:1px solid var(--fg);outline-offset:-2px}
.icon{height:1.25rem;width:1.25rem}
.icon :deep(path:nth-child(2)){transform-box:fill-box;transform-origin:center;transition:rotate var(--dur-s) var(--custom-ease-out)}
.details[open] .icon :deep(path:nth-child(2)){rotate:90deg}
.a{padding-bottom:2rem}
@media (min-width:1024px){.a{-moz-column-gap:var(--seg-gap);column-gap:var(--seg-gap);display:grid;grid-template-columns:repeat(9,minmax(0,1fr))}}
.a-text{color:var(--muted)}
@media (min-width:1024px){.a-text{grid-column:1/span 6}}
@media (max-width:1023px){.a-text{max-width:64ch}}
.section:has(.more) .main{margin-bottom:0}
@media (max-width:1023px){.section:has(.more) .main{margin-bottom:2.8rem}}
@media (min-width:1024px){.layout{position:relative}}
@media (max-width:1023px){.layout{display:flex;flex-direction:column}}
@media (min-width:1024px){.side{grid-column:1/4;padding-inline:var(--seg-pad);padding-bottom:var(--seg-pad)}}
@media (max-width:1023px){.side{display:contents}}
@media (min-width:1024px){.side :deep(.section-meta+.nav){margin-top:calc(var(--s-head) - var(--t-label)*1.5 - .75rem)}}
@media (min-width:1024px){.wide-side .side{grid-column:1/5}}
@media (min-width:1024px){.wide-side .main{grid-column:5/-1}}
@media (min-width:1024px){.wide-side .a{grid-template-columns:repeat(8,minmax(0,1fr))}}
@media (min-width:1024px){.rule-up .main{position:relative}}
@media (min-width:1024px){.rule-up .main:before{bottom:100%;height:var(--s-sec);left:-1px;pointer-events:none;width:1px}}
@media (min-width:1024px){.layout:after,.rule-up .main:before{background:var(--line);content:"";position:absolute}}
@media (min-width:1024px){.layout:after{bottom:0;height:1px;left:0;right:0}}
@media (min-width:1024px){.group:last-child .list{border-bottom:0}}
@media (min-width:1024px){.group:first-child{padding-top:var(--s-head)}}
.a,.name,.q{padding-inline:var(--seg-pad)}
@media (min-width:1024px){.a,.name,.q{padding-inline:calc(var(--seg-pad) - 1px) var(--seg-pad)}}
@media (max-width:1023px){.more,.title{padding-inline:var(--seg-pad)}}
</style>
