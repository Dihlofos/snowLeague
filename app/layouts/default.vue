<script setup>
import { useLocaleData } from '~/composables/useLocale'

const localeData = useLocaleData()
const common = computed(() => localeData.value.common)
const route = useRoute()
const router = useRouter()
const currentHash = ref('')

function syncHash() {
  currentHash.value = window.location.hash
}

onMounted(() => {
  syncHash()
  window.addEventListener('hashchange', syncHash)
})

onUnmounted(() => {
  window.removeEventListener('hashchange', syncHash)
})

watch(() => route.fullPath, syncHash)

const navigation = computed(() => {
  const { navigation } = common.value
  const activeLink = currentHash.value || navigation.navItems.find(item => item.active)?.link

  return {
    ...navigation,
    navItems: navigation.navItems.map(item => ({
      ...item,
      active: item.link === activeLink,
      link: route.path === '/' || item.link === '#contact'
        ? item.link
        : router.resolve({ path: '/', hash: item.link }).href,
    })),
  }
})
</script>

<template>
  <div class="page">
    <!-- <Header :navigation="navigation" :ui="common.ui" /> -->
    <slot />
    <!-- <Footer :footer-data="common.footer" /> -->
    <CookieModal :ui="common.ui" />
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
