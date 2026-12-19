<script setup lang="ts">
import type { ProjectLocation } from '#shared/types/project'

const props = defineProps<{ location: ProjectLocation }>()

const NOTE_SEPARATOR = ' · '
const RAIL_MEDIA = '(max-width: 1023px)'

const mapFailed = ref(false)
const [pinName = '', pinLine] = props.location.map.main.note.split(NOTE_SEPARATOR)
const dist = useTemplateRef<HTMLElement>('dist')
useRail(dist, { media: RAIL_MEDIA })
</script>

<template>
  <section id="location" data-tone="dark" class="section" data-snap-section="">
    <PageProjectLiveMap
      v-if="location.coords && !mapFailed"
      :coords="location.coords"
      :name="pinName"
      :line="pinLine"
      class="map"
      @failed="mapFailed = true"
    />
    <PageProjectLocationMap v-else :map="location.map" class="map" />
    <div class="seg-pad top">
      <UiSectionMeta />
      <UiTitle :script="location.title.script" :text="location.title.text" class="title" />
    </div>
    <div class="seg-pad bottom">
      <div class="addr">
        <p class="t-metadata" data-scroll-reveal-type="p">
          <span v-for="(line, index) in location.address" :key="index" class="line">{{ line }}</span>
        </p>
        <ButtonRow data-scroll-reveal-group="ctn" class="btns">
          <ButtonAction data-scroll-reveal-type="ctn" variant="primary" :href="location.ctas.call.href">
            {{ location.ctas.call.label }}
          </ButtonAction>
          <ButtonAction data-scroll-reveal-type="ctn" :href="location.mapsUrl" target="_blank" rel="noopener noreferrer">
            {{ location.ctas.maps }}
          </ButtonAction>
        </ButtonRow>
      </div>
      <ul v-if="location.distances.length > 0" ref="dist" class="dist" aria-label="Distances">
        <li v-for="distance in location.distances" :key="distance.place" class="chip">
          <IconDistance :icon="distance.icon" class="icon" />
          <b class="time" data-scroll-reveal-type="p">{{ distance.time }}</b>
          <span class="place" data-scroll-reveal-type="p">{{ distance.place }}</span>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.section{background:var(--g-navy);display:grid;grid-template-rows:auto 1fr auto;min-height:calc(var(--svh)*100);overflow:hidden;position:relative}
.map{grid-row:1/-1}
@media (max-width:1023px){.map{grid-row:1/3;height:auto;min-height:0}}
.bottom,.map,.top{grid-column:1}
.bottom,.top{position:relative;z-index:2}
.top{grid-row:1;pointer-events:none}
.title{margin-top:calc(var(--s-head)*2)}
.bottom{display:grid;gap:var(--s-lab);grid-row:3;padding-bottom:var(--s-sec);padding-top:5.5rem;pointer-events:none}
@media (max-width:1023px){.bottom{padding-top:4.4rem}}
@media (min-width:1024px){.bottom{align-items:end;-moz-column-gap:var(--seg-gap);column-gap:var(--seg-gap);grid-template-columns:repeat(var(--cols),minmax(0,1fr))}}
.btns,.dist{pointer-events:auto}
.addr{align-content:end;display:grid;gap:1.75rem}
@media (min-width:1024px){.addr{grid-column:span 4}}
.line{display:block}
.dist{display:grid;gap:0 var(--seg-gap);margin-inline:calc(var(--seg-pad)*-1);overflow:hidden;padding-inline:var(--seg-pad);touch-action:pan-y}
@media (min-width:1024px){.dist{grid-column:span 8;grid-template-columns:repeat(5,minmax(0,1fr));margin:0;overflow:visible;padding:0}}
@media (max-width:1023px){.dist{display:flex;gap:1rem}}
.chip{align-content:start;align-items:start;border-top:1px solid var(--line);-moz-column-gap:1rem;column-gap:1rem;display:grid;flex:0 0 42%;grid-template-columns:auto 1fr;grid-template-rows:auto auto;min-width:0;padding-top:1.25rem;row-gap:.375rem;transition:border-color var(--dur-s) var(--custom-ease-out)}
@media (max-width:1023px){.chip{-moz-column-gap:.8rem;column-gap:.8rem;padding-top:1rem;row-gap:.3rem}}
.icon{grid-row:1/3;height:2rem;opacity:.7;stroke-width:1.25;transition:opacity var(--dur-s) var(--custom-ease-out);width:2rem}
@media (max-width:1023px){.icon{height:1.6rem;width:1.6rem}}
.time{align-self:end;font:400 var(--t-metadata)/1.2 var(--font-display);letter-spacing:.15em}
.place,.time{text-transform:uppercase}
.place{color:var(--muted);font:400 var(--t-label)/1.5 var(--font-display);letter-spacing:.2em;opacity:.6;transition:opacity var(--dur-s) var(--custom-ease-out)}
@media (min-width:1024px)and (hover:hover){.chip:hover{border-top-color:var(--c-white)}}
@media (min-width:1024px)and (hover:hover){.chip:hover .icon{opacity:1}}
@media (min-width:1024px)and (hover:hover){.chip:hover .place{opacity:.9}}
@media (min-width:1024px){.btns{align-items:flex-start;flex-direction:column}}

</style>
