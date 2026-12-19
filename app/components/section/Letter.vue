<script setup lang="ts">
import type { Image, ScriptTitle } from '#shared/types/common'

const bgUrl = `url(${usePublicUrl().asset('/images/bg-white-palm-left.webp')})`

interface LetterBlock {
  title: ScriptTitle
  paragraphs: string[]
  name: string
  role: string
  image?: Image
}

interface Props {
  block: LetterBlock
  id?: string
}

const props = withDefaults(defineProps<Props>(), { id: undefined })

const IMAGE_SIZES = '(min-width: 1024px) 40vw, 100vw'
</script>

<template>
  <section :id="props.id" data-tone="light" class="section">
    <div class="bg" data-parallax-w aria-hidden="true"><div class="bg-img" data-parallax-img /></div>
    <div class="seg-pad">
      <UiSectionMeta />
      <div class="body">
        <CommonPhoto v-if="props.block.image" reveal :image="props.block.image" :sizes="IMAGE_SIZES" class="photo" />
        <div :class="['txt', { solo: !props.block.image }]">
          <div class="head">
            <div class="emblem"><IconEmblem /></div>
            <div class="head-title">
              <UiTitle :script="props.block.title.script" :text="props.block.title.text" />
              <p class="t-caption sign" data-scroll-reveal-type="p">
                Sincerely, {{ props.block.name }} · {{ props.block.role }}
              </p>
            </div>
          </div>
          <div class="letter">
            <p v-for="paragraph in props.block.paragraphs" :key="paragraph" class="t-p-l" data-scroll-reveal-type="p">
              {{ paragraph }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.bg[data-parallax-w]{inset:0;pointer-events:none;position:absolute;z-index:-1}
.bg-img{background:v-bind(bgUrl) 0 0/cover no-repeat}
.section{background:var(--c-white);border-bottom:1px solid var(--line);isolation:isolate;padding-bottom:calc(var(--s-sec)*1.5);position:relative}
.body{display:grid;padding-top:var(--s-head);row-gap:3rem}
@media (min-width:1024px){.body{-moz-column-gap:var(--seg-gap);column-gap:var(--seg-gap);grid-template-columns:repeat(12,minmax(0,1fr))}}
.body > :deep(*){grid-column:1/-1}
.photo{aspect-ratio:4/5}
@media (min-width:1024px){.photo{grid-column:1/6}}
.txt{align-content:start;display:grid;gap:2.5rem}
@media (min-width:1024px){.txt{align-self:center;grid-column:7/-1}}
.head,.head-title{align-content:start;display:grid;gap:2.5rem}
.emblem{color:var(--fg);width:2rem}
.emblem svg{display:block;height:auto;width:100%}
.sign{color:var(--muted);margin-top:-1rem}
.letter{color:var(--fg);display:grid;gap:1.2em;-webkit-hyphens:auto;hyphens:auto;max-width:56ch;text-align:justify}
@media (min-width:1024px){.txt.solo{align-self:start;-moz-column-gap:var(--seg-gap);column-gap:var(--seg-gap);grid-column:1/-1;grid-template-columns:subgrid}}
@media (min-width:1024px){.solo .head{display:contents}}
@media (min-width:1024px){.solo .emblem{grid-column:1/span 6;grid-row:1}}
@media (min-width:1024px){.solo .head-title{grid-column:1/span 6;grid-row:2}}
@media (min-width:1024px){.solo .letter{grid-column:7/-1;grid-row:2;max-width:none}}
</style>
