<template>
  <label :class="['radio', !unstyled && 'radio--default']">
    <input
      class="visually-hidden"
      type="radio"
      :checked="modelValue === value"
      :value="value"
      :name="name"
      :disabled="disabled"
      @click="onClick"
      :aria-label="accessibleLabel"
    >
    <span class="radio__toggle"></span>
    <slot></slot>
  </label>
</template>

<script setup lang="ts">
  const props = defineProps<{
    name?: string,
    value: string | number | boolean,
    disabled?: boolean,
    modelValue: string | number | boolean | null,
    ariaLabel?: string,
    unstyled?: boolean
  }>()

  const accessibleLabel = computed(
    () => props.ariaLabel ?? String(props.value)
  )

  const emit = defineEmits<{
    'update:modelValue': [value: string | number | boolean | null]
  }>()

  function onClick() {
    let newValue: typeof props.modelValue = null

    if (props.modelValue !== props.value) {
      newValue = props.value
    }

    emit('update:modelValue', newValue)
  }
</script>

<style lang="scss" scoped>
.radio {
  cursor: pointer;
  user-select: none;
}

.radio--default {
  display: flex;
  width: 100%;
  gap: 8px;

  & > .radio__toggle {
    position: relative;

    display: inline-block;
    width: 20px;
    height: 20px;

    background-color: transparent;
    border: 1px $color-cerebral-grey solid;
    border-radius: 50%;
    box-sizing: border-box;
    transition:
      background-color 0.2s ease,
      border-color 0.2s ease;

    &::before {
      position: absolute;
      top: 18%;
      left: 18%;

      display: inline-block;
      width: 12px;
      height: 12px;

      background-color: $color-bubble-green;
      border-radius: 50%;
      opacity: 0;
      transition: opacity 0.2s ease;
      content: '';
    }
  }

  & > span {
    font-size: 14px;
    color: $color-eerie-black;

    display: flex;
    align-items: center;
  }

  & > input {
    margin: 0;
  }

  & > input:checked {
    & + span {
      border: 1px $color-bubble-green solid;

      &::before {
        opacity: 1;
      }
    }
  }
}
</style>
