<script setup lang="ts">
import type { ProjectNeighborhood } from '#shared/types/project'

defineProps<{ neighborhood: ProjectNeighborhood }>()

const PLACE_SEPARATOR = ' · '
</script>

<template>
  <section id="neighborhood" data-tone="light" class="section">
    <div class="seg-pad">
      <UiSectionMeta />
      <div class="grid body">
        <div class="head">
          <UiTitle :script="neighborhood.title.script" :text="neighborhood.title.text" />
          <p class="t-p text" data-scroll-reveal-type="p">{{ neighborhood.text }}</p>
        </div>
        <CommonPhoto reveal :image="neighborhood.image" sizes="(min-width: 1024px) 40vw, 100vw" class="photo" />
        <ul class="areas">
          <li v-for="area in neighborhood.areas" :key="area.name" class="area">
            <div class="area-top">
              <h3 class="t-h4">{{ area.name }}</h3>
              <span class="t-metadata time">{{ area.time }}</span>
            </div>
            <p class="t-p places">{{ area.places.join(PLACE_SEPARATOR) }}</p>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
.section{background:var(--c-white);padding-bottom:var(--s-sec)}
.body{padding-top:var(--s-head);row-gap:3.5rem}
@media (min-width:1024px){.body{grid-template-rows:auto 1fr}}
@media (max-width:1023px){.body{row-gap:3rem}}
.body > :deep(*){grid-column:1/-1}
.head{align-content:start;display:grid;gap:2rem}
.text{max-width:44ch}
.photo{aspect-ratio:4/5}
@media (min-width:1024px){.photo{align-self:start;grid-column:1/6;grid-row:1/span 2}}
@media (max-width:1023px){.photo{aspect-ratio:4/3}}
.areas{border-bottom:1px solid var(--line)}
@media (min-width:1024px){.areas{align-self:start;margin-right:calc(var(--seg-pad)*-1)}}
.area{border-top:1px solid var(--line);display:grid;gap:.5rem;padding-block:1.25rem}
@media (min-width:1024px){.area{padding-right:var(--seg-pad)}}
.area-top{align-items:baseline;display:flex;gap:1rem;justify-content:space-between}
.time{color:var(--fg);flex:none}
.places{color:var(--muted)}
@media (min-width:1024px){.areas,.head{grid-column:7/-1}}

</style>
