<script setup lang="ts">
const { asset } = usePublicUrl()
const COVER_TEXT_SRC = asset('/images/common/landscape-cover_text.svg')
const COVER_CIRCLE_SRC = asset('/images/common/landscape-cover_circle.svg')
const SQUARE_COUNT = 4
</script>

<template>
  <div id="rotate-plash" class="rotate-plash">
    <div class="container">
      <img :src="COVER_TEXT_SRC" role="presentation" class="cover-text">
      <img :src="COVER_CIRCLE_SRC" role="presentation" class="cover-phone">
      <div v-for="index in SQUARE_COUNT" :key="index" :class="`square n${index}`" />
    </div>
  </div>
</template>

<style scoped>
.square{animation:dotShift 2.4s var(--custom-ease-in-out) infinite paused;background-color:var(--c-pure-white);height:.5rem;inset:0 auto auto 0;position:absolute;transform:rotate(var(--rotate,0deg));width:.5rem}
.square.n1{left:var(--shift,0)}
.square.n2{inset:0 0 auto auto;top:var(--shift,0)}
.square.n3{inset:auto 0 0 auto;right:var(--shift,0)}
.square.n4{inset:auto auto 0 0;bottom:var(--shift,0)}
.cover-phone{animation:dotShift 2.4s var(--custom-ease-in-out) infinite paused;aspect-ratio:1;height:135%;inset:auto;-o-object-fit:contain;object-fit:contain;position:absolute;transform:rotate(var(--rotate,0deg));width:100%}
.cover-text{aspect-ratio:240/32;flex:none;height:2rem}
.container{height:calc(100% - 1rem);position:relative;width:calc(100% - 1rem)}
.container,.rotate-plash{align-items:center;display:flex;justify-content:center}
.rotate-plash{background-color:var(--color-black);inset:0;opacity:0;position:fixed;visibility:hidden;z-index:10000}
@keyframes dotShift{0%{--shift:0%;--rotate:0deg}75%{--shift: calc(100% - .5rem) ;--rotate:90deg}to{--shift: calc(100% - .5rem) ;--rotate:90deg}}
</style>
