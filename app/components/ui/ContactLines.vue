<script setup lang="ts">
import type { LinkItem } from '#shared/types/common'
import type { SiteContacts } from '#shared/types/site'

const ZERO_WIDTH_SPACE = '\u200b'
const EXTERNAL_PREFIX = 'http'
const REVEAL_LINK = 'link'
const REVEAL_TEXT = 'p'

interface Props {
  contacts: SiteContacts
  social: LinkItem[]
  reveal?: boolean
}

interface ContactLine {
  label: string
  value: string
  href: string
}

const props = withDefaults(defineProps<Props>(), { reveal: true })

const linkReveal = computed<string | undefined>(() => (props.reveal ? REVEAL_LINK : undefined))
const textReveal = computed<string | undefined>(() => (props.reveal ? REVEAL_TEXT : undefined))
const lines = computed<ContactLine[]>(() => [
  { label: 'Call', value: props.contacts.phone, href: props.contacts.phoneHref },
  { label: 'Email', value: props.contacts.email, href: `mailto:${props.contacts.email}` },
  { label: 'WhatsApp', value: 'Message us', href: props.contacts.whatsapp },
])

const breakableEmail = (value: string): string => value.replace('@', `@${ZERO_WIDTH_SPACE}`)
const isExternal = (href: string): boolean => href.startsWith(EXTERNAL_PREFIX)
</script>

<template>
  <dl class="lines" :data-scroll-reveal-group="linkReveal">
    <div v-for="line in lines" :key="line.label" class="line">
      <dt class="t-label muted" :data-scroll-reveal-type="textReveal">{{ line.label }}</dt>
      <dd>
        <a
          :href="line.href"
          class="t-caption link"
          :data-scroll-reveal-type="linkReveal"
          :target="isExternal(line.href) ? '_blank' : undefined"
          :rel="isExternal(line.href) ? 'noopener' : undefined"
        >
          <UiRollText :text="breakableEmail(line.value)" />
        </a>
      </dd>
    </div>
    <div class="line">
      <dt class="t-label muted" :data-scroll-reveal-type="textReveal">Social</dt>
      <dd class="social">
        <a
          v-for="item in social"
          :key="item.label"
          :href="item.href"
          class="t-caption link"
          :data-scroll-reveal-type="linkReveal"
        >
          <UiRollText :text="item.label" />
        </a>
      </dd>
    </div>
  </dl>
</template>

<style scoped>
.lines {
    display: grid;
    gap: 1.5rem;
    margin: 0;
}
.line {
    display: grid;
    gap: 0.5rem;
}
.line dd {
    margin: 0;
}
.link {
    color: var(--fg);
    display: inline-block;
    position: relative;
}
.link:after {
    content: "";
    inset: -0.75rem -0.5rem;
    position: absolute;
}
.link:focus-visible {
    outline: 1px solid var(--fg);
    outline-offset: 0.25rem;
}
.social {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem 1.25rem;
}
</style>
