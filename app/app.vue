<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>

  <Modal />
</template>

<script setup lang="ts">
useHead({
  titleTemplate: (title) => {
    return title
      ? `${title} — Тестовый проект`
      : 'Тестовый проект'
  },
})
</script>

<style lang="scss" scoped>
/* Анимации для страниц */
.page-enter-active,
.page-leave-active {
  transition: all 0.4s;
}
.page-enter-from,
.page-leave-to {
  opacity: 0;
  filter: blur(1rem);
}

/* Анимации для лэйаута */
.layout-enter-active,
.layout-leave-active {
  transition: all 0.4s;
}

.layout-enter-from,
.layout-leave-to {
  opacity: 0;
  filter: blur(1rem);
}
</style>
