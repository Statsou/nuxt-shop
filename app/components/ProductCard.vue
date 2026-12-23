<template>
  <article class="product-card">
    <!-- v-if image, v-else заглушка изображения -->
    <button
      class="product-card__image-button"
      type="button"
      aria-label="Show the full description"
      @click="openDetails(ProductDetails, product.id)"
    >
      <NuxtImg
        class="product-card__image"
        :src="product.image"
        :alt="product.title"
        draggable="false"
        width="302"
        height="302"
        densities="1x 2x"
        format="webp"
        quality="80"
        loading="lazy"
      />
    </button>

    <div class="product-card__description">
      <h3>{{ product.title }}</h3>
      <span>${{ discountedPrice.toFixed(2) }}</span>
      <Stars
        class="product-card__stars"
        :rating="product.rating"
      />
      <button
        class="product-card__button"
        type="button"
        aria-label="Add product to cart"
        @click="addProductInCart"
      >
        <Icon
          name="custom:bag"
          mode="svg"
          stroke-width="1.5"
        />
      </button>
    </div>
  </article>
</template>

<script setup lang="ts">
import ProductDetails from './ProductDetails.vue'
import type { Product } from '~/types/product.ts'
import { calculateDiscountedPrice } from '~~/shared/utils/calculate-discounted-price'

const props = defineProps<{
  product: Product
}>()

const modalStore = useModalStore()
const productsStore = useProductsStore()
const cartStore = useCartStore()
const { open } = modalStore

const discountedPrice = computed(() => {
  return calculateDiscountedPrice(props.product.price, props.product.discount)
})

function openDetails(component: Component, id: number) {
  productsStore.getCurrentProductsDetails(id)
  open(component)
}

function addProductInCart() {
  props.product && cartStore.addItem(props.product, 1)
}
</script>

<style lang="scss" scoped>
.product-card {
  padding: 4px;

  border: 1px $color-cold-morning solid;
  border-radius: 10px;
}

.product-card__description {
  display: grid;
  grid-template-columns: 1fr 40px;
  align-items: center;
  padding: 11px;

  gap: 6px;

  & > h3 {
    font-size: 14px;
    line-height: 1;
    font-weight: 400;
    color: $color-thunder;
    margin: 0;
  }

  & > span {
    font-size: 16px;
    line-height: 1;
    font-weight: 500;
    color: $color-eerie-black;
  }
}

.product-card__stars {
  gap: 2px;

  :deep(svg) {
    width: 10px;
    height: 10px;
  }
}

.product-card__image-button {
  width: 15.7vw;
  height: 15.7vw;
  padding: 0;
  margin: 0 0 1px;
  border: none;
  background-color: transparent;
  user-select: none;

  &:not(:disabled) {
    cursor: pointer;
  }
}

.product-card__image {
  width: 100%;
  height: 100%;
  object-fit: cover;

  &:focus-visible {
    opacity: 0.5;
  }
}

.product-card__button {
  padding: 10px 12px;
  grid-column: 2;
  grid-row: 1 / span 3;

  background-color: $color-bleached-silk;
  border: none;
  border-radius: 50%;
  transition: background-color 0.2s ease;

  & > svg {
    stroke: $color-eerie-black;
    width: 16px;
    height: 16px;
    transition: stroke 0.2s ease;
  }

  &:not(:disabled) {
    cursor: pointer;
  }

  @include hover-focus-button {
    background-color: $color-bubble-green;

    & > svg {
      stroke: $color-default-white;
    }
  }

  &:active {
    background-color: $color-japanese-laurel;
    transition: background-color 0.2s ease;

    & > svg {
      stroke: $color-default-white;
    }
  }
}
</style>
