<template>
  <ul class="stars">
    <li class="stars__item" v-for="value in 5" :key="value">
      <Icon
        :class="[
          'stars__icon',
          value <= Math.floor(rating) && 'stars__icon--fill'
        ]"
        name="custom:star"
        mode="svg"
      />
    </li>
  </ul>
</template>

<script setup lang="ts">
  defineProps<{
    rating: number
  }>()
</script>

<style lang="scss" scoped>
.stars {
  display: flex;
  padding: 0;
  margin: 0 5px 0 0;
  gap: 3px;
  list-style-type: none;
}

.stars__item {
  display: flex;
}

.stars__icon {
  width: 15px;
  height: 15px;
  color: $color-cerebral-grey;

  &:deep(path) {
    fill: $color-cerebral-grey;
  }
}

.stars__icon--fill {
  &:deep(path) {
    fill: $color-american-orange;
  }
}
</style>
