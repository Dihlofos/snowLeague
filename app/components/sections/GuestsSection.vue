<script setup>
import Image from '~/components/ui/Image.vue'

const props = defineProps({
  title: { type: String, required: true },
  cards: { type: Array, required: true },
})

const decorSrc = '/images/guests/guests-decor.png'
</script>

<template>
  <section id="guests" class="guests-section" aria-labelledby="guests-title">
    <Container wide>
      <div class="guests-section__content">
        <Image
          class="guests-section__decor guests-section__decor--left"
          :src="decorSrc"
          :width="2052"
          :height="2356"
          alt=""
          aria-hidden="true"
        />
        <Image
          class="guests-section__decor guests-section__decor--right"
          :src="decorSrc"
          :width="2052"
          :height="2356"
          alt=""
          aria-hidden="true"
        />

        <h2 id="guests-title" class="section-title section-title--white guests-section__title">{{ props.title }}</h2>

        <ul class="guests-section__cards">
          <li v-for="guest in props.cards" :key="guest.name" class="guests-section__card">
            <div class="guests-section__portrait" aria-hidden="true">
              <Image v-if="guest.photo" class="guests-section__photo" :src="guest.photo" alt="" />
            </div>
            <h3 class="guests-section__name">{{ guest.name }}</h3>
            <p class="guests-section__description">{{ guest.description }}</p>
          </li>
        </ul>
      </div>
    </Container>
  </section>
</template>

<style lang="scss">
.guests-section {
  isolation: isolate;
  overflow: hidden;
  background-color: $festival-red-100;
  color: $white;

  &__content {
    position: relative;
    padding-block: 6.8rem 12rem;

    @media (max-width: $tablet) {
      padding-block: 6rem 8rem;
    }

    @media (max-width: $mobile) {
      padding-block: 4.8rem 6rem;
    }
  }

  &__decor {
    position: absolute;
    z-index: -1;
    max-width: none;
    height: auto;
    pointer-events: none;
  }

  &__decor--left {
    top: 0;
    left: max(-70.1rem, calc(50% - 67.75vw));
    width: min(102.3rem, 53.3vw);
    transform: translateY(-54.47%);
  }

  &__decor--right {
    right: max(-69.6rem, calc(50% - 67.45vw));
    bottom: 0;
    width: min(97.2rem, 50.625vw);
    transform: translateY(46.5%) scaleY(-1);
  }

  &__title {
    text-align: center;
  }

  &__cards {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    row-gap: 2.4rem;
    column-gap: 4.8rem;
    max-width: 99.6rem;
    margin: 6rem auto 0;
    padding: 0;
    list-style: none;

    @media (max-width: $tablet) {
      grid-template-columns: repeat(auto-fit, minmax(min(23rem, 100%), 1fr));
      column-gap: 3.2rem;
      margin-top: 4.8rem;
    }

    @media (max-width: $mobile) {
      column-gap: 2.4rem;
      margin-top: 3.2rem;
    }
  }

  &__card {
    min-width: 0;

    @media (max-width: $tablet) {
      justify-self: center;
      width: 100%;
      max-width: 36rem;
    }
  }

  &__portrait {
    position: relative;
    aspect-ratio: 300 / 183;
    border-radius: 12px;
    overflow: hidden;
    background-color: $lavender;
  }

  &__photo {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  &__name {
    margin: 1.6rem 0 0;
    font-family: $tektur;
    font-size: 2.4rem;
    font-style: normal;
    font-weight: 700;
    line-height: 0.96;
  }

  &__description {
    margin: 0.7rem 0 0;
    font-family: $finlandica-text;
    font-size: 1.4rem;
    font-style: normal;
    font-weight: 600;
    line-height: 1.2;
  }
}
</style>
