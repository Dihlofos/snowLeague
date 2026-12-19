<script setup>
import Image from '~/components/ui/Image.vue'

const props = defineProps({
  title: { type: String, required: true },
  cards: { type: Array, required: true },
  registrationLabel: { type: String, required: true },
})

const artworkWidth = 564
const artworkHeight = 536
</script>

<template>
  <section id="scene" class="scene-section" aria-labelledby="scene-title">
    <Container wide>
      <h2 id="scene-title" class="section-title section-title--white scene-section__title">{{ props.title }}</h2>

      <ul class="scene-section__cards">
        <li
          v-for="card in props.cards"
          :key="card.hours"
          class="scene-section__card"
          :class="{ 'scene-section__card--artist': card.artist }"
        >
          <div class="scene-section__artwork" aria-hidden="true">
            <Image
              class="scene-section__image"
              :src="card.image"
              :width="artworkWidth"
              :height="artworkHeight"
              alt=""
            />
            <Image
              v-if="card.decor"
              class="scene-section__decor"
              :src="card.decor.src"
              :width="card.decor.width"
              :height="card.decor.height"
              :img-attrs="{ style: { width: `${card.decor.width / artworkWidth * 100}%` } }"
              alt=""
            />
          </div>

          <div class="scene-section__details">
            <p class="scene-section__hours">{{ card.hours }}</p>
            <h3 class="scene-section__event">{{ card.title }}</h3>
            <Button
              v-if="card.registrationHref"
              class="scene-section__registration button--registration-compact"
              variant="registration"
              :to="card.registrationHref"
            >
              {{ props.registrationLabel }}
            </Button>
          </div>
        </li>
      </ul>
    </Container>
  </section>
</template>

<style lang="scss">
.scene-section {
  padding-block: 6.8rem 12rem;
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
  }

  &__cards {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 2.4rem;
    margin: 5.5rem 0 0;
    padding: 0;
    list-style: none;

    @media (max-width: $tablet) {
      grid-template-columns: repeat(auto-fit, minmax(min(24rem, 100%), 1fr));
      margin-top: 4.8rem;
    }

    @media (max-width: $mobile) {
      --scene-card-gap: 1.2rem;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, max(15.4rem, calc((100% - var(--scene-card-gap)) / 2))), 1fr));
      grid-auto-rows: 1fr;
      align-items: stretch;
      gap: var(--scene-card-gap);
      margin-top: 3.2rem;
    }
  }

  &__card {
    position: relative;
    isolation: isolate;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    align-items: flex-start;
    min-width: 0;
    aspect-ratio: 282 / 269;
    padding: 1.4rem 1.2rem;
    border-radius: 12px;
    overflow: hidden;
    background-color: $festival-blue-900;

    @media (max-width: $tablet) {
      justify-self: center;
      width: 100%;
      max-width: 36rem;
    }

    @media (max-width: $mobile) {
      aspect-ratio: auto;
      padding: 1rem 0.8rem;
    }
  }

  &__card--artist {
    @media (max-width: $mobile) {
      padding: 0;
      background-color: $festival-red-100;
    }
  }

  &__artwork {
    position: absolute;
    z-index: -1;
    inset: 0;
    pointer-events: none;
  }

  &__card--artist &__artwork {
    @media (max-width: $mobile) {
      position: relative;
      z-index: auto;
      inset: auto;
      width: 100%;
      aspect-ratio: 3 / 2;
    }
  }

  &__card--artist &__artwork::after {
    position: absolute;
    inset: 0;
    content: '';
    background-image: linear-gradient(180deg, rgba($festival-red-100, 0) 43.87%, $festival-red-100 71.75%);

    @media (max-width: $mobile) {
      background-image: linear-gradient(180deg, rgba($festival-red-100, 0) 75%, $festival-red-100 100%);
    }
  }

  &__image {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  &__card--artist &__image {
    @media (max-width: $mobile) {
      object-position: center top;
    }
  }

  &__decor {
    position: absolute;
    top: 0;
    left: 0;
    height: auto;
  }

  &__details {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    width: 100%;

    @media (max-width: $mobile) {
      container-type: inline-size;
    }
  }

  &__card--artist &__details {
    @media (max-width: $mobile) {
      flex: 1;
      padding: 0.8rem 0.8rem 1rem;
    }
  }

  &__hours {
    margin: 0;
    color: $festival-blue-300;
    font-family: $finlandica-text;
    font-size: 1.6rem;
    font-style: normal;
    font-weight: 800;
    line-height: 1.1;

    @media (max-width: $mobile) {
      font-size: 1.3rem;
      text-shadow: 0 0.1rem 0.2rem $festival-blue-900;
    }
  }

  &__event {
    margin: 0.8rem 0 0;
    font-family: $tektur;
    font-size: 2.4rem;
    font-style: normal;
    font-weight: 700;
    line-height: 0.96;
    text-transform: uppercase;
    white-space: pre-line;

    @media (max-width: $mobile) {
      margin-top: 0.4rem;
      font-size: 1.6rem;
    }
  }

  &__card--artist &__event {
    @media (max-width: $mobile) {
      white-space: normal;
    }
  }

  &__registration {
    margin-top: 1rem;

    @media (max-width: $mobile) {
      margin-top: 0.6rem;
    }
  }
}
</style>
