<script setup>
import { useLocaleData } from '~/composables/useLocale'

const localeData = useLocaleData()
const common = computed(() => localeData.value.common)
const route = useRoute()
const router = useRouter()
const navigation = computed(() => {
  const { navigation } = common.value
  if (route.path === '/') return navigation

  return {
    ...navigation,
    navItems: navigation.navItems.map((item) => item.link === '#contact'
      ? item
      : { ...item, link: router.resolve({ path: '/', hash: item.link }).href }),
  }
})
</script>

<template>
  <div class="page">
    <!-- <Header :navigation="navigation" :ui="common.ui" /> -->
    <slot />
    <!-- <Footer :footer-data="common.footer" /> -->
    <!-- <CookieModal :ui="common.ui" /> -->
  </div>
</template>

<style lang="scss">
.page {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  overflow: hidden;
}

// Ensure content pushes footer down
main {
  flex: 1;
}
</style>
