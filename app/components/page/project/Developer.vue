<script setup lang="ts">
import type { ProjectDeveloper } from '#shared/types/project'

const props = defineProps<{ developer: ProjectDeveloper }>()
const { title, left, right, facts, legal } = props.developer
</script>

<template>
  <section id="developer" aria-label="Developer" data-tone="dark" class="section">
    <div class="seg-pad">
      <UiSectionMeta />
      <h2 class="t-h2 title" data-scroll-reveal-type="h">
        <span class="t-script">{{ title.script }}</span>{{ title.text }}
      </h2>
      <PageProjectDeveloperFacts :facts="facts" :legal="legal">
        <template #left>
          <h3 class="t-h4 col-title" data-scroll-reveal-type="h">{{ left.title }}</h3>
          <dl class="list">
            <div v-for="item in left.items" :key="item.label">
              <dt class="t-caption dt" data-scroll-reveal-type="p">{{ item.label }}</dt>
              <dd class="dd" data-scroll-reveal-type="p">{{ item.value }}</dd>
            </div>
          </dl>
        </template>
        <template #right>
          <h3 class="t-h4 col-title" data-scroll-reveal-type="h">{{ right.title }}</h3>
          <dl class="list">
            <div v-for="item in right.items" :key="item.label">
              <dt class="t-caption dt" data-scroll-reveal-type="p">{{ item.label }}</dt>
              <dd class="dd" data-scroll-reveal-type="p">{{ item.value }}</dd>
            </div>
          </dl>
        </template>
      </PageProjectDeveloperFacts>
    </div>
  </section>
</template>

<style scoped>
.section{background:radial-gradient(var(--stripe-rx,129%) var(--stripe-ry,125%) at 50% var(--stripe-cy,50%),rgba(3,8,30,var(--stripe-shade,.1)) var(--stripe-clear,28%),transparent var(--stripe-edge,55%)),var(--g-navy);isolation:isolate;padding-bottom:var(--s-sec);position:relative}
.section:before{background:var(--pinstripe);content:"";inset:0;-webkit-mask-image:radial-gradient(var(--stripe-rx,129%) var(--stripe-ry,125%) at 50% var(--stripe-cy,50%),transparent var(--stripe-clear,28%),#000 var(--stripe-edge,55%));mask-image:radial-gradient(var(--stripe-rx,129%) var(--stripe-ry,125%) at 50% var(--stripe-cy,50%),transparent var(--stripe-clear,28%),#000 var(--stripe-edge,55%));opacity:var(--stripe-opacity,1);pointer-events:none;position:absolute;z-index:-1}
.title{margin:calc(var(--s-lab)*8/3) auto 0;text-align:center}
.col-title{letter-spacing:.1em;line-height:1.5;margin-bottom:1.75rem}
.list>div+div .dt{margin-top:1.5rem}
.dt{color:var(--faint)}
.dd{color:var(--fg);margin-top:.25rem}
@media (min-width:1024px){.section > :deep(.seg-pad){padding-right:calc(var(--seg-pad))}}

</style>
