<script setup>
import Image from '~/components/ui/Image.vue'

const props = defineProps({
  items: { type: Array, required: true },
  label: { type: String, default: 'Логотипы организаторов' },
})
</script>

<template>
  <ul class="logos" :aria-label="props.label">
    <li v-for="logo in props.items" :key="logo.src" class="logos__item">
      <a
        class="logos__link"
        :href="logo.href"
        :aria-label="logo.alt"
        target="_blank"
        rel="noopener noreferrer"
      >
        <Image
          :src="logo.src"
          :alt="logo.alt"
          :width="logo.width"
          :height="logo.height"
          loading="eager"
          class="logos__image"
        />
      </a>
    </li>
  </ul>
</template>

<style lang="scss">
.logos {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 4rem;
  width: fit-content;
  max-width: 100%;
  margin: 0;
  padding: 0;
  list-style: none;

  @media (max-width: $mobile) {
    justify-content: space-between;
    flex-wrap: nowrap;
    width: 100%;
    max-width: 51rem;
    gap: 1rem;
  }

  &__item {
    display: flex;
    flex: 0 1 auto;
    align-items: center;
    min-width: 0;
  }

  &__image {
    display: block;
    width: auto;
    max-width: 100%;
    height: 3.6rem;
    object-fit: contain;

    @media (max-width: $tablet) {
      height: 3rem;
    }

    @media (max-width: $mobile) {
      height: 2.3rem;
    }
  }

  &__link {
    display: inline-flex;
    align-items: center;
    min-width: 0;
    border-radius: 0.4rem;
  }

  &__link:focus-visible {
    outline: 0.2rem solid $white;
    outline-offset: 0.3rem;
  }
}
</style>
