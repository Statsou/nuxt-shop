<template>
  <section>
    <h2>Post {{ id }}</h2>

    <NuxtLink to="/">
      Домашняя
    </NuxtLink>
  </section>
</template>

<script setup lang="ts">
const route = useRoute()

const id = route.params.id

useHead({
  title: `Post ${id}`
})
</script>
