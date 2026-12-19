<script setup lang="ts">
import type { ServicesPageContent } from '#shared/types/services'

interface Props {
  id?: string
  block: ServicesPageContent['askAi']
  service: string
  summary: string
  updated: { label: string, date: string }
}

const props = withDefaults(defineProps<Props>(), { id: undefined })

const ASSISTANTS = [
  { label: 'ChatGPT', url: 'https://chatgpt.com/?q=' },
  { label: 'Claude', url: 'https://claude.ai/new?q=' },
  { label: 'Perplexity', url: 'https://www.perplexity.ai/?q=' },
] as const
const SERVICE_TOKEN = '{service}'
const SUMMARY_TOKEN = '{summary}'
const UPDATED_FORMAT: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }

const query = computed(() => encodeURIComponent(
  props.block.prompt.replace(SERVICE_TOKEN, props.service).replace(SUMMARY_TOKEN, props.summary),
))
const updatedText = computed(() => new Date(props.updated.date).toLocaleDateString('en-US', UPDATED_FORMAT))
</script>

<template>
  <section :id="props.id" data-tone="light" class="section">
    <div class="seg-pad inner">
      <UiSectionMeta />
      <div class="body">
        <UiTitle :script="props.block.title.script" :text="props.block.title.text" />
        <p class="t-p text" data-scroll-reveal-type="p">{{ props.block.text }}</p>
        <div class="links">
          <ButtonAction
            v-for="assistant in ASSISTANTS"
            :key="assistant.label"
            data-scroll-reveal-type="ctn"
            :href="assistant.url + query"
            target="_blank"
            rel="noopener noreferrer"
          >
            {{ assistant.label }}
          </ButtonAction>
        </div>
        <p class="t-metadata updated" data-scroll-reveal-type="p">
          {{ props.updated.label }} <time :datetime="props.updated.date">{{ updatedText }}</time>
        </p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.section{background:var(--c-white)}
.inner{padding-bottom:var(--s-sec)}
.body{display:grid;gap:var(--s-lab);justify-items:center;padding-top:var(--s-head);text-align:center}
.text{max-width:44ch}
.links{display:flex;flex-wrap:wrap;gap:.75rem;justify-content:center}
.updated{color:var(--muted)}
</style>
