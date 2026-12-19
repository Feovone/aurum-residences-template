<script setup lang="ts">
const PLUS = '+'
const PERCENT = '%'
const SUFFIX_KIND: Record<string, string> = { [PLUS]: 'plus', [PERCENT]: 'pct' }
const REVEAL_SCRIPT = 'script'

interface Props {
  value: string
  reveal?: boolean
}

const props = withDefaults(defineProps<Props>(), { reveal: true })

const figure = computed(() => {
  const { digits, suffix } = splitFigure(props.value)
  return { digits, suffix, kind: SUFFIX_KIND[suffix] ?? '' }
})
const sufRef = ref<HTMLElement | null>(null)

watch(() => figure.value.suffix, () => {
  if (sufRef.value) revertSplit(sufRef.value)
})
watch(() => figure.value.suffix, () => {
  if (sufRef.value) revealCharsRotate(sufRef.value, { type: 'enter', delay: 0, duration: 'durM' })
}, { flush: 'post' })
</script>

<template>
  <span>{{ figure.digits }}<span
    v-if="figure.suffix"
    ref="sufRef"
    class="suf"
    :class="figure.kind"
    :data-scroll-reveal-type="reveal ? REVEAL_SCRIPT : undefined"
  >{{ figure.suffix }}</span></span>
</template>

<style scoped>
.suf {
    font-family: var(--font-script);
    font-weight: 300;
    letter-spacing: 0;
    margin-left: 0.04em;
    text-transform: none;
}
.plus {
    font-size: 1.6em;
    line-height: 0;
    margin-left: 0.02em;
}
.pct {
    margin-left: -0.16em;
}
</style>
