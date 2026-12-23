import type { Product, ProductDetails } from '~/types/product'

const getProducts = () => {
  return $fetch<Product[]>('/api/products')
}

const getProductDetails = (id: number) => {
  return $fetch<ProductDetails>(`/api/products/${id}`)
}


export default {
  getProducts,
  getProductDetails
}
