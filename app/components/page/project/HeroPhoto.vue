<script setup lang="ts">
import type { Image } from '#shared/types/common'

defineProps<{ image: Image }>()
</script>

<template>
  <div class="frame" data-parallax-w="" aria-hidden="true">
    <div class="layer" data-parallax-img-out="36.3636">
      <CommonPhoto :image="image" sizes="100vw" :parallax="false" priority class="photo" />
    </div>
  </div>
</template>

<style scoped>
.frame[data-parallax-w]{display:block;inset:0;overflow:clip;position:absolute;z-index:-2}
.layer[data-parallax-img-out]{height:110%;left:0;position:absolute;right:0;top:-10%;width:100%;will-change:transform}
.photo{height:100%;width:100%}

</style>
