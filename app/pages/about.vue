<template>
  <section>
    <h2>About</h2>
    <NuxtLink to="/">
      Домашняя
    </NuxtLink>
  </section>
</template>

<script setup lang="ts">
useHead({
  // title: 'О нас',
  meta: [
    {
      name: 'description',
      content: 'Информация о нашей компании'
    },
  ],
})

// onBeforeMount(error)

// function error(): void {
//   throw createError({
//     statusCode: 404,
//     statusMessage: 'Тестовая ошибка',
//     fatal: true
//   })
// }
</script>
