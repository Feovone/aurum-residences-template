<script setup lang="ts">
import type { ScriptTitle } from '#shared/types/common'

const NOT_FOUND_CODE = 404

interface Props {
  title?: ScriptTitle
  code?: number
}

const props = withDefaults(defineProps<Props>(), { title: undefined, code: NOT_FOUND_CODE })

const notFound = useSite().notFound
const heading = computed<ScriptTitle>(() => props.title ?? notFound.title)
const digits = computed<string[]>(() => String(props.code).split(''))
</script>

<template>
  <CommonPageShell :header-cta="notFound.ctas[0]!">
    <section id="overview" data-tone="dark" class="section" data-snap-section>
      <UiLostRings />
      <div class="top">
        <UiTitle as="h1" :script="heading.script" :text="heading.text" />
      </div>
      <p class="sr-only">{{ notFound.text }}</p>
      <div class="bottom">
        <ButtonRow data-scroll-reveal-group="ctn" class="buttons">
          <ButtonAction data-scroll-reveal-type="ctn" :href="notFound.ctas[0]?.href" variant="primary">
            {{ notFound.ctas[0]?.label }}
          </ButtonAction>
          <ButtonAction data-scroll-reveal-type="ctn" :href="notFound.ctas[1]?.href">
            {{ notFound.ctas[1]?.label }}
          </ButtonAction>
        </ButtonRow>
        <p class="code" aria-hidden="true" data-scroll-reveal-type="ctn">
          <template v-for="(digit, index) in digits" :key="index">
            <span v-if="index > 0 && code === NOT_FOUND_CODE" class="t-label nothing">Nothing found</span>
            <span class="big">{{ digit }}</span>
          </template>
        </p>
      </div>
    </section>
  </CommonPageShell>
</template>

<style scoped>
.section {
    background: var(--pinstripe), var(--g-navy);
    display: grid;
    grid-template-rows: auto 1fr;
    isolation: isolate;
    min-height: calc(var(--svh) * 100);
    overflow: clip;
    position: relative;
}
.top {
    padding: calc(var(--header-h) + 3rem) var(--seg-pad) 0;
}
.bottom {
    align-self: end;
    display: grid;
    gap: 2.5rem;
    padding: 0 var(--seg-pad) 2rem;
}
.bottom,
.code {
    position: relative;
}
.code {
    align-items: center;
    display: flex;
    gap: 1rem;
    justify-content: space-between;
    padding-top: 1.5rem;
}
.code:before {
    animation: draw-x var(--dur-l) var(--custom-ease-out) 0.6s both;
    background: var(--line);
    content: "";
    height: 1px;
    left: calc(var(--seg-pad) * -1);
    position: absolute;
    right: calc(var(--seg-pad) * -1);
    top: 0;
    transform-origin: left center;
}
.big {
    font: 400 14.4rem/1 var(--font-display);
}
@media (max-width: 1023px) {
    .big {
        font: 400 4.5rem/1 var(--font-display);
    }
}
.nothing {
    color: var(--muted);
}
@media (max-width: 1023px) {
    .nothing {
        display: none;
    }
}
@media (min-width: 1024px) {
    .bottom,
    .top {
        padding-left: var(--seg-pad);
    }
}
.buttons {
    justify-content: center;
    justify-self: center;
}
@media (max-width: 1023px) {
    .buttons {
        justify-self: stretch;
    }
}
@keyframes draw-x {
    0% {
        transform: scaleX(0);
    }
}
@media (prefers-reduced-motion: reduce) {
    .code:before {
        animation: none;
    }
}
</style>
