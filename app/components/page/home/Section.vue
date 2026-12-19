<script setup lang="ts">
import type { LinkItem, ScriptTitle } from '#shared/types/common'

type SectionTone = 'white' | 'mist'

interface Props {
  id?: string
  title: ScriptTitle
  more: LinkItem
  tone?: SectionTone
}

const props = withDefaults(defineProps<Props>(), { id: undefined, tone: 'white' })

const MIST_TONE: SectionTone = 'mist'
</script>

<template>
  <section :id="props.id" data-tone="light" :class="['section', { mist: props.tone === MIST_TONE }]">
    <div class="seg-pad">
      <UiSectionMeta />
      <div class="head">
        <UiTitle as="h2" :script="props.title.script" :text="props.title.text" />
        <div class="actions" data-scroll-reveal-type="ctn">
          <ButtonAction :href="props.more.href">{{ props.more.label }}</ButtonAction>
          <slot name="actions" />
        </div>
      </div>
    </div>
    <slot />
  </section>
</template>

<style scoped>
.section{padding-bottom:var(--s-sec)}
.mist,.section{background:var(--c-white)}
.head{display:grid;gap:2rem;justify-items:start;padding-bottom:4rem;padding-top:var(--s-head)}
@media (min-width:1024px){.head{align-items:end;grid-template-columns:1fr auto}}
@media (max-width:1023px){.head{padding-bottom:var(--seg-pad)}}
.actions{align-items:center;display:flex;gap:.5rem}
@media (max-width:1023px){.actions{justify-content:space-between;justify-self:stretch}}
</style>
