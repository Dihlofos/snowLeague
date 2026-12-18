<script setup>
import Image from '~/components/ui/Image.vue'

const props = defineProps({
  title: { type: String, required: true },
  hours: { type: String, required: true },
  cards: { type: Array, required: true },
  groups: { type: Array, required: true },
  registrationLabel: { type: String, required: true },
  foodZoneTitle: { type: String, required: true },
})
</script>

<template>
  <section class="activities-section" aria-labelledby="activities-title">
    <Image
      class="activities-section__snow-background"
      src="/images/activities/decor-bottom.png"
      :width="2483"
      :height="931"
      alt=""
      aria-hidden="true"
    />

    <Container wide>
      <div class="activities-section__content">
        <Image
          class="activities-section__snow-decor"
          src="/images/activities/snow-decor.png"
          :width="2168"
          :height="2492"
          alt=""
          aria-hidden="true"
        />

        <h2 id="activities-title" class="activities-section__title">{{ props.title }}</h2>

        <ul class="activities-section__cards">
          <ActivityCard
            v-for="card in props.cards"
            :key="card.title"
            v-bind="card"
            :hours="props.hours"
            :registration-label="props.registrationLabel"
          />
        </ul>

        <div class="activities-section__groups">
          <div v-for="group in props.groups" :key="group.title">
            <h3 class="activities-section__title">{{ group.title }}</h3>

            <ul class="activities-section__group-cards">
              <ActivityCard
                v-for="card in group.cards"
                :key="card.title"
                v-bind="card"
                :hours="props.hours"
                :registration-label="props.registrationLabel"
                heading="h4"
                accent
              />
            </ul>
          </div>
        </div>

        <div class="activities-section__food-zone">
          <p class="activities-section__food-hours">{{ props.hours }}</p>
          <h3 class="activities-section__food-title">{{ props.foodZoneTitle }}</h3>
        </div>
      </div>
    </Container>
  </section>
</template>

<style lang="scss">
.activities-section {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  min-height: 151.1rem;
  padding-block: 8rem 18.4rem;
  background-image: linear-gradient(187deg, $festival-blue-900 5.16%, $blue-800 100.22%);
  color: $white;

  @media (max-width: $tablet) {
    min-height: 0;
    padding-block: 6rem 12rem;
  }

  @media (max-width: $mobile) {
    padding-block: 4.8rem 8rem;
  }

  &__content {
    position: relative;
  }

  &__snow-background {
    position: absolute;
    z-index: -2;
    top: 75.6rem;
    left: 0;
    width: max(100%, 248.3rem);
    max-width: none;
    height: auto;
    pointer-events: none;

    @media (max-width: $tablet) {
      top: auto;
      bottom: 0;
      width: 100%;
      height: 75.6rem;
      object-fit: cover;
      object-position: left bottom;
      mask-image: linear-gradient(180deg, transparent, $white 12rem);
    }
  }

  &__snow-decor {
    position: absolute;
    z-index: -1;
    top: -32.9rem;
    right: -87.4rem;
    width: 108.4rem;
    max-width: none;
    height: auto;
    pointer-events: none;

    @media (max-width: $tablet) {
      top: -6rem;
      right: -38rem;
      width: 64rem;
    }

    @media (max-width: $mobile) {
      top: -4.8rem;
      right: -27rem;
      width: 42rem;
    }
  }

  &__title {
    margin: 0;
    font-family: $tektur;
    font-size: 5.2rem;
    font-style: normal;
    font-weight: 700;
    line-height: 1.2;
    text-box-trim: trim-both;
    text-box-edge: cap alphabetic;
    text-transform: uppercase;
    white-space: pre-line;

    @media (max-width: $mobile) {
      font-size: clamp(2.6rem, 8vw, 4rem);
    }
  }

  &__cards {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    grid-template-rows: minmax(24.2rem, auto);
    gap: 2.4rem;
    margin: 6.8rem 0 0;
    padding: 0;
    list-style: none;

    @media (max-width: $tablet) {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      grid-template-rows: none;
      margin-top: 4.8rem;
    }

    @media (max-width: $mobile) {
      grid-template-columns: 1fr;
      margin-top: 3.2rem;
    }
  }

  &__groups {
    display: grid;
    grid-template-columns: minmax(0, 67fr) minmax(0, 48.6fr);
    gap: 4.4rem;
    margin-top: 10.5rem;

    @media (max-width: $tablet) {
      grid-template-columns: 1fr;
      margin-top: 6.4rem;
    }

    @media (max-width: $mobile) {
      margin-top: 4.8rem;
    }
  }

  &__group-cards {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(24rem, 100%), 1fr));
    align-items: start;
    gap: 2.4rem;
    margin: 4rem 0 0;
    padding: 0;
    list-style: none;
  }

  &__food-zone {
    max-width: 48.6rem;
    margin-top: 6.8rem;
    padding: 2.8rem 2rem;
    border-radius: 24px;
    background-color: $festival-blue-500;

    @media (max-width: $mobile) {
      margin-top: 4.4rem;
    }
  }

  &__food-hours {
    margin: 0;
    color: $lavender;
    font-family: $finlandica-text;
    font-size: 1.8rem;
    font-style: normal;
    font-weight: 700;
    line-height: 1.1;
  }

  &__food-title {
    margin: 1.6rem 0 0;
    font-family: $tektur;
    font-size: 4.2rem;
    font-style: normal;
    font-weight: 700;
    line-height: 1.1;
    text-transform: uppercase;

    @media (max-width: $mobile) {
      font-size: clamp(2.4rem, 7vw, 4.2rem);
    }
  }
}
</style>
