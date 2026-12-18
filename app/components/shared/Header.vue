<script setup>
defineProps({
  navigation: { type: Object, required: true },
  ui: { type: Object, required: true },
})
const scrolled = ref(false)

function onScroll() {
  scrolled.value = window.scrollY > 50
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
})
</script>

<template>
  <header class="header" :class="{ 'header--scrolled': scrolled }">
    <Container wide class="header__container">
      <Navigation class="header__navigation" :navigation="navigation" :ui="ui" />
    </Container>
  </header>
</template>

<style lang="scss" scoped>
.header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1020;
  background: transparent;
  transition: padding 300ms ease;
  padding: 2rem 0;
  pointer-events: none;

  @media (max-width: $tablet) {
    padding: 1.2rem 0;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }

  &--scrolled {
    padding: 1rem 0;

    @media (max-width: $tablet) {
      padding: 1.2rem 0;
    }
  }

  &__container {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto minmax(0, 0fr);
    align-items: center;
    transition: grid-template-columns 250ms ease;

    @media (max-width: $tablet) {
      display: flex;
      justify-content: flex-end;
    }

    @media (prefers-reduced-motion: reduce) {
      transition: none;
    }
  }

  &--scrolled &__container {
    grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
  }

  &__navigation {
    grid-column: 2;
  }
}
</style>
