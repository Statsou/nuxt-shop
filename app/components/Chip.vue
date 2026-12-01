<template>
  <span :class="['chip', selected && 'chip--checked']">{{ tag }}</span>
</template>

<script setup lang="ts">
  const {
    tag,
    selected = false
  } = defineProps<{
    tag: string,
    selected?: boolean
  }>()
</script>

<style lang="scss" scoped>
.chip {
  font-size: 14px;
  line-height: 1;
  color: $color-eerie-black;

  display: inline-block;
  padding: 8px 16px;

  align-self: center;

  background-color: $color-bleached-silk;
  border-radius: 30px;
  transition:
    background-color 0.2s ease,
    color 0.2s ease;

  &--checked {
    color: $color-default-white;
    background-color: $color-bubble-green;
  }
}
</style>
