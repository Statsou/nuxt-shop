<template>
  <article class="product-details">
    <div class="product-details__image-container">
      <NuxtImg
        class="product-details__image"
        :src="product.image"
        :alt="product.title"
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
          <h3>{{ product.title }}</h3>
          <Chip
            class="product-details__chip-stock"
            :class="[
              'product-details__chip-stock',
              !product.stock && 'product-details__chip-stock--out'
            ]"
            :tag="product.stock ? 'in stock' : 'Out'"
          />
        </div>
        <div class="product-details__group product-details__group--description-title">
          <Stars
            class="product-details__stars"
            :rating="product.rating"
          />
          <dl>
            <dt>SKU:</dt>
            <dd>{{ product.sku }}</dd>
          </dl>
        </div>
        <div class="product-details__group">
          <div class="product-details__price">
            <span>${{ product.price }}</span>
            <span>${{ discountedPrice }}</span>
          </div>
          <Chip
            class="product-details__chip-discount"
            :tag="`${product.discount}% off`"
          />
        </div>
      </div>

      <div class="product-details__section">
        <div class="product-details__group product-details__group--variant">
          <span v-if="product.brand">Brand: {{ product.brand }}</span>

          <div class="product-details__social">
            <span>Share item:</span>
            <ul class="product-details__list">
              <li
                :class="['product-details__item', link.platform && `product-details__item--${link.platform}`]"
                v-for="link in product.socialLinks"
                :key="link.platform"
              >
                {{ link.url }}
              </li>
            </ul>
          </div>
        </div>
        <p>
          {{ product.description }}
        </p>
      </div>

      <div class="product-details__section">
        <div class="product-details__group product-details__group--variant">
          <Counter v-model="quantity"/>
          <button class="product-details__buy-button button-primary">Add to Cart</button>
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
          <div>
            <dt>Category:</dt>
            <dd>{{ product.category }}</dd>
          </div>
          <div>
            <dt>Tags:</dt>
            <dd>
              <ul class="product-details__list">
                <li class="product-details__item" v-for="tag in product.tags" :key="tag">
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
  interface Product {
    id: number
    sku: string
    title: string
    description: string
    tags?: string[]
    socialLinks?: {
      platform: string
      url: string
    }[]
    brand?: string
    price: number
    rating: number
    stock?: number
    discount: number
    image?: string
    category?: string
  }

  const quantity = ref(1)
  const buyButton = ref<HTMLButtonElement | null>(null)
  const product = ref<Product>({
    id: 1,
    sku: '2,51,594',
    title: 'Chinese Cabbage',
    description: 'Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Nulla nibh diam, blandit vel consequat nec, ultrices et ipsum. Nulla varius magna a consequat pulvinar.',
    tags: [
      'Vegetables',
      'Healthy',
      'Chinese',
      'Cabbage',
      'Green Cabbage'
    ],
    socialLinks: [
      {
        platform: 'facebook',
        url: '#'
      },
      {
        platform: 'twiter',
        url: '#'
      },
      {
        platform: 'pinterest',
        url: '#'
      },
      {
        platform: 'instagram',
        url: '#'
      }
    ],
    brand: 'Veget',
    price: 3.49,
    rating: 4.72,
    stock: 24,
    discount: 50,
    image: '/images/products-source/product-01.png',
    category: 'Vegetables'
  })
  const discountedPrice = computed(() => {
    return Math.round(
      product.value.price * (1 - product.value.discount / 100) * 100
    ) / 100
  })
  onMounted(async () => {
    await nextTick()
    buyButton.value?.focus()
  })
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
    gap: 12px;
  }

  &--title {
    margin: 0 0 12px;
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

.product-details__price {
  display: flex;
  align-items: center;
  margin: 0 12px 0 0;
  gap: 4px;

  & > span {
    &:first-child {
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
  gap: 10px;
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
  width: 100%;
}

.product-details__button {
  & > svg {
    stroke: $color-eerie-black;
    grid-row: span 2;
    width: 25px;
    height: 25px;
  }
}
</style>
