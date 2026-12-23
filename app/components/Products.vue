<template>
  <section class="products">
    <h2 class="visually-hidden">Products</h2>
    <ul class="products__list">
      <li
        class="products__item"
        v-for="product in products"
        :key="product.id"
      >
        <ProductCard :product="product"/>
      </li>
    </ul>
  </section>
</template>

<script setup lang="ts">
// const { data: fetchedProducts } = await useFetch<Product[]>('/api/products', {
//   default: () => []
// })
const productsStore = useProductsStore()
const { products } = storeToRefs(productsStore)

await callOnce('products', () => productsStore.getProducts())

// productsStore.updateProducts(fetchedProducts.value)
</script>

<style lang="scss" scoped>
.products {
  margin: 0 auto;
}

.products__list {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  // display: flex;
  // justify-content: center;
  padding: 0;
  // padding: 12px 0;
  margin: 0;

  gap: 15px;
  flex-wrap: wrap;
  list-style-type: none;
}

// .products__item {
//   width: 16.2vw;
//   max-height: 22vw;
// }
</style>
