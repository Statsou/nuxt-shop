import products from '../../data/products.json'
import { calculateDiscountedPrice } from '~~/shared/utils/calculate-discounted-price'

function getPopularTags() {
  const tags = products.flatMap(product => product.tags)

  const tagCounts = tags.reduce<Record<string, number>>((acc, tag) => {
    acc[tag] = (acc[tag] ?? 0) + 1
    return acc
  }, {})

  return Object.entries(tagCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 13)
    .map(([tag]) => tag)
}

function getPriceRange() {
  const prices = products.map(product => {
    return calculateDiscountedPrice(product.price, product.discount)
  })

  if (prices.length === 0) {
    return {
      min: 0,
      max: 0
    }
  }

  const firstPrice = prices[0]!

  const min = prices.reduce((acc, price) => {
    return Math.min(acc, price)
  }, firstPrice)

  const max = prices.reduce((acc, price) => {
    return Math.max(acc, price)
  }, firstPrice)

  return {
    min,
    max
  }
}

export default defineEventHandler(() => {
  const categories = [...new Set(products.map(product => product.category))]
  const ratings = [5, 4, 3, 2, 1]
  const popularTags = getPopularTags()
  const priceRange = getPriceRange()

  return {
    categories,
    ratings,
    popularTags,
    priceRange
  }
})
