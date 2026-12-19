<script setup lang="ts">
import type { AmenityItem } from '#shared/types/project'

const props = defineProps<{ label: string, items: AmenityItem[] }>()

const COLLAPSED_COUNT = 8

const collapsible = computed(() => props.items.length > COLLAPSED_COUNT)
const expanded = ref(false)
const visible = computed(() =>
  collapsible.value && !expanded.value ? props.items.slice(0, COLLAPSED_COUNT) : props.items)
const listId = useId()
const rootRef = ref<HTMLElement | null>(null)
const { refresh } = useRefreshReveals(rootRef)

const toggle = (): void => {
  expanded.value = !expanded.value
  if (expanded.value) refresh()
}
</script>

<template>
  <div ref="rootRef" class="more">
    <p class="t-label seg-pad label" data-scroll-reveal-type="p">{{ label }}</p>
    <ul :id="listId" class="list">
      <li v-for="item in visible" :key="item.name" class="tile">
        <IconAmenity :name="item.name" class="icon" />
        <span class="txt">
          <b class="name">{{ item.name }}</b>
          <small v-if="item.text" class="sub">{{ item.text }}</small>
        </span>
      </li>
    </ul>
    <ButtonAction
      v-if="collapsible"
      class="all"
      :aria-expanded="expanded"
      :aria-controls="listId"
      @click="toggle"
    >
      {{ expanded ? 'Show less' : `Show all ${items.length}` }}
    </ButtonAction>
  </div>
</template>

<style scoped>
.more{padding-top:var(--s-sec)}
.list{border-bottom:1px solid var(--line);border-top:1px solid var(--line);display:grid;grid-auto-rows:1fr;grid-template-columns:repeat(4,minmax(0,1fr));margin-top:var(--s-lab)}
@media (max-width:1023px){.list{grid-template-columns:repeat(2,minmax(0,1fr))}}
.tile{--amen-ko:var(--c-white);align-content:start;background:var(--c-white);border-bottom:1px solid var(--line);box-shadow:inset 1px 0 var(--line);color:var(--fg);display:flex;gap:1rem;justify-items:start;min-width:0;padding:var(--seg-pad);transition:background-color var(--dur-s) var(--custom-ease-out),--amen-ko var(--dur-s) var(--custom-ease-out)}
@media (min-width:1024px){.tile{align-items:center}}
@media (max-width:1023px){.tile{display:grid;gap:1rem}}
@media (min-width:1024px){.tile:nth-child(4n+1){box-shadow:none}}
@media (max-width:1023px){.tile:nth-child(odd){box-shadow:none}}
@media (min-width:1024px){.tile:nth-child(4n+1):nth-last-child(-n+4),.tile:nth-child(4n+1):nth-last-child(-n+4)~.tile{border-bottom:0}}
@media (max-width:1023px){.tile:nth-child(odd):nth-last-child(-n+2),.tile:nth-child(odd):nth-last-child(-n+2)~.tile{border-bottom:0}}
@media (min-width:1024px){.tile:last-child:not(:nth-child(4n)){box-shadow:inset 1px 0 var(--line),inset -1px 0 var(--line)}}
@media (min-width:1024px){.tile:last-child:nth-child(4n+1){box-shadow:inset -1px 0 var(--line)}}
@media (max-width:1023px){.tile:last-child:nth-child(odd){box-shadow:inset -1px 0 var(--line)}}
.icon{color:var(--fg);flex:none;height:2.5rem;transition:color var(--dur-s) var(--custom-ease-out);width:2.5rem}
@media (max-width:1023px){.icon{height:2rem;width:2rem}}
.txt{display:grid;gap:.375rem;max-width:100%;min-width:0}
@media (max-width:1023px){.txt{gap:.3rem}}
.name,.sub{overflow:hidden;text-overflow:ellipsis;text-transform:uppercase;transition:color var(--dur-s) var(--custom-ease-out);white-space:nowrap}
@media (max-width:1023px){.name,.sub{white-space:normal}}
.name{color:var(--fg);font:400 .875rem/1.3334 var(--font-display);letter-spacing:.12em}
@media (max-width:1023px){.name{font:400 .7rem/1.3334 var(--font-display)}}
.sub{color:var(--muted);font:500 .75rem/1.5 var(--font-display);letter-spacing:.16em}
@media (max-width:1023px){.sub{font:500 .625rem/1.5 var(--font-display)}}
@media (min-width:1024px)and (hover:hover){.tile:hover{--amen-ko:var(--c-navy);background:var(--c-navy)}}
@media (min-width:1024px)and (hover:hover){.tile:hover .icon,.tile:hover .name{color:var(--c-white)}}
@media (min-width:1024px)and (hover:hover){.tile:hover .sub{color:var(--c-w60)}}
.all{margin:var(--s-lab) var(--seg-pad) var(--s-sec)}

</style>
