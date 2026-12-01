<template>
  <label :class="['checkbox', !unstyled && 'checkbox--default']">
    <input
      class="visually-hidden"
      type="checkbox"
      :checked="modelValue.includes(value)"
      :value="value"
      :name="name"
      :disabled="disabled"
      @change="onChange"
      :aria-label="accessibleLabel"
    >
    <span class="checkbox__toggle"></span>
    <slot></slot>
  </label>
</template>

<script setup lang="ts">
  const props = defineProps<{
    name?: string,
    value: string | number | boolean | object,
    disabled?: boolean,
    modelValue: (string | number | boolean | object)[],
    ariaLabel?: string,
    unstyled?: boolean
  }>()

  const accessibleLabel = computed(
    () => props.ariaLabel ?? String(props.value)
  )

  const emit = defineEmits<{
    'update:modelValue': [value: (string | number | boolean | object)[]]
  }>()

  function onChange(event: Event) {
    const target = event.target

    if (!(target instanceof HTMLInputElement)) return

    let newValue = [...props.modelValue]

    if (target.checked) {
      if (!newValue.includes(props.value)) {
        newValue.push(props.value)
      }
    } else {
      newValue = newValue.filter(value => value !== props.value)
    }

    emit('update:modelValue', newValue)
  }
</script>

<style lang="scss" scoped>
.checkbox {
  cursor: pointer;
  user-select: none;
}

.checkbox--default {
  display: flex;
  align-items: center;
  width: 100%;
  gap: 8px;

  & > .checkbox__toggle {
    position: relative;

    display: inline-block;
    width: 20px;
    height: 20px;

    background-color: transparent;
    border: 1px $color-cerebral-grey solid;
    border-radius: 3px;
    box-sizing: border-box;
    transition:
      background-color 0.2s ease,
      border-color 0.2s ease;

    &::before {
      position: absolute;
      top: 5px;
      left: 4px;

      display: inline-block;
      width: 11px;
      height: 10px;

      mask-image: url("@/assets/icons/check-mark.svg");
      -webkit-mask-image: url("@/assets/icons/check-mark.svg");
      mask-repeat: no-repeat;
      -webkit-mask-repeat: no-repeat;
      mask-size: contain;
      -webkit-mask-size: contain;

      background-color: $color-default-white;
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
      background-color: $color-bubble-green;
      border: 1px $color-bubble-green solid;

      &::before {
        opacity: 1;
      }
    }
  }
}
</style>
