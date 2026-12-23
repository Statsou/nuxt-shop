import type { CartProduct, Product } from '~/types/product'
import { calculateDiscountedPrice } from '~~/shared/utils/calculate-discounted-price'

export const useCartStore = defineStore('cart', () => {
  const cart = ref<CartProduct[]>([])

  const totalPrice = computed(() => {
    const total = cart.value.reduce((total, product) => {
      return total + (calculateDiscountedPrice(product.price, product.discount) * product.quantity)
    }, 0)

    return Math.round(total * 100) / 100
  })

  function addItem(product: Product, quantity: number) {
    const currentItem = cart.value.find(item => item.id === product.id)

    if (currentItem) {
      currentItem.quantity += quantity
      return
    }

    cart.value.push({
      ...product,
      quantity
    })
  }

  function removeItem(id: number) {
    const index = cart.value.findIndex(item => item.id === id)

    if (index !== -1) {
      cart.value.splice(index, 1)
    }
  }

  function updateItemQuantity(id: number, quantity: number) {
    const cartItem = cart.value.find(item => item.id === id)

    if (cartItem) {
      cartItem.quantity = quantity
    }
  }

  return {
    cart,
    totalPrice,
    addItem,
    removeItem,
    updateItemQuantity
  }
})
