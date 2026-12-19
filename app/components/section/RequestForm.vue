<script setup lang="ts">
import type { Site, SiteContacts } from '#shared/types/site'
import type { RequestBlock, ScheduleOptions } from '#shared/types/pages'

interface Props {
  slug: string
  request: RequestBlock
  budgets: string[]
  contacts: SiteContacts
  copy: Site['form']
  privacyHref: string
  schedule?: ScheduleOptions
}

const props = withDefaults(defineProps<Props>(), { schedule: undefined })
</script>

<template>
  <section id="start" data-tone="light" class="section">
    <div class="seg-grid inner">
      <div class="intro">
        <UiTitle :script="props.request.title.script" :text="props.request.title.text" />
        <p class="t-p text" data-scroll-reveal-type="p">{{ props.request.text }}</p>
        <p class="t-label contacts" data-scroll-reveal-group="link">
          <a :href="`mailto:${props.contacts.email}`" class="contact" data-scroll-reveal-type="link">
            <UiRollText :text="props.contacts.email" />
          </a>
          <a :href="props.contacts.phoneHref" class="contact" data-scroll-reveal-type="link">
            <UiRollText :text="props.contacts.phone" />
          </a>
        </p>
      </div>
      <FormRequest
        :slug="props.slug"
        :budgets="props.budgets"
        :wants="props.request.wants"
        :copy="props.copy"
        :privacy-href="props.privacyHref"
        :schedule="props.schedule"
        class="form"
      />
    </div>
  </section>
</template>

<style scoped>
.section{background:var(--c-white)}
.inner{display:grid;padding-bottom:calc(var(--s-sec) + .875rem);padding-top:var(--s-sec);row-gap:3rem}
@media (max-width:1023px){.inner{padding-bottom:var(--s-sec);row-gap:2.4rem}}
.intro{align-content:start;display:grid;gap:1.75rem}
@media (min-width:1024px){.intro{grid-column:1/span 6}}
.text{max-width:44ch}
.contacts{color:var(--fg);display:grid;gap:.5rem;justify-items:start;margin:.625rem 0}
.contact{display:inline-block;position:relative}
.contact:after{content:"";inset:-.25rem -.5rem;position:absolute}
.contact:focus-visible{outline:1px solid var(--fg);outline-offset:.25rem}
@media (min-width:1024px){.form{grid-column:7/span 6}}
</style>
