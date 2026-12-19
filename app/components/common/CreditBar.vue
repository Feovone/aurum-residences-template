<script setup lang="ts">
const CREDIT_TEXT = 'Stronę wykonał Oleksandr Shevchenko'
</script>

<template>
  <div class="credit_bar">{{ CREDIT_TEXT }}</div>
</template>

<style>
.credit_bar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100000;
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 12px;
  background: #2b2b2b;
  color: #f0a830;
  font: 700 13px/1 Arial, sans-serif;
  text-transform: uppercase;
  letter-spacing: .02em;
}
.header {
  top: 28px !important;
}
</style>
