<script setup lang="ts">
const PRIMARY = 'primary'
const SECONDARY = 'secondary'
const PDF_EXTENSION = '.pdf'

interface Props {
  href?: string
  variant?: string
  size?: string
  icon?: boolean
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  href: undefined,
  variant: SECONDARY,
  size: 'md',
  icon: false,
  type: 'button',
  disabled: false,
})

const buttonVariant = computed<string>(() => (props.variant === PRIMARY ? PRIMARY : SECONDARY))
const isInternal = computed<boolean>(() =>
  !!props.href && props.href.startsWith('/') && !props.href.endsWith(PDF_EXTENSION))
</script>

<template>
  <NuxtLink
    v-if="isInternal"
    :to="href"
    class="action"
    :class="{ 'is-icon': icon }"
    data-btn-trigger
    data-haptic="medium"
  >
    <ButtonDefault :variant="buttonVariant" :size="size" :icon="icon"><slot /></ButtonDefault>
  </NuxtLink>
  <a
    v-else-if="href"
    :href="href"
    class="action"
    :class="{ 'is-icon': icon }"
    data-btn-trigger
    data-haptic="medium"
  >
    <ButtonDefault :variant="buttonVariant" :size="size" :icon="icon"><slot /></ButtonDefault>
  </a>
  <button
    v-else
    :type="type"
    :disabled="disabled"
    class="action"
    :class="{ 'is-icon': icon }"
    data-btn-trigger
    data-haptic="medium"
  >
    <ButtonDefault :variant="buttonVariant" :size="size" :icon="icon"><slot /></ButtonDefault>
  </button>
</template>

<style scoped>
:where(.action) {
    border-radius: var(--r-pill);
    display: inline-flex;
}
:where(.action.is-icon) {
    flex: none;
}
.action:disabled {
    cursor: default;
    opacity: 0.5;
}
</style>
