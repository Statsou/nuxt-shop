<template>
  <article class="product-details" v-if="currentProduct">
    <div class="product-details__image-container">
      <NuxtImg
        class="product-details__image"
        :src="currentProduct.image"
        :alt="currentProduct.title"
        draggable="false"
        width="556"
        height="556"
        densities="1x 2x"
        format="webp"
        quality="80"
        loading="lazy"
      />
    </div>
    <div class="product-details__container">
      <div class="product-details__section">
        <div class="product-details__group product-details__group--title">
          <h3>{{ currentProduct.title }}</h3>
          <Chip
            class="product-details__chip-stock"
            :class="[
              'product-details__chip-stock',
              !currentProduct.stock && 'product-details__chip-stock--out'
            ]"
            v-if="'stock' in currentProduct"
            :tag="currentProduct.stock ? 'in stock' : 'Out'"
          />
        </div>
        <div class="product-details__group product-details__group--description-title">
          <Stars
            class="product-details__stars"
            :rating="currentProduct.rating"
          />
          <dl v-if="'sku' in currentProduct">
            <dt>SKU:</dt>
            <dd>{{ currentProduct.sku }}</dd>
          </dl>
        </div>
        <div class="product-details__group">
          <div class="product-details__price">
            <span v-if="currentProduct.discount !== 0">${{ currentProduct.price }}</span>
            <span>${{ discountedPrice }}</span>
          </div>
          <Chip
            class="product-details__chip-discount"
            v-if="currentProduct.discount !== 0"
            :tag="`${currentProduct.discount}% off`"
          />
        </div>
      </div>

      <div class="product-details__section">
        <div class="product-details__group product-details__group--variant">
          <div class="product-details__brand" v-if="'brandId' in currentProduct && brand">
            <span>Brand:</span>
            <a :href='brand.url' target="_blank" rel="noopener noreferrer">
              <NuxtImg
                class="product-details__brand-image"
                :src="brand.image"
                :alt="brand.name"
                draggable="false"
                width="56"
                height="56"
                loading="lazy"
              />
            </a>
          </div>

          <div class="product-details__social">
            <span>Share item:</span>
            <ul class="product-details__list" v-if="'socialLinks' in currentProduct">
              <li
                :class="['product-details__item', link.platform && `product-details__item--${link.platform}`]"
                v-for="link in currentProduct.socialLinks"
                :key="link.platform"
              >
                <a :href='link.url' target="_blank" rel="noopener noreferrer">
                  <span class="product-details__social-icon">
                    <Icon
                      :name="socialIcons[link.platform]"
                      mode="svg"
                    />
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </div>
        <p v-if="'description' in currentProduct">
          {{ currentProduct.description }}
        </p>
      </div>

      <div class="product-details__section">
        <div class="product-details__group product-details__group--variant">
          <Counter v-model="quantity"/>
          <button class="product-details__buy-button button-primary" @click="addProductInCart">
            <span>Add to Cart</span>
            <Icon
              name="custom:bag"
              mode="svg"
              stroke-width="2.5"
            />
          </button>
          <button
            class="product-details__button"
            aria-label="Add favorites products"
          >
            <Icon
              name="custom:heart"
              mode="svg"
            />
          </button>
        </div>
      </div>

      <div class="product-details__section">
        <dl>
          <div v-if="'category' in currentProduct">
            <dt>Category:</dt>
            <dd>{{ currentProduct.category }}</dd>
          </div>
          <div>
            <dt>Tags:</dt>
            <dd>
              <ul class="product-details__list" v-if="'tags' in currentProduct">
                <li class="product-details__item" v-for="tag in currentProduct.tags" :key="tag">
                  <span>{{ tag }}</span>
                </li>
              </ul>
            </dd>
          </div>
        </dl>
      </div>
    </div>
  </article>
</template>

<script setup lang="ts">
import type { SocialPlatform } from '~/types/social'
import type { Brand } from '~/types/brand'
import { calculateDiscountedPrice } from '~~/shared/utils/calculate-discounted-price'
import brandsApi from '@/api/brands'

const quantity = ref(1)
const buyButton = ref<HTMLButtonElement | null>(null)

const productsStore = useProductsStore()
const cartStore = useCartStore()
const { currentProduct } = storeToRefs(productsStore)

const brand = ref<Brand | null>(null)

watch(
  currentProduct,
  async (product) => {
    if (product && 'brandId' in product) {
      brand.value = await brandsApi.getBrandById(product.brandId)
    }
  },
  {
    immediate: true
  }
)

const discountedPrice = computed(() => {
  if (!currentProduct.value) return 0
  return calculateDiscountedPrice(currentProduct.value.price, currentProduct.value.discount)
})

const socialIcons: Record<SocialPlatform, string> = {
  facebook: 'custom:facebook',
  twitter: 'custom:twitter',
  pinterest: 'custom:pinterest',
  instagram: 'custom:instagram'
}

onMounted(async () => {
  await nextTick()
  buyButton.value?.focus()
})
onUnmounted(() => {
  productsStore.updateCurrentProductsDetails(null)
})

function addProductInCart() {
  if (currentProduct.value) {
    const product = productsStore.getCurrentProduct(currentProduct?.value?.id)

    product && cartStore.addItem(product, quantity.value)
  }
}
</script>

<style lang="scss" scoped>
.product-details {
  display: flex;

  padding: 40px;
  gap: 24px;

  background-color: $color-default-white;
  border-radius: 10px;
}

.product-details__image-container {
  display: flex;
  align-items: center;
  width: 29vw;
  max-width: 556px;
  max-height: 556px;
}

.product-details__image {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.product-details__section {
  position: relative;
  padding: 20px 0;

  &:first-child {
    padding: 0 0 20px;
  }

  &:last-child {
    padding: 20 0 0;
  }

  &:not(:last-child) {
    &::after {
      position: absolute;
      bottom: 0;
      left: 0;

      width: 100%;
      height: 1px;

      background-color: $color-cold-morning;
      border-radius: 5px;
      content: "";
    }
  }

  & > p {
    font-size: 14px;
    line-height: 1.5;
    color: $color-grey;

    max-width: 29.6vw;
    padding: 0;
    margin: 16px 0 3px;
  }

  & > dl {
    margin: 0;

    & > div {
      & > * {
        display: inline-block;
      }

      & > dt {
        font-size: 14px;
        font-weight: 500;
        color: $color-eerie-black;

        margin-right: 6px;
      }

      & > dd {
        font-size: 14px;
        color: $color-grey;

        margin: 0;
      }
    }
  }
}

.product-details__group {
  display: flex;

  &--variant {
    justify-content: space-between;
    align-items: center;
    gap: 12px;
  }

  &--title {
    margin: 0 0 12px;
    flex-wrap: wrap;
    padding-right: 35px;
  }

  &--description-title {
    margin: 0 0 20px;
  }

  & > h3 {
    font-size: 36px;
    line-height: 1;
    font-weight: 600;
    color: $color-eerie-black;

    margin: 0 6px 0 0;
  }

  & > dl {
    display: flex;
    margin: 0;

    & > dt {
      font-size: 14px;
      font-weight: 500;
      color: $color-eerie-black;

      margin-right: 6px;
    }

    & > dd {
      font-size: 14px;
      color: $color-grey;
      margin: 0;
    }
  }
}

.product-details__stars {
  margin: 0 30px 0 0;
}

.product-details__price {
  display: flex;
  align-items: center;
  margin: 0 12px 0 0;
  gap: 4px;

  & > span {
    &:first-child:not(:last-child) {
      font-size: 20px;
      line-height: 1;
      color: $color-tungled-web;
      text-decoration: line-through;
    }

    &:last-child {
      font-size: 24px;
      line-height: 1;
      font-weight: 500;
      color: $color-japanese-laurel;
    }
  }
}

.product-details__chip-stock {
  color: $color-japanese-laurel;

  padding: 4px 8px;

  text-transform: capitalize;

  background-color: rgba($color-lush-plains, 0.2);
  border-radius: 5px;
}

.product-details__chip-discount {
  font-size: 14px;
  line-height: 1.25;
  font-weight: 500;
  color: $color-fever;

  padding: 3px 10px;

  background-color: rgba($color-fever, 0.1);
  border-radius: 10px;
}

.product-details__social {
  color: $color-eerie-black;

  display: flex;
  align-items: center;
  gap: 10px;
}

.product-details__social-icon {
  display: flex;
  justify-content: center;
  align-items: center;
  min-width: 40px;
  min-height: 40px;

  border-radius: 50%;
  transition: background-color 0.2s ease;

  &:not(:disabled) {
    cursor: pointer;
  }

  & > svg {
    &:deep(path) {
      fill: $color-thunder;
      transition: fill 0.2s ease;
    }
  }

  @include hover-focus {
    background-color: $color-bubble-green;

    & > svg {
      &:deep(path) {
        fill: $color-default-white;
      }
    }
  }

  &:active {
    background-color: $color-japanese-laurel;

    & > svg {
      &:deep(path) {
        fill: $color-default-white;
      }
    }
  }
}

.product-details__brand {
  display: flex;
  align-items: center;
  gap: 8px;

  & > a {
    display: flex;
    cursor: pointer;
  }
}

.product-details__brand-image {
  width: 2.92vw;
  height: 100%;
}

.product-details__list {
  display: flex;

  padding: 0;
  margin: 0;
  gap: 6px;
  list-style-type: none;

  & dd {
    margin: 0;
  }
}

.product-details__buy-button {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  padding: 19px;

  border-radius: 30px;
  gap: 16px;

  & > svg {
    stroke: $color-default-white;
    width: 15px;
    height: 15px;
    transition: stroke 0.2s ease;
  }
}

.product-details__button {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 52px;
  min-width: 52px;
  padding: 0;


  background-color: rgba($color-lush-plains, 0.1);
  border: none;
  border-radius: 50%;
  transition: background-color 0.2s ease;

  & > svg {
    position: relative;
    top: 1px;
    left: 1px;

    stroke: $color-japanese-laurel;
    width: 23px;
    height: 19px;
  }

  &:not(:disabled) {
    cursor: pointer;
  }

  @include hover-focus-button {
    background-color: rgba($color-lush-plains, 0.2);
  }

  &:active {
    background-color: rgba($color-lush-plains, 0.3);
  }

  &:disabled {
    background-color: rgba($color-lush-plains, 0.05);

    & > svg {
      stroke: rgba($color-japanese-laurel, 0.4);
    }
  }
}
</style>
