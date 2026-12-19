<script setup lang="ts">
import { ChevronLeft, ChevronRight } from 'lucide-vue-next'

defineProps<{ dir: 'left' | 'right' }>()
</script>

<template>
  <ChevronLeft v-if="dir === 'left'" aria-hidden="true" />
  <ChevronRight v-else aria-hidden="true" />
</template>
