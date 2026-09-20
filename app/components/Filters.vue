<template>
  <aside class="filters">
    <h2 class="visually-hidden">Filters</h2>
    <form>
      <div class="filters__wrapper">
        <h3>All Categories</h3>
        <ul class="filters__list">
          <li>
            <label>
              <input type="radio" />
              <span>Fresh Fruit (25)</span>
            </label>
          </li>
        </ul>
      </div>

      <div class="filters__wrapper">
        <h3>Price</h3>
        <label>
          <input type="range" />
          <span>Price: </span>
          <span>50 — 1,500</span>
        </label>
      </div>

      <div class="filters__wrapper">
        <h3>Rating</h3>
        <ul class="filters__list">
          <li>
            <label>
              <input type="checkbox" />
              <span>* * * * *  5.0</span>
            </label>
          </li>
        </ul>
      </div>

      <div class="filters__wrapper">
        <h3>Popular Tag</h3>
        <ul class="filters__list">
          <li>
            <label>
              <input type="checkbox" />
              <span>Healthy</span>
            </label>
          </li>
        </ul>
      </div>
    </form>
  </aside>
</template>

<style lang="scss" scoped>
.filters__list {
  padding: 0;
  margin: 0;
  list-style-type: none;
}
</style>
