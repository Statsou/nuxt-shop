<template>
  <section>
    <h2>Home Pages</h2>
    <ul>
      <li>
        <NuxtLink to="/about">
          О нас
        </NuxtLink>
      </li>
      <li>
        <NuxtLink to="/other">
          Другой layout
        </NuxtLink>
      </li>
      <li>
        <NuxtLink to="/fetch-counter">
          Тест Фетча
        </NuxtLink>
      </li>
    </ul>

    <ul>
      <li v-for="postId in postIds" :key="postId">
        <NuxtLink :to="`/posts/${postId}`">
          link post {{ postId }}
        </NuxtLink>
      </li>
    </ul>
  </section>
</template>

<script setup lang="ts">
const postIds = ['1', '2']

useHead({
  title: 'Главная',
  meta: [
    {
      name: 'home',
      content: 'Инфо',
    }
  ]
})
</script>

<style lang="scss" scoped>
h2 {
  color: $primary;
}
</style>
