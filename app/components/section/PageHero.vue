<script setup lang="ts">
import type { PageHeroBlock } from '#shared/types/pages'

interface Props {
  block: PageHeroBlock
  next: string
}

const props = defineProps<Props>()

const PRIMARY_INDEX = 0
const variantFor = (index: number): 'primary' | 'ghost' => (index === PRIMARY_INDEX ? 'primary' : 'ghost')
</script>

<template>
  <section id="overview" data-tone="dark" data-snap-section class="hero">
    <PageProjectHeroPhoto :image="props.block.image" />
    <div class="seg-pad inner">
      <h1 class="t-h1 title" data-scroll-reveal-type="h">
        <span class="t-script script">{{ props.block.title.script }}</span> {{ props.block.title.text }}
      </h1>
      <p class="t-p text" data-scroll-reveal-type="p">{{ props.block.text }}</p>
      <ButtonRow v-if="props.block.buttons?.length" data-scroll-reveal-group="ctn" class="buttons">
        <ButtonAction
          v-for="(button, index) in props.block.buttons"
          :key="button.href"
          data-scroll-reveal-type="ctn"
          :href="button.href"
          :variant="variantFor(index)"
        >
          {{ button.label }}
        </ButtonAction>
      </ButtonRow>
    </div>
    <UiScrollCue :href="`#${props.next}`" class="cue" />
  </section>
</template>

<style scoped>
.hero{align-items:center;background:var(--c-navy-fill);display:grid;isolation:isolate;min-height:calc(var(--svh)*100);overflow:clip;position:relative}
.hero:after,.hero:before{content:"";left:0;pointer-events:none;position:absolute;right:0;z-index:-1}
.hero:before{background:linear-gradient(0deg,transparent,#000);height:40%;opacity:.4;top:0}
.hero:after{background:linear-gradient(180deg,transparent,#000);bottom:0;height:70%;opacity:.6}
.inner{display:grid;gap:2.5rem;justify-items:center;padding-top:var(--header-h);text-align:center}
@media (max-width:1023px){.inner{gap:2rem}}
.title{margin-right:-.4em;text-wrap:balance}
.script{font-size:1.8em;margin-right:calc(.22222em - var(--script-room))}
.text{max-width:44ch;text-wrap:balance}
.buttons{justify-content:center}
@media (max-width:1023px){.buttons{justify-items:center}}
@media (max-width:1023px){.buttons > :deep(.action){width:auto}}
@media (min-width:1024px){.cue{bottom:3rem;left:var(--seg-pad);position:absolute;z-index:2}}
</style>
