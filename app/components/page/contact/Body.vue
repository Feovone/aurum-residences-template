<script setup lang="ts">
import type { LinkItem } from '#shared/types/common'
import type { ContactMarket } from '#shared/types/pages'
import type { SiteContacts } from '#shared/types/site'

interface Props {
  contacts: SiteContacts
  social: LinkItem[]
  markets: ContactMarket[]
}

const props = defineProps<Props>()
</script>

<template>
  <section id="contacts" data-tone="light" class="section">
    <div class="seg layout">
      <div class="side">
        <UiContactLines :contacts="props.contacts" :social="props.social" />
      </div>
      <div class="main">
        <h2 class="t-label muted head" data-scroll-reveal-type="h">Markets</h2>
        <ul class="rows">
          <li v-for="market in props.markets" :key="market.code" class="row">
            <span class="t-h2 code" aria-hidden="true" data-scroll-reveal-type="h">{{ market.code }}</span>
            <span class="t-label city" data-scroll-reveal-type="p">{{ market.city }}</span>
            <span class="t-p muted" data-scroll-reveal-type="p">{{ market.text }}</span>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
.section{background:var(--c-white);padding-block:4rem var(--s-sec)}
@media (max-width:1023px){.section{padding-block:3.2rem var(--s-sec)}}
.muted{color:var(--muted)}
.main{margin-top:0}
@media (min-width:1024px){.main{border-left:1px solid var(--line);grid-column:4/-1;margin-block:-4rem calc(var(--s-sec)*-1);padding-block:4rem var(--s-sec)}}
@media (max-width:1023px){.main{margin-top:4rem}}
.head{margin-bottom:1.5rem;padding-inline:var(--seg-pad)}
@media (min-width:1024px){.head{padding-inline:calc(var(--seg-pad) - 1px) var(--seg-pad)}}
.rows{border-bottom:1px solid var(--line)}
.row{border-top:1px solid var(--line);display:grid;gap:.5rem;padding-block:2.5rem;padding-inline:var(--seg-pad)}
@media (min-width:1024px){.row{align-items:baseline;-moz-column-gap:var(--seg-gap);column-gap:var(--seg-gap);grid-template-columns:repeat(9,minmax(0,1fr));padding-inline:calc(var(--seg-pad) - 1px) var(--seg-pad)}}
@media (max-width:1023px){.row{padding-block:1.5rem}}
.code{line-height:1}
@media (min-width:1024px){.code{grid-column:1/4}}
.city{color:var(--fg)}
@media (min-width:1024px){.city{grid-column:4/6}}
.side{padding-inline:var(--seg-pad)}
@media (min-width:1024px){.side{grid-column:1/4}}
@media (min-width:1024px){.row > :deep(:last-child){grid-column:6/-1}}
</style>
