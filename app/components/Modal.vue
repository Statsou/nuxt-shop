<template>
  <Transition
    name="modal__fade"
    @before-enter="beforeEnter"
    @enter="enter"
    @leave="leave"
  >
    <dialog
      v-if="isOpen"
      class="modal modal__overlay"
      ref="modal"
      :open="isOpen"
      aria-modal="true"
      @mousedown="handleMouseDown"
      @mouseup="handleMouseUp"
    >
      <div
        class="modal__content"
        ref="modalContent"
        @click.stop
      >
        <button
          class="modal__button-close"
          @click="closeModal"
          aria-label="Закрыть окно"
        >
          <Icon
            name="custom:cross"
            mode="svg"
          />
        </button>

        <div class="modal__body">
          <component :is="component" @vue:mounted="updatePadding"/>
        </div>
      </div>
    </dialog>
  </Transition>
</template>

<script setup lang="ts">
  import { focusTrap } from '~/services/focusTrap'
  import { nextTick } from 'vue'

  const modalStore = useModalStore()
  const { isOpen, component } = storeToRefs(modalStore)
  const { close } = modalStore

  const modalContent = ref<HTMLElement | null>(null)

  watch(isOpen, async (newValue) => {
    if (newValue) {
      window.addEventListener('keydown', keydownClose)

      await nextTick()

      if (isOpen.value && modalContent.value) {
        setDialogTitle()
        focusTrap.enable(modalContent.value)
        lockPageScroll()
      }
    } else {
      window.removeEventListener('keydown', keydownClose)
      focusTrap.disable()
      unlockPageScroll()
    }
  })
  function closeModal() {
    close()
  }

  function keydownClose(e: KeyboardEvent) {
    if (e.key === 'Escape') {
      closeModal()
    }
  }

  // Рассчет клика для отработки закрытия
  let mouseDownTarget: EventTarget | null = null

  function handleMouseDown(event: MouseEvent) {
    mouseDownTarget = event.target
  }

  function handleMouseUp(event: MouseEvent) {
    if (
      mouseDownTarget === event.currentTarget &&
      event.target === event.currentTarget
    ) {
      closeModal()
    }

    mouseDownTarget = null
  }

  // Расчет отступов для кнопки закрытия относительно компонента
  function updatePadding() {
    const componentEl = modalContent.value?.querySelector('.modal__body > *')

    if (!componentEl) return

    const styles = getComputedStyle(componentEl)

    modalContent.value?.style.setProperty('--padding-top', styles.paddingTop)
    modalContent.value?.style.setProperty('--padding-right', styles.paddingRight)
  }

  // Определение заголовка для dialog
  const modal = ref<HTMLElement | null>(null)

  function setDialogTitle() {
    const title = modalContent.value?.querySelector('h1, h2, h3')

    if (title) {
      const id = `modal-title-${crypto.randomUUID()}`
      title.id = id
      modal.value?.setAttribute('aria-labelledby', id)
    } else {
      console.warn('[Modal] Заголовок h1, h2 или h3 не найден. Используется fallback aria-label.')
      modal.value?.setAttribute('aria-label', 'Модальное окно')
    }
  }

  // Блокировка скролла
  function lockPageScroll() {
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth

    document.body.style.paddingRight = `${scrollbarWidth}px`
    document.body.style.overflow = 'hidden'
  }

  function unlockPageScroll() {
    document.body.style.removeProperty('overflow')
    document.body.style.removeProperty('padding-right')

    if (!document.body.style.length) {
      document.body.removeAttribute('style')
    }
  }

  // Анимация
  function beforeEnter(el: Element) {
    if (!(el instanceof HTMLElement)) return
    el.style.opacity = '0'
  }
  function enter(el: Element) {
    if (!(el instanceof HTMLElement)) return
    el.offsetHeight
    el.style.opacity = '1'
  }
  function leave(el: Element) {
    if (!(el instanceof HTMLElement)) return
    el.style.opacity = '0'
  }
</script>

<style lang="scss" scoped>
.modal {
  position: fixed;
  top: 0;
  left: 0;

  display: flex;
  justify-content: center;
  align-items: center;
  padding: 0;
  margin: 0;
  width: 100vw;
  height: 100vh;
  max-width: none;
  max-height: none;

  background-color: rgba($color: $color-eerie-black, $alpha: 0.7);
  border: none;
  transition: opacity 0.2s ease;
  cursor: pointer;

  z-index: 10;
}

.modal__content {
  position: relative;
  cursor: default;
}

.modal__body {
  display: flex;
}

.modal__button-close {
  position: absolute;
  top: var(--padding-top);
  right: var(--padding-right);

  display: flex;
  justify-content: center;
  align-items: center;
  padding: 0;
  margin: 0;
  background-color: transparent;
  border: none;
  transition: opacity 0.2s ease, transform 0.15s ease;
  z-index: 10;

  & > svg {
    mix-blend-mode: difference;
    stroke: $color-grey;
    width: 20px;
    height: 20px;
  }

  @include hover-focus-button {
    opacity: 0.7;
  }

  &:not(:disabled) {
    cursor: pointer;

    &:active {
      transform: scale(0.9);
    }
  }

  &:disabled {
    opacity: 0.35;
    pointer-events: none;
  }
}

.modal__fade-enter-active,
.modal__fade-leave-active {
  transition: opacity 0.3s ease, transform 0.3s ease;
}
</style>
