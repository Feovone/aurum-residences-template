<script setup lang="ts">
import type { ProjectMedia } from '#shared/types/project'

const props = defineProps<{ media: ProjectMedia }>()
const { title, lead, video, tour, gallery } = props.media
</script>

<template>
  <section id="media" data-tone="light" class="media">
    <div class="bridge">
      <div class="txt">
        <UiSectionMeta />
        <UiTitle :script="title.script" :text="title.text" class="title" />
        <p class="t-p lead" data-scroll-reveal-type="p">{{ lead }}</p>
      </div>
      <div v-if="video || tour" class="col" :class="{ 'no-video': !video }">
        <template v-if="video">
          <div>
            <VideoShowreel :video="video" />
          </div>
          <div class="cap">
            <span data-scroll-reveal-type="p">{{ video.caption }}</span>
            <span data-scroll-reveal-type="p">{{ video.duration }}</span>
          </div>
        </template>
        <div v-if="tour" class="tour">
          <div>
            <h3 class="t-h4 tour-title" data-scroll-reveal-type="h">{{ tour.title }}</h3>
            <p class="t-p tour-text" data-scroll-reveal-type="p">{{ tour.text }}</p>
          </div>
          <ButtonAction data-scroll-reveal-type="ctn" :href="tour.href" class="tour-btn">
            {{ tour.cta }}
          </ButtonAction>
        </div>
      </div>
    </div>
    <PageProjectGallery :images="gallery" />
  </section>
</template>

<style scoped>
.media{background:var(--c-white)}
.bridge,.media{position:relative}
.bridge{padding:0 var(--seg-pad) var(--s-sec) var(--seg-pad);z-index:3}
@media (min-width:1024px){.bridge{align-items:start;-moz-column-gap:var(--seg-gap);column-gap:var(--seg-gap);display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr))}}
@media (max-width:1023px){.bridge{padding:0 var(--seg-pad) 6rem}}
.bridge:has([data-showreel]){z-index:var(--z-lightbox)}
.txt{margin-bottom:0;padding-top:4.5rem}
@media (min-width:1024px){.txt{grid-column:1/span 5}}
@media (max-width:1023px){.txt{margin-bottom:2rem;padding-top:3.6rem}}
.title{padding-top:var(--s-head)}
.lead{margin-top:var(--s-lab);max-width:34ch}
.col{min-width:0}
@media (min-width:1024px){.col{grid-column:7/-1;margin-top:-7.5rem}}
.cap{border-bottom:1px solid var(--line);display:flex;font:500 var(--t-label)/1.5 var(--font-display);gap:var(--seg-gap);justify-content:space-between;margin-top:0;padding:1rem 0}
@media (min-width:1024px){.cap{margin-right:calc(var(--seg-pad)*-1);padding-right:var(--seg-pad)}}
.cap{color:var(--fg);letter-spacing:.4em;text-transform:uppercase}
@media (max-width:1023px){.cap{margin-top:.75rem;padding:.8rem 0}}
.tour{display:grid;gap:1rem;grid-template-columns:minmax(0,1fr) auto;margin-top:2rem}
@media (min-width:1024px){.tour{align-items:center;-moz-column-gap:var(--seg-gap);column-gap:var(--seg-gap)}}
@media (max-width:1023px){.tour{grid-template-columns:minmax(0,1fr);margin-top:2rem}}
.no-video .tour{margin-top:4.5rem}
@media (max-width:1023px){.no-video .tour{margin-top:0}}
.tour-title{margin-bottom:.5rem}
@media (max-width:1023px){.tour-title{margin-bottom:.4rem}}
.tour-text{max-width:36ch;text-wrap:pretty}
.tour-btn{width:auto}
@media (max-width:1023px){.tour-btn{width:100%}}
@media (min-width:1024px){.col.no-video{margin-top:0}}

</style>
