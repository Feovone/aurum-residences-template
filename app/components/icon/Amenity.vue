<script setup lang="ts">
import type { Component } from 'vue'

const props = defineProps<{ name: string }>()

const icon = computed<Component | undefined>(() => amenityIcon(props.name))
</script>

<template>
  <component :is="icon" v-if="icon" aria-hidden="true" />
  <span v-else class="box" aria-hidden="true"><IconEmblem class="emblem" /></span>
</template>

<style scoped>
.box {
    display: grid;
    place-items: center;
}
.emblem {
    display: block;
    height: 70.8%;
    width: auto;
}
</style>
