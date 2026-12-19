<script setup lang="ts">
interface FaqNavGroup {
  id: string
  name: string
}

interface Props {
  groups: FaqNavGroup[]
}

const props = defineProps<Props>()

const ACTIVE_VIEWPORT_RATIO = 0.4

const current = ref<string | undefined>(props.groups[0]?.id)

const findCurrent = (): string | undefined => {
  let active = props.groups[0]?.id
  for (const group of props.groups) {
    const el = document.getElementById(group.id)
    if (el && el.getBoundingClientRect().top < innerHeight * ACTIVE_VIEWPORT_RATIO) active = group.id
  }
  return active
}

useScrollFrame(() => {
  const active = findCurrent()
  if (current.value !== active) current.value = active
})
</script>

<template>
  <nav class="nav" aria-label="Question groups" data-scroll-reveal-group="link">
    <a
      v-for="group in props.groups"
      :key="group.id"
      data-scroll-reveal-type="link"
      :href="`#${group.id}`"
      class="t-caption nav-item"
      :aria-current="group.id === current ? 'true' : undefined"
    >{{ group.name }}</a>
  </nav>
</template>

<style scoped>
.nav{display:grid}
@media (min-width:1024px){.nav{margin-top:var(--s-head);position:sticky;top:calc(var(--header-h) + 1.5rem)}}
@media (max-width:1023px){.nav{display:none}}
@media (min-width:1024px){.nav-item{color:var(--muted);padding:.75rem 0 .75rem 1.25rem;position:relative;transition:color var(--dur-s) var(--custom-ease-out)}}
@media (min-width:1024px){.nav-item:hover,.nav-item[aria-current]{color:var(--fg)}}
@media (min-width:1024px){.nav-item:before{background:var(--fg);bottom:.75rem;content:"";left:0;position:absolute;scale:1 0;top:.75rem;transition:scale var(--dur-s) var(--custom-ease-out);width:2px}}
@media (min-width:1024px){.nav-item[aria-current]:before{scale:1 1}}
@media (min-width:1024px){.nav-item:focus-visible{outline:1px solid var(--fg);outline-offset:2px}}
</style>
