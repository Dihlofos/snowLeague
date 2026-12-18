<script setup>
import Image from '~/components/ui/Image.vue'

const props = defineProps({
  title: { type: String, required: true },
  description: { type: String, required: true },
  cards: { type: Array, required: true },
})
</script>

<template>
  <section id="about-event" class="about-event" aria-labelledby="about-event-title">
    <div class="about-event__intro">
      <Container wide class="about-event__intro-grid">
        <h2 id="about-event-title" class="section-title about-event__title">{{ props.title }}</h2>
        <p class="about-event__description">{{ props.description }}</p>
      </Container>
    </div>

    <div class="about-event__cards-area">
      <Container wide>
        <ul class="about-event__cards" aria-label="Что ждёт гостей фестиваля">
          <li
            v-for="card in props.cards"
            :key="card.background"
            class="about-event__card"
            :class="{ 'about-event__card--dark': card.dark }"
          >
            <div class="about-event__card-background" aria-hidden="true">
              <Image
                class="about-event__card-image"
                :src="card.background"
                alt=""
                :width="1184"
                :height="424"
              />
            </div>
            <h3 class="about-event__card-title">{{ card.title }}</h3>
            <p class="about-event__card-text">{{ card.text }}</p>
          </li>
        </ul>
      </Container>
    </div>
  </section>
</template>

<style lang="scss">
.about-event {
  background: $lavender;

  &__intro {
    padding-block: 8rem 6.2rem;

    @media (max-width: $tablet) {
      padding-block: 6rem 4.8rem;
    }

    @media (max-width: $mobile) {
      padding-block: 4.8rem 3.2rem;
    }
  }

  &__intro-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    align-items: start;
    gap: 2.4rem;

    @media (max-width: $tablet) {
      grid-template-columns: 1fr;
    }

    @media (max-width: $mobile) {
      gap: 1.6rem;
    }
  }

  &__title.section-title {
    margin: -1.7rem 0 0;

    @media (max-width: $tablet) {
      margin: 0;
    }
  }

  &__description {
    margin: 0;
    color: $festival-blue-900;
    font-family: $finlandica-text;
    font-size: 2rem;
    font-style: normal;
    font-weight: 500;
    line-height: 1.2;
    text-box-trim: trim-both;
    text-box-edge: cap text;

    @media (max-width: $mobile) {
      font-size: 1.8rem;
    }
  }

  &__cards-area {
    padding-block: 8rem;
    border-radius: 40px 40px 0 0;
    background: $blue-800;

    @media (max-width: $tablet) {
      border-radius: 24px 24px 0 0;
    }

    @media (max-width: $mobile) {
      padding-block: 5.6rem;
      border-radius: 16px 16px 0 0;
    }
  }

  &__cards {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1.6rem;
    margin: 0;
    padding: 0;
    list-style: none;

    @media (max-width: $tablet) {
      --about-cards-gutter: 2.4rem;
      display: flex;
      margin-inline: calc(-1 * var(--about-cards-gutter));
      overflow-x: auto;
      overscroll-behavior-x: contain;
      scrollbar-width: none;
    }

    @media (max-width: $mobile) {
      --about-cards-gutter: 2rem;
    }
  }

  &__cards::-webkit-scrollbar {
    display: none;
  }

  &__card {
    position: relative;
    isolation: isolate;
    display: flex;
    min-width: 0;
    min-height: 21.2rem;
    flex-direction: column;
    gap: 1.2rem;
    padding: 2.4rem;
    border-radius: 20px;
    overflow: hidden;
    background: $lavender;
    color: $festival-blue-900;

    @media (max-width: $tablet) {
      flex: 0 0 min(38rem, 78vw);
    }

    @media (max-width: $mobile) {
      flex-basis: min(31rem, 84vw);
      padding: 2rem;
    }
  }

  &__card:first-child {
    @media (max-width: $tablet) {
      margin-inline-start: var(--about-cards-gutter);
    }
  }

  &__card:last-child {
    @media (max-width: $tablet) {
      margin-inline-end: var(--about-cards-gutter);
    }
  }

  &__card--dark {
    background: $blue-800;
    color: $white;
  }

  &__card-background {
    position: absolute;
    z-index: -1;
    inset: 0;
    pointer-events: none;
  }

  &__card-image {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  &__card-title {
    margin: 0;
    color: $blue-800;
    font-family: $tektur;
    font-size: 3.2rem;
    font-style: normal;
    font-weight: 700;
    letter-spacing: 0.072rem;
    line-height: 1.1;
    text-transform: uppercase;
    white-space: pre-line;

    @media (max-width: $tablet) {
      font-size: 2.8rem;
    }

    @media (max-width: $mobile) {
      font-size: 2.4rem;
    }
  }

  &__card--dark &__card-title {
    color: inherit;
  }

  &__card-text {
    margin: 0;
    font-family: $finlandica-text;
    font-size: 2rem;
    font-style: normal;
    font-weight: 500;
    line-height: 1.19;

    @media (max-width: $mobile) {
      font-size: 1.8rem;
    }
  }
}
</style>
