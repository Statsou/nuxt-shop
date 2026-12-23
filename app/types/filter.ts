export interface FilterSettings {
  categories: string[],
  popularTags: string[],
  priceRange: {
    min: number
    max: number
  },
  ratings: number[]
}
