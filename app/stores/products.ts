import type { Product, ProductDetails } from '~/types/product'
import productsApi from '~/api/products'

export const useProductsStore = defineStore('products', () => {
  const isLoading = ref(false)
  const products = ref<Product[]>([])
  const currentProduct = ref<Product | ProductDetails | null>(null)

  async function getProducts() {
    isLoading.value = true

    try {
      products.value = await productsApi.getProducts()
    } catch (error) {
      console.error('Ошибка запроса списка продуктов:', error)
    } finally {
      isLoading.value = false
    }
  }

  function getCurrentProduct(id: number) {
    // const currentProduct = products.value.find(item => item.id === id)
    return products.value.find(item => item.id === id)
  }

  async function getCurrentProductsDetails(id: number) {
    const product = products.value.find(product => product.id === id)
    currentProduct.value = product ?? null

    try {
      const productDetails = await productsApi.getProductDetails(id)

      if (product) {
        currentProduct.value = {
          ...productDetails,
          ...product
        }
      } else {
        currentProduct.value = productDetails
      }
    } catch (error) {
      console.error('Не удалось получить продукт:', error)
    }
  }

  // function updateProducts(productsList: Product[]) {
  //   products.value = productsList
  // }

  function updateCurrentProductsDetails(product: Product | ProductDetails | null) {
    currentProduct.value = product
  }

  return {
    isLoading,
    products,
    currentProduct,
    getProducts,
    getCurrentProduct,
    getCurrentProductsDetails,
    // updateProducts,
    updateCurrentProductsDetails
  }
})
