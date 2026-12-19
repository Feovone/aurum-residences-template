<script setup lang="ts">
interface Props {
  as?: string
  script: string
  text: string
}

withDefaults(defineProps<Props>(), { as: 'h2' })
</script>

<template>
  <component :is="as" class="ui-title t-h2" data-scroll-reveal-type="h">
    <span class="t-script">{{ script }}</span> {{ text }}
  </component>
</template>

<style scoped>
.ui-title {
    max-width: 20ch;
}
</style>
