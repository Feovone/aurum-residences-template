<script setup lang="ts">
interface Props {
  label: string
  variant?: string
}

withDefaults(defineProps<Props>(), { variant: 'secondary' })
const emit = defineEmits<{ prev: [], next: [] }>()
</script>

<template>
  <div class="ui-arrows">
    <ButtonAction icon :variant="variant" :aria-label="`Previous ${label}`" @click="emit('prev')">
      <IconChevron dir="left" />
    </ButtonAction>
    <ButtonAction icon :variant="variant" :aria-label="`Next ${label}`" @click="emit('next')">
      <IconChevron dir="right" />
    </ButtonAction>
  </div>
</template>

<style scoped>
.ui-arrows {
    display: flex;
    gap: 0.5rem;
}
</style>
