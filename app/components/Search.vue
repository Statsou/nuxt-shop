<template>
  <form class="search">
    <label>
      <Icon
        class="search__icon"
        name="custom:search"
        mode="svg"
      />
      <input
        class="header__search-input"
        type="text"
        name="search"
        :placeholder="placeholder"
      />
    </label>
    <button
      class="header__search-submit"
      type="submit"
      @click.prevent="search"
    >
      <span>Search</span>
    </button>
  </form>
</template>

<script setup lang="ts">
  defineProps({
    placeholder: {
      type: String,
      default: 'Search'
    }
  })

  async function search() {
    console.log('Поиск')
  }
</script>

<style lang="scss" scoped>
.search {
  position: relative;
  display: flex;

  & > label {
    display: inline-block;
  }
}

.search__icon {
  position: absolute;
  padding: 12px 16px;
  stroke: $color-eerie-black;
}

.header__search-input {
  min-width: 20.8vw;
  padding: 12px 16px 12px 43px;

  border: 1px $color-elegant-ice solid;
  border-radius: 5px 0 0 5px;
  box-sizing: border-box;

  &::placeholder {
    font-family: 'Poppins', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    color: $color-grey;
  }
}

.header__search-submit {
  font-family: inherit;
  font-weight: 600;
  font-size: 14px;
  line-height: 14px;
  color: $color-default-white;

  padding: 14px 24px;

  background-color: $color-bubble-green;
  border: none;
  border-radius: 0 5px 5px 0;
  user-select: none;

  &:not(:disabled) {
    cursor: pointer;
  }
}
</style>
