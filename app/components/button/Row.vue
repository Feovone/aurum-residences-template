<template>
  <div class="button-row"><slot /></div>
</template>

<style scoped>
.button-row {
    display: flex;
    gap: 0.5rem;
    grid-template-columns: 1fr;
}
@media (min-width: 1024px) {
    .button-row {
        flex-wrap: wrap;
    }
}
@media (max-width: 1023px) {
    .button-row {
        display: grid;
    }
}
.button-row > .action {
    width: auto;
}
@media (max-width: 1023px) {
    .button-row > .action {
        width: 100%;
    }
}
</style>
