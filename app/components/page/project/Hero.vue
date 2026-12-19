<script setup lang="ts">
import type { Project } from '#shared/types/project'

const props = defineProps<{ project: Project }>()
const { name, hero } = props.project
</script>

<template>
  <section id="overview" data-tone="dark" class="hero">
    <PageProjectHeroPhoto :image="hero.image" />
    <NuxtLink to="/projects" class="t-label back" data-scroll-reveal-type="link">
      <IconChevron dir="left" />
      All projects
    </NuxtLink>
    <div class="seg-pad top">
      <UiScrollCue href="#media" class="scroll" />
      <h1 class="t-h1 title" data-scroll-reveal-type="h">
        <span class="t-script script">{{ name.script }}</span>{{ name.title }}
      </h1>
      <p class="place">
        <span data-scroll-reveal-type="p">{{ name.place[0] }}</span>
        <span aria-hidden="true" data-scroll-reveal-type="p">·</span>
        <span data-scroll-reveal-type="p">{{ name.place[1] }}</span>
      </p>
    </div>
    <div class="seg-pad bottom">
      <span class="rule" data-scroll-reveal-type="line" aria-hidden="true" />
      <div class="low">
        <h2 class="t-h3 statement" data-scroll-reveal-type="h">{{ hero.statement }}</h2>
        <p class="t-p intro" data-scroll-reveal-type="p">{{ hero.intro }}</p>
        <dl v-if="hero.facts.length > 0" class="facts">
          <div v-for="fact in hero.facts" :key="fact.label" class="fact">
            <dt class="t-label" data-scroll-reveal-type="p">{{ fact.label }}</dt>
            <dd data-scroll-reveal-type="p">{{ fact.value }}</dd>
          </div>
        </dl>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero{background:var(--c-navy-fill);display:flex;flex-direction:column;isolation:isolate;min-height:calc(var(--svh)*100 + 57rem);overflow:clip;position:relative}
@media (max-width:1023px){.hero{min-height:calc(var(--svh)*100 + 45.6rem)}}
.hero:after,.hero:before{content:"";left:0;pointer-events:none;position:absolute;right:0;z-index:-1}
.hero:before{background:linear-gradient(0deg,transparent,#000);height:29.5rem;opacity:.4;top:0}
@media (max-width:1023px){.hero:before{height:23.6rem}}
.hero:after{background:linear-gradient(180deg,transparent,#000);bottom:0;height:89rem;opacity:.6}
@media (max-width:1023px){.hero:after{height:71.2rem}}
.back{align-items:center;animation:rise-in var(--dur-l) var(--custom-ease-out) .7s both;color:var(--fg);display:inline-flex;gap:.25rem;left:var(--seg-pad);margin-left:-.375rem;opacity:.8;position:absolute;top:calc(var(--header-h) + 1rem);transition:opacity var(--dur-s) var(--custom-ease-out);z-index:2}
.back svg{height:1rem;width:1rem}
.back:focus-visible{opacity:1}
@media (min-width:1024px)and (hover:hover){.back:hover{opacity:1}}
.back:after{content:"";inset:-.5rem 0;position:absolute}
.top{flex:1;padding-top:15.625rem;position:relative;text-align:center}
@media (min-width:1024px){.top{padding-left:var(--seg-pad);padding-right:var(--seg-pad)}}
@media (max-width:1023px){.top{padding-top:12.5rem}}
.title{margin-right:-.4em;text-wrap:balance}
.title .script{font-size:1.8em;margin-right:calc(.22222em - var(--script-room))}
.place{align-items:center;animation:rise-in var(--dur-l) var(--custom-ease-out) .7s both;display:flex;font:400 .9375rem/1 var(--font-display);gap:1.5rem;justify-content:center;letter-spacing:.6em;margin:calc(var(--s-lab)*1.5) -.6em 0 0;text-transform:uppercase}
@media (max-width:1023px){.place{font:400 .75rem/1 var(--font-display);gap:1.2rem}}
.bottom{position:relative}
.rule{background:var(--line);height:1px;left:0;position:absolute;right:0;top:0}
.low{padding:3rem 0 14.5rem;position:relative}
@media (min-width:1024px){.low{-moz-column-gap:var(--seg-gap);column-gap:var(--seg-gap);display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr))}}
@media (max-width:1023px){.low{padding:2rem 0 6rem}}
@media (min-width:1024px){.low:before{--col:calc(8.33333% - var(--seg-gap)*11/12);background:var(--line);bottom:0;content:"";left:calc((var(--col) + var(--seg-gap))*4 - var(--seg-pad));pointer-events:none;position:absolute;top:0;width:1px}}
.statement{line-height:1.25;margin-bottom:8rem}
@media (min-width:1024px){.statement{grid-column:5/-1;grid-row:1}}
@media (max-width:1023px){.statement{line-height:1.3333333333;margin-bottom:6.4rem}}
.intro{color:var(--fg);letter-spacing:.01em;line-height:1.6}
@media (min-width:1024px){.intro{align-self:start;grid-column:9/span 4;grid-row:2}}
.facts{border-bottom:1px solid var(--line);margin-top:3rem}
@media (min-width:1024px){.facts{align-self:start;grid-column:9/span 4;grid-row:3;margin-right:calc(var(--seg-pad)*-1)}}
@media (max-width:1023px){.facts{margin-top:2.4rem}}
.fact{align-items:baseline;display:flex;flex-wrap:wrap;gap:var(--seg-gap);justify-content:space-between;padding:.875rem 0}
@media (min-width:1024px){.fact{padding-right:var(--seg-pad)}}
@media (max-width:1023px){.fact{padding:.7rem 0}}
.fact+.fact{border-top:1px solid var(--line)}
.fact dt{white-space:nowrap}
.fact dd{font:400 .8125rem/1.5 var(--font-display);letter-spacing:.16em;text-align:right;text-transform:uppercase}
@media (max-width:1023px){.fact dd{font:400 .75rem/1.5 var(--font-display)}}
@media (min-width:1024px){.scroll{left:3.75rem;position:absolute;top:min(100 * var(--svh) - 3rem - 6.0625rem,100% - 2rem - 6.0625rem);z-index:2}}
@keyframes rise-in{0%{opacity:0;translate:0 1rem}}

</style>
