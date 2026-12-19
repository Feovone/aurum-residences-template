<script setup lang="ts">
import type { CtaBlock } from '#shared/types/common'

interface Props {
  cta: CtaBlock
  center?: boolean
}

const props = withDefaults(defineProps<Props>(), { center: true })
</script>

<template>
  <section id="start" data-tone="light" class="section">
    <div :class="['seg-pad inner', { center: props.center }]">
      <UiTitle :script="props.cta.title.script" :text="props.cta.title.text" />
      <p class="t-p text" data-scroll-reveal-type="p">{{ props.cta.text }}</p>
      <div>
        <ButtonAction data-scroll-reveal-type="ctn" :href="props.cta.button.href" variant="primary">
          {{ props.cta.button.label }}
        </ButtonAction>
      </div>
    </div>
  </section>
</template>

<style scoped>
.section{background:var(--c-white)}
.inner{display:grid;gap:var(--s-lab);justify-items:start;padding-bottom:var(--s-sec);padding-top:var(--s-sec)}
.text{max-width:44ch}
.center{justify-items:center;text-align:center}
</style>
