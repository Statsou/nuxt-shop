import type { FilterSettings } from '~/types/filter'
import filterApi from '~/api/filter'

export const useFilterStore = defineStore('filter', () => {
  const filterSettings = ref<FilterSettings| null>(null)
  const isLoading = ref(false)

  async function getFilterSettings() {
    isLoading.value = true

    try {
      filterSettings.value = await filterApi.getFilterSettings()
    } catch (error) {
      console.error('Ошибка запроса получения настрое фильтра:', error)
    }
    finally {
      isLoading.value = false
    }
  }

  return {
    filterSettings,
    isLoading,
    getFilterSettings
  }
})
