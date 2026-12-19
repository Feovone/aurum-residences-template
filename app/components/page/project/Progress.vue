<script setup lang="ts">
import type { ProjectProgress } from '#shared/types/project'

const props = defineProps<{ progress: ProjectProgress }>()

const STAGE_STATE = { done: 'done', now: 'now', next: 'next' } as const

const stateFor = (index: number): string => {
  if (index < props.progress.now) return STAGE_STATE.done
  return index === props.progress.now ? STAGE_STATE.now : STAGE_STATE.next
}
</script>

<template>
  <section id="progress" data-tone="light" class="section">
    <div class="seg-pad">
      <UiSectionMeta />
      <div class="grid top">
        <div class="head">
          <UiTitle :script="progress.title.script" :text="progress.title.text" />
          <p class="t-p text" data-scroll-reveal-type="p">{{ progress.text }}</p>
        </div>
      </div>
      <ol class="stages" :style="{ '--n': progress.stages.length }">
        <li
          v-for="(stage, index) in progress.stages"
          :key="stage.label"
          class="stage"
          :data-state="stateFor(index)"
          :aria-current="index === progress.now ? 'step' : undefined"
        >
          <span class="track" aria-hidden="true"><span class="fill" /></span>
          <span class="tick" aria-hidden="true" />
          <p class="t-metadata date">
            {{ stage.date }}
            <span v-if="index === progress.now" class="t-label now">Now</span>
          </p>
          <h3 class="t-h4 label">{{ stage.label }}</h3>
          <p class="t-p note">{{ stage.text }}</p>
        </li>
      </ol>
    </div>
  </section>
</template>

<style scoped>
.section{background:var(--c-white);padding-bottom:var(--s-sec)}
.top{padding-top:var(--s-head)}
.head{display:grid;gap:2rem;grid-column:1/6}
@media (max-width:1023px){.head{grid-column:1/-1}}
.text{max-width:44ch}
.stages{--pad:2rem;--row-gap:2.5rem;display:grid;margin-top:5rem;row-gap:0}
@media (min-width:1024px){.stages{-moz-column-gap:var(--seg-gap);column-gap:var(--seg-gap);grid-template-columns:repeat(var(--n),minmax(0,1fr))}}
@media (max-width:1023px){.stages{margin-top:4rem;row-gap:var(--row-gap)}}
.stage{align-content:start;display:grid;gap:.5rem;padding-left:var(--pad);position:relative}
@media (min-width:1024px){.stage{padding:3rem 0 0}}
.track{background:var(--line);bottom:auto;left:0;position:absolute;top:0;width:auto}
@media (min-width:1024px){.track{height:1px;right:calc(var(--seg-gap)*-1)}}
@media (max-width:1023px){.track{bottom:calc(var(--row-gap)*-1);left:0;top:0;width:1px}}
.stage:last-child .track{bottom:auto}
@media (min-width:1024px){.stage:last-child .track{right:0}}
@media (max-width:1023px){.stage:last-child .track{bottom:0}}
.fill{background:var(--c-navy);inset:-.5px auto auto 0;position:absolute;scale:0 1;transform-origin:left;transition:scale var(--dur-l) var(--custom-ease-out) .4s;width:100%}
@media (min-width:1024px){.fill{height:2px}}
@media (max-width:1023px){.fill{inset:0 auto 0 -.5px;scale:1 0;transform-origin:top;width:2px}}
.stage[data-state=done] .fill{scale:1 1}
.tick{background:var(--line);height:1rem;left:0;position:absolute;top:-.5rem;width:1px}
@media (max-width:1023px){.tick{height:1px;top:.55em;width:1rem}}
.stage:not([data-state=next]) .tick{background:var(--c-navy)}
.date{align-items:baseline;color:var(--fg);display:flex;gap:1rem}
.now{background:var(--c-row-hover);color:var(--c-navy);padding:.125rem .5rem .125rem calc(.5rem + .15em)}
.label{margin-top:.5rem}
.note{max-width:32ch}
.note,.stage[data-state=next] .date,.stage[data-state=next] .label{color:var(--muted)}

</style>
