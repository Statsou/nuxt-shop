<template>
  <section class="catalog">
    <h1 class="visually-hidden">Catalog</h1>
    <Filters class="catalog__filter" />

    <div class="catalog__list">
      <Products />
    </div>
  </section>
</template>

<script setup lang="ts">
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
.catalog {
  display: flex;
  justify-content: space-between;
  max-width: 68.8vw;
  padding: 32px;
  margin: 0 auto;
}

.catalog__filter {
  // Временно
  min-width: 16.2vw;
}
</style>
