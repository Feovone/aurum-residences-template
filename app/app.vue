<script setup lang="ts">
const MOBILE_UA = /Mobi|Android|iPhone|iPad|iPod/i
const MOBILE_CLASS = 'mobile-device'

useState<boolean>(STATE_KEY.firstLoad, () => true)
useState<boolean>(STATE_KEY.navigation, () => false)
const preloaderState = useState<boolean>(STATE_KEY.preloader, () => true)
const { lockScroll } = useScrollLock()

onMounted(() => {
  initViewportUnits()
  lockScroll(true)
  if (MOBILE_UA.test(navigator.userAgent)) document.body.classList.add(MOBILE_CLASS)
})
</script>

<template>
  <CommonCreditBar />
  <div class="wrap-app">
    <NuxtPage />
    <div id="master-preloader" class="master-preloader" />
    <CommonPreloader v-if="preloaderState" />
    <CommonShutter />
    <ClientOnly>
      <CommonLightboxModal />
      <Teleport to="body">
        <CommonRotatePlash />
      </Teleport>
    </ClientOnly>
  </div>
</template>

<style scoped>
.master-preloader{background:var(--g-navy);height:100dvh;left:0;position:fixed;top:0;width:100%;z-index:1002}
</style>
