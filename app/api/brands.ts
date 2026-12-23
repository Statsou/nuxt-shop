import type { Brand } from '~/types/brand'

const getBrandById = (id: number) => {
  return $fetch<Brand>(`/api/brands/${id}`)
}

export default {
  getBrandById
}
