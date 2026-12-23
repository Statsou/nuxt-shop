import type { SocialLink } from './social'

export interface Product {
  id: number
  image: string
  title: string
  price: number
  rating: number
  discount: number
}

export interface ProductDetails extends Product {
  sku: string
  brandId: number
  description: string
  category: string
  tags: string[]
  socialLinks: SocialLink[]
  stock: number
}

export interface CartProduct extends Product {
  quantity: number
}
