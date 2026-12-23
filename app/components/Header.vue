<template>
  <header class="header">
    <HeaderDescription />

    <div class="header__wrapper">
      <NuxtLink
        to="/"
        draggable="false"
      >
        <img
          class="header__logo"
          src="~/assets/img/logo/logo.svg"
          width="183"
          height="38"
          alt="Логотип - на главную"
        >
      </NuxtLink>

      <Search />

      <ul class="header__list">
        <li class="header__item">
          <button
            class="header__button"
            aria-label="View favorites products"
          >
            <Icon
              name="custom:heart"
              mode="svg"
            />
          </button>
        </li>
        <li class="header__item">
          <button
            class="header__button header__button--cart"
            aria-label="View cart"
          >
            <Icon
              name="custom:bag"
              mode="svg"
              stroke-width="1.5"
            />
            <span class="header__count" v-if="cart?.length > 0">{{ cart.length }}</span>
            <span class="header__label">Shopping cart:</span>
            <span class="header__price">${{ totalPrice.toFixed(2) }}</span>
          </button>
        </li>
      </ul>
    </div>

    <nav
      class="header__navigation"
      aria-label="Main navigation"
    >
      <ul class="header__navigation-list">
        <li class="header__navigation-item" v-for="item in navigation" :key="item.title">
          <NuxtLink
            class="header__navigation-link"
            :to="item.link"
            active-class="is-active"
            draggable="false"
          >
            {{ item.title }}
          </NuxtLink>
        </li>
      </ul>
    </nav>
  </header>
</template>

<script setup lang="ts">
const cartStore = useCartStore()
const { cart, totalPrice } = storeToRefs(cartStore)
const navigation = [
  {
    title: 'Home',
    link: '/'
  },
  {
    title: 'About Us',
    link: '/about'
  },
  {
    title: 'Contact Us',
    link: '/fetch-counter'
  },
]
</script>

<style lang="scss" scoped>
.header {
  display: flex;
  flex-direction: column;
  width: 100vw;
}

.header__wrapper {
  display: flex;
  justify-content: space-between;
  align-items: center;
  min-width: 68.8vw;
  padding: 24px;
  margin: 0 auto;
}

.header__list {
  position: relative;
  display: flex;
  padding: 0;
  margin: 0;
  list-style-type: none;
  align-items: center;
  gap: 30px;

  &::before {
    position: absolute;
    top: 0;
    left: 25%;
    width: 1px;
    height: 100%;

    background-color: $color-cerebral-grey;
    content: "";
  }
}

.header__button {
  position: relative;
  display: block;
  padding: 2px;

  align-items: center;
  text-align: start;

  background-color: transparent;
  border: none;
  user-select: none;

  & > svg {
    stroke: $color-eerie-black;
    grid-row: span 2;
    width: 25px;
    height: 25px;
  }

  &--cart {
    display: grid;
    grid-template-columns: 25px 1fr;
    grid-template-rows: repeat(fit-content);
    gap: 7px 10px;
  }

  &:not(:disabled) {
    cursor: pointer;
  }
}

.header__count {
  position: absolute;
  top: 0;
  left: 14px;

  font-size: 9px;
  line-height: 1;
  font-weight: 500;
  color: $color-default-white;

  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 18px;
  min-height: 18px;

  background-color: $color-japanese-laurel;
  border: 2px $color-default-white solid;
  border-radius: 50%;
}

.header__label {
  font-size: 11px;
  line-height: 1;
  font-weight: 500;
  color: $color-thunder;
}

.header__price {
  font-size: 14px;
  line-height: 1;
  font-weight: 500;
  color: $color-eerie-black;
}

.header__navigation {
  margin: 0 auto;
  min-width: 68.8vw;
}

.header__navigation-list {
  display: flex;
  gap: 32px;
  padding: 0;
  margin: 0;

  list-style-type: none;
}

.header__navigation-link {
  font-weight: 500;
  color: $color-grey;

  text-decoration: none;
  transition: color 0.2s ease-out;

  &.is-active {
    color: $color-bubble-green;
    cursor: default;
  }
}
</style>
