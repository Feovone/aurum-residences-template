<script setup lang="ts">
import type { LinkItem, ScriptTitle } from '#shared/types/common'

interface Props {
  title: ScriptTitle
  text: string
  button: LinkItem
  index?: number
}

withDefaults(defineProps<Props>(), { index: 0 })
</script>

<template>
  <li data-tone="dark" class="tile" data-scroll-reveal-type="rise">
    <p class="t-h3 title"><span class="t-script">{{ title.script }}</span> {{ title.text }}</p>
    <p class="t-p text">{{ text }}</p>
    <ButtonAction :href="button.href" variant="primary" size="sm" class="button">{{ button.label }}</ButtonAction>
  </li>
</template>

<style scoped>
.tile{align-items:end;background:var(--pinstripe),var(--g-navy);color:var(--fg);display:grid;gap:var(--s-lab);grid-template-rows:1fr auto auto;min-height:0;padding:2rem}
@media (max-width:1023px){.tile{min-height:21rem;padding:2rem var(--seg-pad)}}
.title{align-self:start;padding-top:.6em}
.text{color:var(--muted);max-width:32ch}
.tile .button{justify-self:stretch;min-width:0}
.tile .button :deep(.btn){padding-inline:1rem}
</style>
