<script setup lang="ts">
const SHUTTER_COUNT = 10

const shutterStyle = (index: number): Record<string, number> => ({ '--i': index - 1, '--n': SHUTTER_COUNT })
</script>

<template>
  <div data-transition-wrap class="transition" aria-hidden="true">
    <div data-transition-panel class="transition__panel">
      <div
        v-for="index in SHUTTER_COUNT"
        :key="index"
        data-transition-shutter
        class="transition__shutter"
        :style="shutterStyle(index)"
      />
    </div>
  </div>
</template>

<style scoped>
.transition{inset:0;overflow:clip;pointer-events:none;position:fixed;z-index:1003}
.transition__panel{display:flex;flex-flow:column;height:100%;left:0;opacity:0;position:absolute;top:0;width:100%}
.transition__shutter{background:var(--g-navy);background-position:0 calc(var(--i)*-100dvh/var(--n));background-size:100% 100dvh;flex:1 1 0;width:100%}
</style>
