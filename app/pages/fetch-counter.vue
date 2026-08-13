<template>
  <section>
    <h1>Test Fetch with counter</h1>
    <span>{{ counter }}</span>
    <div>
      <span>{{ status }}</span>
    </div>
    <div>
      <button @click="decrement">
        <span>-</span>
      </button>
      <button @click="increment">
        <span>+</span>
      </button>
    </div>

    <NuxtLink to="/">
      Домашняя
    </NuxtLink>
  </section>
</template>

<script setup lang="ts">
const {
  data: counter,
  status
} = await useFetch<number>('/api/counter', {
  default: () => 0
})

async function increment() {
  const result = await $fetch('/api/counter/increment', {
    method: 'POST'
  })

  counter.value = result.counter
}

async function decrement() {
  const result = await $fetch('/api/counter/decrement', {
    method: 'POST'
  })

  counter.value = result.counter
}
</script>

<style lang="scss" scoped>
h1 {
  font-family: "Inter", sans-serif;
  color: teal;
}

div {
  display: flex;
  gap: 20px;
}

button {
  font-family: "Inter", sans-serif;
  font-weight: 500;
  color: white;

  display: flex;
  justify-content: center;
  align-items: center;

  min-width: 30px;
  min-height: 30px;
  padding: 4px 6px;

  background-color: $blue;
  border: none;
  border-radius: 7px;

  &:not(:disabled) {
    cursor: pointer;
  }

  &:hover {
    opacity: 0.8;
    transition: opacity 0.2s ease;
  }

  &:active {
    transform: scale(0.95);
    transition: transform 0.2s ease;
  }
}
</style>
