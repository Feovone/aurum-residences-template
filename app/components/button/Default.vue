<script setup lang="ts">
import { Comment, Fragment, Text, h, isVNode, type VNode } from 'vue'
import UiRollText from '~/components/ui/RollText.vue'

interface Props {
  variant?: string
  size?: string
  icon?: boolean
}

withDefaults(defineProps<Props>(), { variant: 'secondary', size: 'md', icon: false })

const slots = useSlots()

const toRollText = (nodes: VNode[]): VNode[] =>
  nodes.flatMap((node) => {
    if (node.type === Text) {
      const text = String(node.children ?? '').trim()
      return text ? [h(UiRollText, { text })] : []
    }
    if (node.type === Fragment && Array.isArray(node.children)) {
      return toRollText(node.children.filter((child): child is VNode => isVNode(child) && child.type !== Comment))
    }
    return [node]
  })

const Label = (): VNode[] => toRollText(slots.default?.() ?? [])
</script>

<template>
  <span class="btn" :class="[variant, size, { icon }]">
    <span class="bg" aria-hidden="true"><span class="over" /></span>
    <span class="label"><Label /></span>
  </span>
</template>

<style scoped>
.btn {
    --b-bg: transparent;
    --b-line: var(--control-line, var(--line));
    --b-over: color-mix(in srgb, var(--fg) 6%, transparent);
    --b-inset: 0rem;
    --b-over-top: 100%;
    --b-over-r: 100%;
    align-items: center;
    display: inline-flex;
    flex: none;
    gap: 0.75rem;
    height: var(--s-control);
    isolation: isolate;
    justify-content: center;
    padding: 0 2rem;
    position: relative;
    width: 100%;
}
@media (max-width: 1023px) {
    .btn {
        padding: 0 1.5rem;
    }
}
.btn {
    color: var(--fg);
    cursor: pointer;
    font: 400 var(--t-btn)/1 var(--font-display);
    letter-spacing: 0.24em;
    text-transform: uppercase;
    white-space: nowrap;
}
.primary {
    --b-bg: var(--btn-bg);
    --b-line: var(--btn-bg);
    --b-over: color-mix(in srgb, var(--btn-fg) 10%, transparent);
    color: var(--btn-fg);
}
.sm {
    font-size: var(--t-caption);
    height: var(--s-control-sm);
    padding: 0 1.5rem;
}
.icon {
    flex: none;
    padding: 0;
    width: var(--s-control);
}
.icon.sm {
    width: var(--s-control-sm);
}
.bg {
    background: var(--b-bg);
    border: 1px solid var(--b-line);
    border-radius: var(--r-pill);
    inset: var(--b-inset);
    overflow: clip;
    transition: inset var(--dur-m) var(--custom-ease-out);
    z-index: -1;
}
.bg,
.over {
    position: absolute;
}
.over {
    background: var(--b-over);
    border-radius: var(--b-over-r);
    height: 100%;
    left: 0;
    right: 0;
    top: var(--b-over-top);
    transition:
        top var(--dur-m) var(--custom-ease-out),
        border-radius var(--dur-m) var(--custom-ease-out);
}
.label {
    align-items: center;
    display: inline-flex;
    gap: inherit;
}
.label :deep(.roll-text:last-child) {
    margin-right: -0.24em;
}
.label :deep(svg) {
    flex: none;
    height: 1rem;
    width: 1rem;
}
.icon:not(.sm) .label :deep(svg) {
    height: 1.5rem;
    width: 1.5rem;
}
@media (prefers-reduced-motion: reduce) {
    .bg,
    .over {
        transition: none;
    }
}
</style>
