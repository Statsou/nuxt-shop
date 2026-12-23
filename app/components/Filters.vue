<template>
  <aside class="filters">
    <h2 class="visually-hidden">Filters</h2>
    <form>
      <div class="filters__wrapper">
        <h3>All Categories</h3>

        <ul class="filters__list" v-if="filterSettings?.categories">
          <li
            class="filters__item"
            v-for="category in filterSettings.categories"
            :key="category"
          >
            <Radio
              :name="'category'"
              :value="category"
              v-model="selectedCategory"
            >
              <span>{{ category }}</span>
            </Radio>
          </li>
        </ul>
      </div>

      <div class="filters__wrapper">
        <h3>Price</h3>

        <div class="filters__range" v-if="filterSettings?.priceRange">
          <RangeSlider
            class="filters__range-price"
            :min="sliderMin"
            :max="sliderMax"
            v-model:min-value="minPrice"
            v-model:max-value="maxPrice"
          />
          <p>
            Price:
            <span>{{ minPrice }} — {{ maxPrice }}</span>
          </p>
        </div>
      </div>

      <div class="filters__wrapper">
        <h3>Rating</h3>

        <ul class="filters__list" v-if="filterSettings?.ratings">
          <li class="filters__item" v-for="value in filterSettings.ratings" :key="value">
            <Checkbox
              :name="value.toString()"
              :value="value"
              :aria-label="`Rating ${value} stars and up`"
              v-model="selectedRating"
            >
              <span>
                <Stars class="filters__stars" :rating="value"/>
                {{ value.toFixed(1) }}
                {{ value < 5 ? '& up' : '' }}
              </span>
            </Checkbox>
          </li>
        </ul>
      </div>

      <div class="filters__wrapper">
        <h3>Popular Tag</h3>

        <ul class="filters__list filters__list--tag" v-if="filterSettings?.popularTags">
          <li class="filters__item filters__item--tag" v-for="tag in filterSettings.popularTags" :key="tag">
            <Checkbox
              class="filters__checkbox"
              :name="tag.toString()"
              :value="tag"
              :aria-label="tag"
              :unstyled="true"
              v-model="selectedTags"
            >
              <Chip
                class="filters__tag"
                :tag="tag"
                :selected="selectedTags.includes(tag)"
              />
            </Checkbox>
          </li>
        </ul>
      </div>
    </form>
  </aside>
</template>

<script setup lang="ts">
const selectedCategory = ref<string | null>(null)
const selectedRating = ref<number[]>([])
const selectedTags = ref<string[]>([])

const minPrice = ref(0)
const maxPrice = ref(0)

const filterStore = useFilterStore()
const { filterSettings } = storeToRefs(filterStore)

if (!filterSettings.value) await filterStore.getFilterSettings()

const sliderMin = computed(() => {
  return Math.floor(filterSettings.value?.priceRange.min ?? 0)
})

const sliderMax = computed(() => {
  return Math.ceil(filterSettings.value?.priceRange.max ?? 0)
})

watch(
  filterSettings,
  (settings) => {
    if (!settings) return

    minPrice.value = sliderMin.value
    maxPrice.value = sliderMax.value
  },
  {
    immediate: true
  }
)
</script>

<style lang="scss" scoped>
.filters__wrapper {
  margin: 0 0 20px;

  & > h3 {
    font-size: 20px;
    line-height: 1;
    font-weight: 500;
    color: $color-eerie-black;

    margin: 0 0 20px;
  }
}

.filters__list {
  padding: 0;
  margin: 0;
  list-style-type: none;

  &--tag {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }
}

.filters__item {
  padding: 5px 0;

  &:not(:last-child) {
    margin: 0 0 10px;
  }

  &--tag {
    padding: 0;
  }

  & span:not(.filters__tag) {
    display: flex;
    align-items: center;
  }
}

.filters__stars {
  margin: 0 5px 0 0;
}

.filters__tag {
  &::first-letter {
    text-transform: uppercase;
  }
}

.filters__range {
  & > p {
    margin: 0;

    & > span {
      font-weight: 500;
    }
  }
}

.filters__range-price {
  max-width: 90%;
  margin: 0 0 22px;
}
</style>
