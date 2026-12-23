<template>
  <div class="counter">
    <button
      class="counter__button counter__button--decrement"
      aria-label="Уменьшить значение"
      :disabled="model <= 1"
      @click="decrement"
    ></button>
    <input
      class="counter__value"
      v-model.number="model"
      aria-label="Значение"
      name="counter"
      type="number"
      :id="id"
      :min="MIN_VALUE"
      :max="MAX_VALUE"
      step="1"
      @update:model-value="handleInput"
    />
    <button
      class="counter__button counter__button--increment"
      aria-label="Увеличить значение"
      :disabled="model >= 9999"
      @click="increment"
    ></button>
  </div>
</template>

<script setup lang="ts">
const model = defineModel<number>({ default: 1 })

const MIN_VALUE = 1
const MAX_VALUE = 9999
const id = useId()

function increment() {
  model.value = Math.min(MAX_VALUE, model.value + 1)
}

function decrement() {
  model.value = Math.max(MIN_VALUE, model.value - 1)
}

function handleInput(input: number | string) {
  const number = Number(input)

  model.value = Number.isFinite(number)
    ? Math.min(MAX_VALUE, Math.max(MIN_VALUE, Math.floor(number)))
    : MIN_VALUE
}
</script>

<style lang="scss" scoped>
@use 'sass:color';

.counter {
  display: flex;
  align-items: center;
  gap: 3px;
  padding: 8px;

  background-color: transparent;
  border: 2px $color-cold-morning solid;
  border-radius: 25px;
}

.counter__button {
  position: relative;

  display: flex;
  justify-content: center;
  align-items: center;
  min-width: 34px;
  min-height: 34px;
  padding: 0;
  background-color: $color-bleached-silk;
  border: none;
  border-radius: 50%;
  transition: background-color 0.2s ease;
  cursor: pointer;

  &::before {
    position: absolute;

    width: 14px;
    height: 2px;
    background-color: $color-eerie-black;
    border-radius: 10px;

    transition: background-color 0.2s ease;
    content: "";
  }

  &--increment {
    &::after {
      position: absolute;

      width: 2px;
      height: 14px;
      background-color: $color-eerie-black;
      border-radius: 10px;

      transition: background-color 0.2s ease;
      content: "";
    }
  }

  &:disabled {
    opacity: 0.45;
    cursor: default;
  }

  @include hover-focus-button {
    background-color: $color-bubble-green;

    &::before,
    &::after {
      background-color: $color-default-white;
    }
  }

  &:active:not(:disabled) {
    background-color: color.adjust(
      $color-bubble-green,
      $lightness: -12%
    );

    &::before,
    &::after {
      background-color: $color-default-white;
    }
  }
}

.counter__value {
  font-size: 16px;
  line-height: 1;
  color: $color-eerie-black;

  max-width: 40px;

  text-align: center;

  border: none;
  outline: none;
  appearance: textfield;
  margin: 0;

  &::-webkit-inner-spin-button,
  &::-webkit-outer-spin-button {
    appearance: none;
    margin: 0;
  }
}
</style>
