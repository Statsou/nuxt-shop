<template>
  <h1>Ошибка {{ error.statusCode }}</h1>
  <p>{{ error.statusMessage }}</p>
</template>

<script setup lang="ts">
const props = defineProps<{
  error: {
    statusCode: number,
    statusMessage: string
  }
}>()

// defineProps({
//   statusCode: {
//     type: Number || null,
//     default: null,
//   },
//   statusMessage: {
//     type: String,
//     default: 'Что-то пошло не так',
//   }
// })
</script>
