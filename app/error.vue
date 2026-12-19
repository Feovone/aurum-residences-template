<script setup lang="ts">
import type { NuxtError } from 'nuxt/app'
import type { ScriptTitle } from '#shared/types/common'

const NOT_FOUND = 404
const INTERNAL_PATH_SELECTOR = 'a[href^="/"]'
const FAILURE_TITLE: ScriptTitle = { script: 'Sorry', text: 'Something went wrong' }

const props = defineProps<{ error: NuxtError }>()

const isNotFound = computed(() => props.error.statusCode === NOT_FOUND)
const { initCommonAnimations, removeMasterPreloader } = useAnimations()
const { lockScroll } = useScrollLock()
const preloaderState = useState<boolean>(STATE_KEY.preloader, () => false)

onMounted(() => {
  document.querySelectorAll('.page-ghost').forEach((ghost) => ghost.remove())
  removeMasterPreloader()
  preloaderState.value = false
  lockScroll(false)
  initCommonAnimations()
})

const onClick = (event: MouseEvent): void => {
  const link = (event.target as Element | null)?.closest(INTERNAL_PATH_SELECTOR)
  if (!link) return
  event.preventDefault()
  clearError({ redirect: link.getAttribute('href') ?? '/' })
}
</script>

<template>
  <CommonCreditBar />
  <div class="wrap-app" @click="onClick">
    <CommonNotFound v-if="isNotFound" />
    <CommonNotFound v-else :title="FAILURE_TITLE" :code="error.statusCode" />
  </div>
</template>
