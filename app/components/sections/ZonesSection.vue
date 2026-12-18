<script setup>
import Image from '~/components/ui/Image.vue'

const props = defineProps({
  title: { type: String, required: true },
  cards: { type: Array, required: true },
})
</script>

<template>
  <section id="zones" class="zones-section" aria-labelledby="zones-title">
    <Container wide>
      <h2 id="zones-title" class="section-title section-title--white zones-section__title">{{ props.title }}</h2>

      <ul class="zones-section__cards">
        <li
          v-for="card in props.cards"
          :key="card.sport"
          class="zones-section__card"
          :class="`zones-section__card--${card.sport}`"
        >
          <div class="zones-section__artwork" aria-hidden="true">
            <Image
              class="zones-section__image"
              :src="card.image.src"
              :width="card.image.width"
              :height="card.image.height"
              alt=""
            />
          </div>

          <div class="zones-section__card-content">
            <p class="zones-section__hours">{{ card.hours }}</p>

            <div class="zones-section__details">
              <h3 class="zones-section__sport">{{ card.title }}</h3>
              <div>
                <p class="zones-section__description">{{ card.description }}</p>
                <p v-if="card.detail" class="zones-section__note">{{ card.detail }}</p>
              </div>
            </div>
          </div>
        </li>
      </ul>
    </Container>
  </section>
</template>

<style lang="scss">
.zones-section {
  padding-block: 8rem 12rem;
  background-color: $blue-800;
  color: $white;

  @media (max-width: $tablet) {
    padding-block: 6rem 8rem;
  }

  @media (max-width: $mobile) {
    padding-block: 4.8rem 6rem;
  }

  &__title {
    text-align: center;
    text-box-trim: trim-both;
    text-box-edge: cap alphabetic;
  }

  &__cards {
    display: flex;
    gap: 2.4rem;
    margin: 6.8rem 0 0;
    padding: 0;
    list-style: none;

    @media (max-width: $tablet) {
      --zones-gutter: 2.4rem;
      margin-top: 4.8rem;
      margin-inline: calc(-1 * var(--zones-gutter));
      overflow-x: auto;
      overscroll-behavior-x: contain;
      scrollbar-width: none;
    }

    @media (max-width: $mobile) {
      --zones-gutter: 2rem;
      margin-top: 3.2rem;
    }
  }

  &__cards::-webkit-scrollbar {
    display: none;
  }

  &__card {
    position: relative;
    isolation: isolate;
    display: flex;
    flex: 1 0 0;
    flex-direction: column;
    min-width: 0;
    min-height: 32.4rem;
    padding: 2.8rem 1.6rem;
    border-radius: 24px;
    overflow: hidden;
    background-image: linear-gradient(194deg, rgba($lavender, 0.6) -16.89%, rgba($lavender, 0.02) 92.15%);
    outline: 0.1rem solid rgba($white, 0.17);
    outline-offset: -0.1rem;

    @media (max-width: $tablet) {
      flex: 0 0 min(38.4rem, calc(100vw - 5.6rem));
    }
  }

  &__card::after {
    position: absolute;
    z-index: 1;
    inset-inline: 0;
    top: 0;
    height: 14.8rem;
    content: '';
    background-image: linear-gradient(180deg, rgba($festival-blue-900, 0) 0%, rgba($festival-blue-900, 0.28) 100%);
    mix-blend-mode: multiply;
    transform: scaleY(-1);
    pointer-events: none;
  }

  &__card:first-child {
    @media (max-width: $tablet) {
      margin-inline-start: var(--zones-gutter);
    }
  }

  &__card:last-child {
    @media (max-width: $tablet) {
      margin-inline-end: var(--zones-gutter);
    }
  }

  &__card--rugby {
    justify-content: flex-end;
  }

  &__card--rugby::after {
    top: auto;
    bottom: 0;
    transform: none;
  }

  &__artwork {
    position: absolute;
    inset: 0;
    pointer-events: none;
  }

  &__image {
    position: absolute;
    height: auto;
    max-width: none;
  }

  &__card--football &__image {
    top: 0.8rem;
    left: calc(50% - 21.4rem);
    width: 50.85rem;
  }

  &__card--rugby &__image {
    top: -13.5rem;
    left: calc(50% - 10.2rem);
    width: 31.3rem;
  }

  &__card--volleyball &__image {
    top: -3rem;
    left: calc(50% - 52.3rem);
    width: 106.9rem;
  }

  &__card-content {
    position: relative;
    z-index: 2;
  }

  &__hours {
    margin: 0 0 1.1rem;
    color: $festival-blue-300;
    font-family: $finlandica-text;
    font-size: 1.6rem;
    font-style: normal;
    font-weight: 700;
    line-height: 1.1;
    text-box-trim: trim-both;
    text-box-edge: cap alphabetic;
  }

  &__details {
    display: grid;
    grid-template-columns: minmax(0, 1fr) min(14.5rem, 41.2%);
    align-items: start;
    gap: 1.6rem;
  }

  &__card--rugby &__details {
    grid-template-columns: minmax(0, 1fr) min(18.5rem, 52.6%);
  }

  &__sport {
    margin: 0;
    font-family: $tektur;
    font-size: 3.2rem;
    font-style: normal;
    font-weight: 700;
    line-height: 0.96;
    text-transform: uppercase;

    @media (max-width: $mobile) {
      font-size: clamp(2rem, 6.4vw, 3.2rem);
    }
  }

  &__description {
    margin: 0;
    font-family: $finlandica-text;
    font-size: 2rem;
    font-style: normal;
    font-weight: 700;
    line-height: 1.1;

    @media (max-width: $mobile) {
      font-size: clamp(1.6rem, 4.8vw, 2rem);
    }
  }

  &__note {
    margin: 0.4rem 0 0;
    font-family: $finlandica-text;
    font-size: 1.2rem;
    font-style: normal;
    font-weight: 700;
    line-height: 1.1;
  }
}
</style>
