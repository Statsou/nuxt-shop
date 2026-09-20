<template>
  <section class="shop">
    <h1 class="visually-hidden">Каталог товаров</h1>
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
  title: 'Каталог товаров',
  meta: [
    {
      name: 'description',
      content: 'Каталог товаров нашего магазина',
    },
  ],
})
</script>

<style lang="scss" scoped>
</style>
