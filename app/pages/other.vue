<template>
  <h2>Страница без хедера и футера</h2>
  <NuxtLink to="/">
    Домашняя
  </NuxtLink>
</template>

<script setup lang="ts">
definePageMeta({
  layout: 'other'
})
</script>
