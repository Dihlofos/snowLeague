<script setup>
import Image from '~/components/ui/Image.vue'

const props = defineProps({
  id: { type: String, required: true },
  title: { type: String, required: true },
  logos: { type: Array, required: true },
})
</script>

<template>
  <section :id="props.id" class="logo-grid-section" :aria-labelledby="`${props.id}-title`">
    <Container wide>
      <h2 :id="`${props.id}-title`" class="section-title logo-grid-section__title">{{ props.title }}</h2>

      <ul class="logo-grid-section__list" :aria-label="props.title">
        <li
          v-for="(logo, index) in props.logos"
          :key="logo?.src ?? index"
          class="logo-grid-section__tile"
          :aria-hidden="!logo || undefined"
        >
          <component
            v-if="logo"
            :is="logo.href ? 'a' : 'span'"
            class="logo-grid-section__mark"
            :style="{ width: `${logo.width / 10}rem` }"
            v-bind="logo.href ? { href: logo.href, target: '_blank', rel: 'noopener noreferrer' } : {}"
          >
            <Image
              class="logo-grid-section__logo"
              :src="logo.src"
              :alt="logo.alt"
              :width="logo.width"
              :height="logo.height"
            />
          </component>
        </li>
      </ul>
    </Container>
  </section>
</template>

<style lang="scss">
.logo-grid-section {
  padding-block: 7rem 6rem;
  background-color: $lavender;

  @media (max-width: $tablet) {
    padding-block: 6rem 5.2rem;
  }

  @media (max-width: $mobile) {
    padding-block: 4.8rem;
  }

  &--large-bottom-padding {
    padding-bottom: 10rem;

    @media (max-width: $tablet) {
      padding-bottom: 8rem;
    }

    @media (max-width: $mobile) {
      padding-bottom: 6rem;
    }
  }

  &__title.section-title {
    font-size: 6.4rem;
    letter-spacing: 0.124rem;
    text-align: center;

    @media (max-width: $tablet) {
      font-size: 5.2rem;
    }

    @media (max-width: $mobile) {
      font-size: clamp(3.2rem, 8vw, 5.2rem);
    }
  }

  &__list {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 2.4rem;
    margin: 6rem 0 0;
    padding: 0;
    list-style: none;

    @media (max-width: $tablet) {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      margin-top: 4.8rem;
    }

    @media (max-width: $mobile) {
      gap: 1.2rem;
      margin-top: 3.2rem;
    }
  }

  &__tile {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    place-items: center;
    min-width: 0;
    height: 16rem;
    border-radius: 30px;
    background-color: $white;

    @media (max-width: $tablet) {
      height: 12rem;
    }

    @media (max-width: $mobile) {
      height: 10rem;
      border-radius: 20px;
    }
  }

  &__mark {
    max-width: 70%;
    border-radius: 4px;
  }

  &__mark:focus-visible {
    outline: 0.2rem solid $blue-800;
    outline-offset: 0.3rem;
  }

  &__logo {
    width: 100%;
    max-height: 6rem;
    object-fit: contain;

    @media (max-width: $tablet) {
      max-height: 4.8rem;
    }

    @media (max-width: $mobile) {
      max-height: 4.4rem;
    }
  }
}
</style>
