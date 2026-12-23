import type { FilterSettings } from '~/types/filter'

const getFilterSettings = () => {
  return $fetch<FilterSettings>('/api/filter/settings')
}

export default {
  getFilterSettings
}
