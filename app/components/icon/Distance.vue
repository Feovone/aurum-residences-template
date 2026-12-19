<script setup lang="ts">
import type { Component } from 'vue'
import { Building, Plane, Sailboat, TreePalm, Umbrella } from 'lucide-vue-next'

const props = defineProps<{ icon: string }>()

const DISTANCE_ICONS: Record<string, Component> = {
  beach: Umbrella,
  palm: TreePalm,
  marina: Sailboat,
  airport: Plane,
  downtown: Building,
}

const iconComponent = computed(() => DISTANCE_ICONS[props.icon])
</script>

<template>
  <component :is="iconComponent" v-if="iconComponent" aria-hidden="true" />
</template>
