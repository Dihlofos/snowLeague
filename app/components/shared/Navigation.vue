<script setup>
import { useEventListener, useScrollLock } from '@vueuse/core'

const props = defineProps({
  navigation: { type: Object, required: true },
  ui: { type: Object, required: true },
})
const route = useRoute()
const mobileOpen = ref(false)
const sectionLink = ref(null)
const menu = useTemplateRef('menu')
const menuToggle = useTemplateRef('menuToggle')
const pageScrollLocked = useScrollLock(() => import.meta.client ? document.documentElement : null)
const activeLink = computed(() => sectionLink.value ?? props.navigation.navItems.find(item => item.active)?.link)

watch(mobileOpen, (isOpen) => {
  pageScrollLocked.value = isOpen
}, { flush: 'sync' })

useEventListener('resize', () => {
  if (mobileOpen.value && menuToggle.value?.offsetWidth === 0) {
    closeMobile()
  }
  updateActiveSection()
})

useEventListener('scroll', updateActiveSection, { passive: true })
onMounted(updateActiveSection)
watch(() => props.navigation.navItems, updateActiveSection, { flush: 'post' })

function updateActiveSection() {
  if (route.path !== '/' || !menu.value || menuToggle.value?.offsetWidth !== 0) {
    sectionLink.value = null
    return
  }

  const { clientHeight, scrollHeight, scrollTop } = document.documentElement
  const remainingScroll = scrollHeight - clientHeight - scrollTop
  // Near the end of the page, the footer can enter view without reaching the header.
  const activationLine = Math.max(menu.value.getBoundingClientRect().bottom, clientHeight - remainingScroll)
  const items = props.navigation.navItems
  const current = items.findLast(({ link }) => {
    if (!link.startsWith('#')) return false

    const section = document.getElementById(link.slice(1))
    return section && section.getBoundingClientRect().top <= activationLine
  })

  sectionLink.value = current?.link ?? items[0]?.link ?? null
}

function toggleMobile() {
  mobileOpen.value = !mobileOpen.value
}

function closeMobile() {
  mobileOpen.value = false
}
</script>

<template>
  <nav ref="menu" class="nav" :class="{ 'nav--open': mobileOpen }" aria-label="Основная навигация">
    <button ref="menuToggle" class="nav__toggle" type="button" @click="toggleMobile" :aria-label="mobileOpen ? ui.closeMenu : ui.openMenu" :aria-expanded="mobileOpen">
      <Image v-if="!mobileOpen" class="nav__icon" :src="navigation.images.burger" alt="" width="44" height="44" />
      <Image v-else class="nav__icon" :src="navigation.images.close" alt="" width="35" height="35" />
    </button>

    <div class="nav__overlay">
      <ul class="nav__list">
        <li v-for="item in navigation.navItems" :key="item.link" class="nav__item">
          <a :href="item.link" class="nav__link" :class="{ 'nav__link--active': item.link === activeLink }" :aria-current="item.link === activeLink ? 'location' : undefined" v-anchor @click="closeMobile">
            {{ item.label }}
          </a>
        </li>
      </ul>
    </div>
  </nav>
</template>

<style lang="scss">
.nav {
  display: flex;
  justify-content: center;
  pointer-events: auto;

  &__toggle {
    display: none;
    border: none;
    border-radius: 50%;
    background: transparent;
    cursor: pointer;
    padding: 0;
    line-height: 0;

    @media (max-width: $tablet) {
      display: flex;
      align-items: center;
      justify-content: center;
      position: fixed;
      top: 1.2rem;
      right: 2.4rem;
      width: 4.4rem;
      height: 4.4rem;
      z-index: 1030;
    }

    @media (max-width: $mobile) {
      right: 2rem;
    }
  }

  &__toggle[aria-expanded='false'] {
    box-shadow: 0 0 0 0.1rem rgba($white, 0.55);
  }

  &__toggle:focus-visible {
    outline: 0.2rem solid $white;
    outline-offset: 0.2rem;
  }

  &__icon {
    width: 4.4rem;
    height: 4.4rem;
  }

  &--open &__icon {
    width: 2.4rem;
    height: 2.4rem;
  }

  &__overlay {
    display: contents;

    @media (max-width: $tablet) {
      display: flex;
      flex-direction: column;
      position: fixed;
      inset: 0;
      background-color: $blue-800;
      z-index: 1029;
      padding: 7.2rem 2rem 4rem;
      opacity: 0;
      visibility: hidden;
      pointer-events: none;
      transition: opacity 300ms ease, visibility 300ms ease;
      overflow-y: auto;
      overscroll-behavior-y: contain;
    }
  }

  &--open &__overlay {
    @media (max-width: $tablet) {
      opacity: 1;
      visibility: visible;
      pointer-events: all;
    }
  }

  &__list {
    display: flex;
    gap: 0.2rem;
    align-items: center;
    list-style: none;
    margin: 0;
    padding: 0.8rem;
    border-radius: 50px;
    background: $blue-800;

    @media (max-width: $tablet) {
      flex-direction: column;
      gap: 0.8rem;
      padding: 0;
      flex-shrink: 0;
      align-items: flex-start;
      background: transparent;
    }
  }

  &__link {
    display: block;
    padding: 1.5rem 1.6rem;
    border-radius: 50px;
    font-family: $finlandica-text;
    font-size: 1.4rem;
    font-weight: 500;
    line-height: 1.1;
    color: $white;
    transition: background-color 150ms ease, color 150ms ease;
    text-decoration: none;

    @media (max-width: $tablet) {
      font-size: 2.4rem;
      font-weight: 600;
      padding: 1.2rem 1.6rem;
    }
  }

  &__link:not(.nav__link--active):hover {
    @media (hover: hover) {
      background-color: rgba($white, 0.12);
    }
  }

  &__link--active {
    background: $lavender;
    color: $blue-800;
  }

  &__link:focus-visible {
    outline: 0.2rem solid $white;
    outline-offset: 0.2rem;
  }
}
</style>
