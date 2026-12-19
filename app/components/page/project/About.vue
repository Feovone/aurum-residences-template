<script setup lang="ts">
import type { ProjectAbout } from '#shared/types/project'

defineProps<{ about: ProjectAbout }>()
</script>

<template>
  <SectionSplit id="about" :block="about" class="top-rule" />
</template>

<style scoped>
.top-rule{border-top:1px solid var(--line)}

</style>
