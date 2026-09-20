<template>
  <section class="header-description">
    <div class="header-description__wrapper">
      <div class="header-description__location">
        <Icon
          name="custom:map-pin"
          mode="svg"
        />
        <span>Store Location: Lincoln- 344, Illinois, Chicago, USA</span>
      </div>

      <nav
        class="header-description__menu"
        aria-label="Account navigation"
      >
        <ul class="header-description__menu-list">
          <li class="header-description__menu-item">
            <button class="header-description__menu-button">
              <!-- Title -->
              <span>Eng</span>
              <Icon
                name="custom:arrow-roboto"
                mode="svg"
              />
            </button>
          </li>
          <li class="header-description__menu-item">
            <button class="header-description__menu-button">
              <!-- Title -->
              <span>USD</span>
              <Icon
                name="custom:arrow-roboto"
                mode="svg"
              />
            </button>
          </li>
        </ul>

        <ul class="header-description__menu-list header-description__menu-list--auth">
          <li class="header-description__menu-item">
            <button class="header-description__menu-button">
              <span>Sign In</span>
            </button>
          </li>
          <li class="header-description__menu-item">
            <button class="header-description__menu-button">
              <span>Sign Up</span>
            </button>
          </li>
        </ul>
      </nav>
    </div>
  </section>
</template>

<script setup lang="ts">
</script>

<style lang="scss" scoped>
.header-description {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 12px;
  background-color: $color-carbon;
}

.header-description__wrapper {
  display: flex;
  justify-content: space-between;
  min-width: 68.8vw;
}

.header-description__location {
  display: flex;
  align-items: center;
  gap: 7px;

  & > svg {
    width: 16px;
    height: 19px;
    stroke: $color-tungled-web;
  }

  & > span {
    font-size: 12px;
    font-weight: 400;
    color: $color-tungled-web;
  }
}

.header-description__menu {
  display: flex;
  gap: 40px;
}

.header-description__menu-list {
  display: flex;
  padding: 0;
  margin: 0;

  list-style-type: none;
  gap: 20px;

  &--auth {
    gap: 14px;
  }
}

.header-description__menu-button {
  display: flex;
  align-items: center;
  height: 100%;
  gap: 6px;
  padding: 0;

  background-color: transparent;
  border: none;
  user-select: none;

  & > span {
    font-size: 12px;
    font-weight: 400;
    color: $color-tungled-web;
  }

  & > svg {
    width: 8px;
    height: 5px;
    stroke: $color-tungled-web;
  }

  &:not(:disabled) {
    cursor: pointer;
  }
}
</style>
