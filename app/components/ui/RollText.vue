<script setup lang="ts">
const NO_BREAK_SPACE = '\u00a0'

const props = defineProps<{ text: string }>()

const chars = computed<string[]>(() => Array.from(props.text.replace(/ /g, NO_BREAK_SPACE)))
</script>

<template>
  <span class="roll-text">
    <span class="sr">{{ text }}</span>
    <span class="text" aria-hidden="true">
      <span v-for="(char, index) in chars" :key="index" class="ch" :style="{ '--i': index }">{{ char }}</span>
    </span>
    <span class="text dup" aria-hidden="true">
      <span v-for="(char, index) in chars" :key="index" class="ch" :style="{ '--i': index }">{{ char }}</span>
    </span>
  </span>
</template>

<style scoped>
.roll-text {
    display: inline-block;
    height: 1.2em;
    line-height: 1.2;
    overflow: hidden;
    position: relative;
    vertical-align: top;
}
.text {
    display: flex;
}
.dup {
    display: none;
}
@media (min-width: 1024px) and (hover: hover) {
    .dup {
        display: flex;
        left: 0;
        position: absolute;
        top: 100%;
    }
}
.ch {
    display: block;
    transition: translate var(--dur-m) var(--custom-ease-out) calc(var(--i) * 15ms);
}
@media (prefers-reduced-motion: reduce) {
    .ch {
        transition: none;
    }
}
.sr {
    clip-path: inset(50%);
    height: 1px;
    overflow: hidden;
    position: absolute;
    white-space: nowrap;
    width: 1px;
}
</style>
