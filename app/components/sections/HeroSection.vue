<script setup>
import Image from '~/components/ui/Image.vue'
import Logos from '~/components/shared/Logos.vue'

const props = defineProps({
  title: { type: String, required: true },
  subtitle: { type: String, required: true },
  date: { type: Object, required: true },
  ageRating: { type: String, required: true },
  logos: { type: Array, required: true },
  entry: { type: Object, required: true },
  program: { type: Object, required: true },
  portal: { type: Object, required: true },
})
</script>

<template>
  <section id="hero" class="hero" aria-labelledby="hero-title">
    <Image
      class="hero__background hero__background--desktop"
      src="/images/hero/bg-desk.png"
      alt=""
      :width="2095"
      :height="786"
      loading="eager"
      fetchpriority="high"
      aria-hidden="true"
    />
    <Image
      class="hero__background hero__background--mobile"
      src="/images/hero/bg-small.png"
      alt=""
      :width="1368"
      :height="2052"
      loading="eager"
      aria-hidden="true"
    />
    <Image
      class="hero__rugby"
      src="/images/hero/rugby-hands.png"
      alt=""
      :width="727"
      :height="662"
      loading="eager"
      aria-hidden="true"
    />

    <Container wide class="hero__container">
      <div class="hero__content">
        <NuxtLink class="hero__logo" to="/" aria-label="Снежная лига — главная">
          <Image
            src="/images/logos/sl-white.svg"
            alt=""
            :width="43"
            :height="60"
            loading="eager"
          />
        </NuxtLink>
        <Logos :items="props.logos" />

        <div class="hero__heading">
          <h1 id="hero-title" class="hero__title">{{ props.title }}</h1>
          <p class="hero__subtitle">{{ props.subtitle }}</p>
        </div>

        <div class="hero__meta">
          <time :datetime="props.date.datetime">
            {{ props.date.dayMonth }}
            <span class="hero__date-separator" aria-hidden="true"> | </span>
            <span class="hero__date-year">{{ props.date.year }}</span>
          </time>
          <span>{{ props.ageRating }}</span>
        </div>

        <div class="hero__actions">
          <p class="hero__entry">
            <span v-for="line in props.entry.address" :key="line">{{ line }}</span>
            <span>{{ props.entry.label }}</span>
          </p>
          <a v-anchor class="hero__program" :href="props.program.href">{{ props.program.label }}</a>
          <p class="hero__portal">
            {{ props.portal.lead }}
            <a :href="props.portal.href" target="_blank" rel="noopener noreferrer">{{ props.portal.linkText }}</a>
          </p>
        </div>
      </div>
    </Container>
  </section>
</template>

<style lang="scss">
.hero {
  position: relative;
  isolation: isolate;
  min-height: 66.2rem;
  overflow: hidden;
  background: $blue-800;
  color: $white;

  &::before {
    position: absolute;
    z-index: 1;
    inset: 0;
    background: linear-gradient(279deg, rgba(16, 43, 78, 0) 37.05%, rgba(16, 43, 78, 0.7) 78.31%);
    content: '';
    mix-blend-mode: multiply;
    pointer-events: none;

    @media (max-width: $tablet) {
      background: linear-gradient(256deg, rgba(16, 43, 78, 0) 20.62%, rgba(16, 43, 78, 0.7) 92.55%);
    }
  }

  &__background {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center top;
    pointer-events: none;
  }

  &__background--desktop {
    @media (max-width: $tablet) {
      display: none;
    }
  }

  &__background--mobile {
    display: none;

    @media (max-width: $tablet) {
      display: block;
      height: max(100%, 95rem);
      object-position: left top;
    }
  }

  &__rugby {
    position: absolute;
    z-index: 2;
    top: 0;
    right: 0;
    width: min(38vw, 72.7rem);
    pointer-events: none;

    @media (max-width: $tablet) {
      display: none;
    }
  }

  &__container {
    position: relative;
    z-index: 3;
  }

  &__content {
    position: relative;
    padding: 12.5rem 0 8rem;

    @media (max-width: $tablet) {
      padding: 10.4rem 0 7rem;
    }

    @media (max-width: $mobile) {
      padding: 9.2rem 0 8rem;
    }
  }

  &__logo {
    position: absolute;
    top: 2rem;
    left: 0;
    width: 4.2283rem;
    border-radius: 0.8rem;

    @media (max-width: $tablet) {
      top: 1.2rem;
      width: 3.1rem;
    }
  }

  &__logo:focus-visible {
    outline: 0.2rem solid $white;
    outline-offset: 0.3rem;
  }

  &__heading {
    position: relative;
    margin-top: 3rem;
  }

  &__title {
    width: 100%;
    max-width: 4.71em;
    margin: 0;
    font-family: $tektur;
    font-size: 12.8rem;
    font-style: normal;
    font-weight: 700;
    line-height: 0.88;
    text-transform: uppercase;

    @media (max-width: $tablet) {
      font-size: clamp(7rem, 12vw, 12.8rem);
    }

    @media (max-width: $mobile) {
      max-width: none;
      font-size: min(12.8rem, (100vw - 4rem) / 4.71);
    }
  }

  &__subtitle {
    position: absolute;
    bottom: 0.3rem;
    left: 34.2rem;
    max-width: 23.7rem;
    margin: 0;
    font-family: $tektur;
    font-size: 2.4rem;
    font-style: normal;
    font-weight: 700;
    letter-spacing: 0.072rem;
    line-height: 1.1;
    text-transform: uppercase;

    @media (max-width: $tablet) {
      position: static;
      max-width: 33.5rem;
      margin-top: 1.8rem;
    }
  }

  &__meta {
    display: grid;
    grid-template-columns: 34.2rem auto;
    margin-top: 3.1rem;
    font-family: $tektur;
    font-size: 2.4rem;
    font-style: normal;
    font-weight: 700;
    letter-spacing: 0.072rem;
    line-height: 1.1;
    text-transform: uppercase;

    @media (max-width: $tablet) {
      grid-template-columns: 19rem auto;
      margin-top: 2.2rem;
    }

    @media (max-width: $mobile) {
      grid-template-columns: 15.4rem auto;
      font-size: 1.8rem;
    }
  }

  &__date-separator {
    @media (max-width: $tablet) {
      display: none;
    }
  }

  &__date-year {
    @media (max-width: $tablet) {
      display: block;
    }
  }

  &__actions {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-end;
    gap: 1.6rem 1.9rem;
    margin-top: 3.8rem;

    @media (max-width: $tablet) {
      display: grid;
      grid-template-columns: repeat(2, max-content);
      justify-items: start;
      row-gap: 2.4rem;
    }

    @media (max-width: $mobile) {
      display: flex;
      align-items: flex-start;
      flex-direction: column;
      row-gap: 1.6rem;
      margin-top: 2.8rem;
    }
  }

  &__entry {
    min-width: 16.6rem;
    align-self: center;
    margin: 0;
    font-family: $finlandica-text;
    font-size: 2rem;
    font-style: normal;
    font-weight: 600;
    line-height: 1.1;
    text-transform: uppercase;

    @media (max-width: $mobile) {
      align-self: flex-start;
      font-size: 1.6rem;
    }
  }

  &__entry span {
    display: block;
  }

  &__program {
    display: inline-flex;
    justify-content: center;
    padding: 1.6rem 2.8rem;
    border-radius: 100px;
    background: $white;
    color: $festival-blue-500;
    font-family: $finlandica-text;
    font-size: 1.6rem;
    font-style: normal;
    font-weight: 700;
    line-height: 1.1;
    text-align: center;
    text-decoration: none;
    text-transform: uppercase;
  }

  &__program:hover {
    background: $lavender;
  }

  &__portal {
    margin: 0;
    padding: 1.1rem 2.4rem;
    border-radius: 100px;
    background: $blue-800;
    font-family: $finlandica-text;
    font-size: 1.6rem;
    font-style: normal;
    font-weight: 500;
    line-height: 1.1;

    @media (max-width: $tablet) {
      grid-column: 1 / -1;
    }
  }

  &__portal a {
    color: inherit;
    text-underline-offset: 0.2rem;
  }
}
</style>
