<script setup lang="ts">
interface Props {
  url: string
  title: string
}

const COPIED_RESET_MS = 2000

const props = defineProps<Props>()
const copied = ref<boolean>(false)
const resetTimer = ref<ReturnType<typeof setTimeout>>()

const links = computed(() => shareLinks(props.url, props.title))

const copyLink = async (): Promise<void> => {
  try {
    await navigator.clipboard.writeText(props.url)
    copied.value = true
    clearTimeout(resetTimer.value)
    resetTimer.value = setTimeout(() => (copied.value = false), COPIED_RESET_MS)
  } catch {
    copied.value = false
  }
}

onBeforeUnmount(() => clearTimeout(resetTimer.value))
</script>

<template>
  <div class="share">
    <p class="t-label share-head" data-scroll-reveal-type="p">Share</p>
    <ul class="share-list" data-scroll-reveal-group="link">
      <li>
        <button type="button" class="t-label share-link" data-scroll-reveal-type="link" data-haptic="medium" @click="copyLink">
          <span aria-live="polite">{{ copied ? 'Copied' : 'Copy link' }}</span>
        </button>
      </li>
      <li v-for="link in links" :key="link.label">
        <a
          :href="link.href"
          class="t-label share-link"
          data-scroll-reveal-type="link"
          :target="isExternalHref(link.href) ? '_blank' : undefined"
          :rel="isExternalHref(link.href) ? 'noopener' : undefined"
        >{{ link.label }}</a>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.share{display:grid;gap:1rem}
@media (min-width:1024px){.share{position:sticky;top:calc(var(--header-h) + 1.5rem)}}
.share-head{color:var(--muted)}
.share-list{display:flex;flex-wrap:wrap;gap:.25rem}
@media (min-width:1024px){.share-list{align-items:start;flex-direction:column}}
@media (max-width:1023px){.share-list{gap:.5rem 1.5rem}}
.share-link{background:linear-gradient(currentColor,currentColor) 0 100%/0 1px no-repeat;color:var(--fg);display:inline-block;padding-block:.375rem;transition:background-size var(--dur-s) var(--custom-ease-out)}
@media (min-width:1024px)and (hover:hover){.share-link:hover{background-size:100% 1px}}
.share-link:focus-visible{outline:1px solid var(--fg);outline-offset:.25rem}
</style>
