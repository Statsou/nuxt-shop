<template>
  <div class="range-slider">
    <div
      class="range-slider__track"
      ref="sliderTrack"
      @pointerdown.prevent="onTrackClick"
      :style="{
        '--range-left': `${minPosition}%`,
        '--range-width': `${maxPosition - minPosition}%`
      }"
    ></div>

    <div
      class="range-slider__thumb range-slider__thumb--min"
      @pointerdown.stop.prevent="onPointerDown('min', $event)"
      @pointermove="onPointerMove"
      @pointerup="onPointerUp"
      @pointercancel="onPointerUp"
      @keydown="onKeyDown('min', $event)"
      ref="minThumb"
      role="slider"
      tabindex="0"
      :aria-valuemin="min"
      :aria-valuemax="roundToStep(internalMaxValue)"
      :aria-valuenow="roundToStep(internalMinValue)"
      :aria-valuetext="props.ariaValueText?.(roundToStep(internalMinValue))"
      aria-orientation="horizontal"
      aria-label="Нижняя граница"
      :style="{ left: `calc(${minPosition}% - 9px)` }"
    ></div>
    <div
      class="range-slider__thumb range-slider__thumb--max"
      @pointerdown.stop.prevent="onPointerDown('max', $event)"
      @pointermove="onPointerMove"
      @pointerup="onPointerUp"
      @pointercancel="onPointerUp"
      @keydown="onKeyDown('max', $event)"
      ref="maxThumb"
      role="slider"
      tabindex="0"
      :aria-valuemin="roundToStep(internalMinValue)"
      :aria-valuemax="max"
      :aria-valuenow="roundToStep(internalMaxValue)"
      :aria-valuetext="props.ariaValueText?.(roundToStep(internalMaxValue))"
      aria-orientation="horizontal"
      aria-label="Верхняя граница"
      :style="{ left: `calc(${maxPosition}% - 9px)` }"
    ></div>
  </div>
</template>

<script setup lang="ts">
  const props = withDefaults(defineProps<{
    min: number
    max: number
    minValue: number
    maxValue: number
    step?: number
    ariaValueText?: (value: number) => string
  }>(), {
    step: 1
  })

  const emit = defineEmits<{
    'update:minValue': [value: number]
    'update:maxValue': [value: number]
  }>()

  const INTERNAL_STEP = 0.001

  const internalMinValue = ref(props.minValue)
  const internalMaxValue = ref(props.maxValue)

  const minPosition = computed(() => {
    if (props.max <= props.min) return 0
    return ((internalMinValue.value - props.min) / (props.max - props.min)) * 100
  })

  const maxPosition = computed(() => {
    if (props.max <= props.min) return 100
    return ((internalMaxValue.value - props.min) / (props.max - props.min)) * 100
  })

  const sliderTrack = ref<HTMLElement | null>(null)
  const activeThumb = ref<'min' | 'max' | null>(null)

  function roundToStep(value: number) {
    if (props.step <= 0) return value

    return props.min +
      Math.floor((value - props.min) / props.step) * props.step
  }

  function onPointerDown(thumb: 'min' | 'max', e: PointerEvent) {
    const target = e.currentTarget as HTMLElement

    activeThumb.value = thumb
    target.setPointerCapture(e.pointerId)
    updateThumbValue(thumb, e.clientX)
  }
  function onPointerMove(e: PointerEvent) {
    if (!activeThumb.value) return

    updateThumbValue(activeThumb.value, e.clientX)
  }
  function onPointerUp() {
    activeThumb.value = null
  }

  function updateThumbValue(thumb: 'min' | 'max', clientX: number) {
    const track = sliderTrack.value
    if (!track || props.max <= props.min) return

    const rect = track.getBoundingClientRect()
    if (rect.width === 0) return

    // Положение курсора относительно трека: от 0 до 1
    const percent = Math.max(
      0,
      Math.min(1, (clientX - rect.left) / rect.width)
    )

    // Переводим процент в значение диапазона
    const rawValue = props.min + percent * (props.max - props.min)
    const internalValue = props.min + Math.round((rawValue - props.min) / INTERNAL_STEP) * INTERNAL_STEP

    const value = roundToStep(internalValue)

    if (thumb === 'min') {
      internalMinValue.value = Math.max(
        props.min,
        Math.min(internalValue, internalMaxValue.value)
      )

      emit('update:minValue', Math.min(
        value,
        roundToStep(internalMaxValue.value)
      ))
    } else {
      internalMaxValue.value = Math.min(
        props.max,
        Math.max(internalValue, internalMinValue.value)
      )

      emit('update:maxValue', Math.max(
        value,
        roundToStep(internalMinValue.value)
      ))
    }
  }

  const minThumb = ref<HTMLElement | null>(null)
  const maxThumb = ref<HTMLElement | null>(null)

  function onTrackClick(e: PointerEvent) {
    const track = sliderTrack.value
    if (!track || props.max <= props.min) return

    const rect = track.getBoundingClientRect()
    if (rect.width === 0) return

    const percent = Math.max(
      0,
      Math.min(1, (e.clientX - rect.left) / rect.width)
    )

    const value = props.min + percent * (props.max - props.min)
    const distanceToMin = Math.abs(value - internalMinValue.value)
    const distanceToMax = Math.abs(value - internalMaxValue.value)

    let thumb: 'min' | 'max'

    if (internalMinValue.value === internalMaxValue.value) {
      thumb = value >= internalMinValue.value ? 'max' : 'min'
    } else {
      thumb = distanceToMin <= distanceToMax ? 'min' : 'max'
    }

    const target = thumb === 'min' ? minThumb.value : maxThumb.value

    if (!target) return

    activeThumb.value = thumb

    target.setPointerCapture(e.pointerId)
    updateThumbValue(thumb, e.clientX)
  }
  function onKeyDown(thumb: 'min' | 'max', e: KeyboardEvent) {
    if (props.step <= 0) return

    const step = props.step
    const currentValue = thumb === 'min'
      ? internalMinValue.value
      : internalMaxValue.value

    let value: number

    switch (e.key) {
      case 'ArrowLeft':
      case 'ArrowDown':
        value = currentValue - step
        break

      case 'ArrowRight':
      case 'ArrowUp':
        value = currentValue + step
        break

      case 'Home':
        value = props.min
        break

      case 'End':
        value = props.max
        break

      default:
        return
    }

    e.preventDefault()

    if (thumb === 'min') {
      const nextValue = Math.max(
        props.min,
        Math.min(value, internalMaxValue.value)
      )

      internalMinValue.value = nextValue
      emit('update:minValue', Math.min(
        roundToStep(nextValue),
        roundToStep(internalMaxValue.value)
      ))
    } else {
      const nextValue = Math.min(
        props.max,
        Math.max(value, internalMinValue.value)
      )

      internalMaxValue.value = nextValue
      emit('update:maxValue', Math.max(
        roundToStep(nextValue),
        roundToStep(internalMinValue.value)
      ))
    }
  }
</script>

<style lang="scss" scoped>
.range-slider {
  position: relative;
  display: flex;
  align-items: center;
  user-select: none;
  touch-action: none;
}

.range-slider__track {
  position: relative;

  width: 100%;
  height: 6px;

  background-color: $color-cold-morning;
  border-radius: 15px;
  cursor: pointer;

  &::before {
    position: absolute;
    top: 0;
    left: var(--range-left);

    width: var(--range-width);
    height: 100%;
    border-radius: 15px;

    background-color: $color-bubble-green;
    content: "";
  }
}

.range-slider__thumb {
  position: absolute;
  left: 0;

  width: 18px;
  height: 18px;

  background-color: $color-default-white;
  border: 2px $color-bubble-green solid;
  border-radius: 50%;
  box-sizing: border-box;
  cursor: pointer;

  z-index: 1;

  // &--max {
  //   left: auto;
  //   right: 0;
  // }
}
</style>
