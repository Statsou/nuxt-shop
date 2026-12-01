import type { Component } from 'vue'

export const useModalStore = defineStore('modal', () => {
  const isOpen = ref(false)
  const component = shallowRef<Component | null>(null)

  function open(modalComponent: Component) {
    component.value = modalComponent
    isOpen.value = true
  }

  function close() {
    component.value = null
    isOpen.value = false
  }

  return {
    isOpen,
    component,
    open,
    close
  }
})
