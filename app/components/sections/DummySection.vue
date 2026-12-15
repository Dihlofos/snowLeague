<script setup>
import Image from '~/components/ui/Image.vue'

const props = defineProps({
  title: { type: String, required: true },
  subtitle: { type: String, required: true },
  date: { type: Object, required: true },
  ageRating: { type: String, required: true },
  logos: { type: Array, required: true },
  entry: { type: Object, required: true },
  description: { type: String, required: true },
  portal: { type: Object, required: true },
})
</script>

<template>
  <section class="dummy" aria-labelledby="dummy-title">
    <Image
      class="dummy__background dummy__background--desktop"
      src="/images/hero/bg-desk.png"
      alt=""
      :width="2095"
      :height="786"
      loading="eager"
      fetchpriority="high"
      aria-hidden="true"
    />
    <Image
      class="dummy__background dummy__background--mobile"
      src="/images/hero/bg-small.png"
      alt=""
      :width="1368"
      :height="2052"
      loading="eager"
      aria-hidden="true"
    />
    <Image
      class="dummy__rugby"
      src="/images/hero/rugby-hands.png"
      alt=""
      :width="727"
      :height="662"
      loading="eager"
      aria-hidden="true"
    />

    <Container wide class="dummy__container">
      <div class="dummy__brand-row">
        <Image
          class="dummy__brand"
          src="/images/logos/sl-white.svg"
          alt="Снежная лига"
          :width="43"
          :height="60"
          loading="eager"
        />

        <ul class="dummy__logos" aria-label="Логотипы организаторов">
          <li v-for="logo in props.logos" :key="logo.src" class="dummy__logo-item">
            <a
              class="dummy__logo-link"
              :href="logo.href"
              :aria-label="logo.alt"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Image
                class="dummy__logo-image"
                :src="logo.src"
                :alt="logo.alt"
                :width="logo.width"
                :height="logo.height"
                loading="eager"
              />
            </a>
          </li>
        </ul>
      </div>

      <div class="dummy__heading">
        <div class="dummy__title-wrap">
          <h1 id="dummy-title" class="dummy__title">{{ props.title }}</h1>
          <p class="dummy__entry">
            <span v-for="line in props.entry.address" :key="line">{{ line }}</span>
            <span>{{ props.entry.label }}</span>
          </p>
        </div>
        <p class="dummy__subtitle">{{ props.subtitle }}</p>
      </div>

      <div class="dummy__meta">
        <time class="dummy__date" :datetime="props.date.datetime">
          <span>{{ props.date.dayMonth }}</span>
          <span class="dummy__date-separator" aria-hidden="true"> | </span>
          <span class="dummy__date-year">{{ props.date.year }}</span>
        </time>
        <span class="dummy__age">{{ props.ageRating }}</span>
      </div>

      <div class="dummy__details">
        <p class="dummy__description">{{ props.description }}</p>
        <p class="dummy__portal">
          {{ props.portal.lead }}
          <a :href="props.portal.href" target="_blank" rel="noopener noreferrer">
            {{ props.portal.linkText }}
          </a>
        </p>
      </div>
    </Container>
  </section>
</template>

<style lang="scss">
.dummy {
  --dummy-scale: 1;
  position: relative;
  isolation: isolate;
  min-height: max(100vh, 66.2rem);
  overflow: hidden;
  background: $blue-900;
  color: $white;

  @media (min-width: $large-desktop) and (min-height: $large-desktop-height) {
    --dummy-scale: 1.25;
  }

  @media (min-width: $wide-desktop) and (min-height: $wide-desktop-height) {
    --dummy-scale: 1.4;
  }

  @media (min-width: $ultra-desktop) and (min-height: $ultra-desktop-height) {
    --dummy-scale: 1.66;
  }

  @media (min-width: $cinema-desktop) and (min-height: $cinema-desktop-height) {
    --dummy-scale: 2;
  }

  @media (max-width: $tablet) {
    min-height: max(100vh, 73.5rem);
  }
}

.dummy::before {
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

.dummy__background {
  position: absolute;
  z-index: 0;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center top;
  pointer-events: none;
}

.dummy__background--desktop {
  display: block;

  @media (max-width: $tablet) {
    display: none;
  }
}

.dummy__background--mobile {
  display: none;

  @media (max-width: $tablet) {
    display: block;
    height: max(100%, 95rem);
    object-position: left top;
  }
}

.dummy__rugby {
  position: absolute;
  z-index: 2;
  top: 0;
  right: 0;
  width: 72.7rem;
  height: auto;
  object-fit: contain;
  object-position: right top;
  pointer-events: none;

  @media (min-width: $large-desktop) and (min-height: $large-desktop-height) {
    transform: scale(var(--dummy-scale));
    transform-origin: right top;
  }

   @media (max-width: $large-desktop) {
      width: 38%;
   }

  @media (max-width: $tablet) {
    display: none;
  }
}

.dummy__container {
  position: relative;
  z-index: 3;

  @media (min-width: $large-desktop) and (min-height: $large-desktop-height) {
    position: absolute;
    top: 50%;
    left: 50%;
    width: 120rem;
    height: 66.2rem;
    margin: 0;
    transform: translate(-50%, -50%) scale(var(--dummy-scale));
    transform-origin: center;
  }
}

.dummy__brand-row {
  display: flex;
  height: 8rem;
  align-items: flex-start;

  @media (max-width: $tablet) {
    height: 7rem;
  }
}

.dummy__brand {
  width: 4.2283rem;
  height: auto;
  margin-top: 2rem;

  @media (max-width: $tablet) {
    display: none;
  }
}

.dummy__logos {
  display: flex;
  align-items: center;
  gap: 4rem;
  margin: 3.2rem 0 0 18.5rem;
  padding: 0;
  list-style: none;

  @media (max-width: $tablet) {
    width: auto;
    justify-content: flex-start;
    gap: 4rem;
    margin: 5rem 0 0;
  }

  @media (max-width: $mobile) {
    width: 100%;
    justify-content: space-between;
    gap: 1rem;
    margin: 5rem 0 0;
  }
}

.dummy__logo-item {
  display: flex;
  align-items: center;
  flex: 0 1 auto;
  min-width: 0;
}

.dummy__logo-link {
  display: inline-flex;
  align-items: center;
  border-radius: 0.4rem;

  &:focus-visible {
    outline: 0.2rem solid $white;
    outline-offset: 0.3rem;
  }
}

.dummy__logo-image {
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

.dummy__heading {
  position: relative;
  margin-top: 5.8rem;

  @media (max-width: $tablet) {
    margin-top: 6.1rem;
  }
}

.dummy__title-wrap {
  display: flex;
  max-width: 60.2rem;
  flex-direction: column;

  @media (max-width: $tablet) {
    position: relative;
    max-width: 33.5rem;
  }

  @media (max-width: $mobile) {
    max-width: 100%;
  }
}

.dummy__entry {
  order: -1;
  margin: 0;
  color: $white;
  font-family: $finlandica-text;
  font-size: 2rem;
  font-weight: 600;
  line-height: 1.1;
  text-transform: uppercase;

  span {
    display: block;
  }

  @media (max-width: $tablet) {
    position: absolute;
      right: 5rem;
      bottom: 0.2rem;
    font-size: 1.6rem;
  }

  @media (max-width: $mobile) {
      right: 5rem;
      bottom: 0.25rem;
  }
}

.dummy__title {
  max-width: 60.2rem;
  margin: 1rem 0 0;
  color: $white;
  font-family: $tektur;
  font-size: 12.8rem;
  font-weight: 700;
  line-height: 0.88;
  text-transform: uppercase;

  @media (max-width: $tablet) {
    max-width: 33.5rem;
    margin-top: 0;
    font-size: clamp(6rem, 17.067vw, 6.4rem);
  }

  @media (max-width: $mobile) {
    max-width: 100%;
    font-size: clamp(6rem, 18.933vw, 7.1rem);
  }

  @media (max-width: $xs) {
    font-size: 5.9rem;
  }
}

.dummy__subtitle {
  position: absolute;
  top: 19.4rem;
  left: 34.1rem;
  max-width: 23.7rem;
  margin: 0;
  color: $white;
  font-family: $tektur;
  font-size: 2.4rem;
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

.dummy__meta {
  display: grid;
  grid-template-columns: 34.1rem auto;
  margin-top: 3.1rem;
  color: $white;
  font-family: $tektur;
  font-size: 2.4rem;
  font-weight: 700;
  letter-spacing: 0.072rem;
  line-height: 1.1;
  text-transform: uppercase;

  @media (max-width: $tablet) {
    grid-template-columns: 15.4rem auto;
    margin-top: 2.2rem;
  }

   @media (max-width: $mobile) {
      font-size: 1.8rem;
   }
}

.dummy__date {
  font: inherit;
}

.dummy__date-separator {
  @media (max-width: $tablet) {
    display: none;
  }
}

.dummy__date-year {
  @media (max-width: $tablet) {
    display: block;
  }
}

.dummy__age {
  display: block;
}

.dummy__details {
  display: grid;
  grid-template-columns: 50rem 47rem;
  align-items: center;
  gap: 0;
  margin-top: 1.4rem;

  @media (max-width: $tablet) {
    display: flex;
    align-items: stretch;
    flex-direction: column;
    gap: 2rem;
    margin-top: 4.2rem;
  }
}

.dummy__description {
  width: 100%;
  margin: 0;
  color: $white;
  font-family: $finlandica-text;
  font-size: 1.8rem;
  font-weight: 500;
  line-height: 1.2;
}

.dummy__portal {
  width: 100%;
  margin: 0;
  padding: 2.4rem;
  border-radius: 12px;
  background: $blue-900;
  color: $white;
  font-family: $finlandica-text;
  font-size: 1.8rem;
  font-weight: 500;
  line-height: 1.2;

  a {
    color: inherit;
    text-decoration: underline;
    text-underline-offset: 0.2rem;
  }

  @media (max-width: $tablet) {
    padding: 1.8rem 2rem;
    font-size: 1.6rem;
  }
}
</style>
