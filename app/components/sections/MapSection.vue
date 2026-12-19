<script setup>
import Image from '~/components/ui/Image.vue'

const props = defineProps({
  title: { type: String, required: true },
  address: { type: Array, required: true },
  directionsLabel: { type: String, required: true },
  directionsHref: { type: String, required: true },
  routeLabel: { type: String, required: true },
  stops: { type: Array, required: true },
  image: { type: String, required: true },
  imageAlt: { type: String, required: true },
})
</script>

<template>
  <section id="map" class="map-section" aria-labelledby="map-section-title">
    <Container wide>
      <div class="map-section__layout">
        <div>
          <h2 id="map-section-title" class="section-title">{{ props.title }}</h2>

          <address class="map-section__address">
            <span v-for="line in props.address" :key="line">{{ line }}</span>
          </address>

          <div class="map-section__actions">
            <a
              class="map-section__action"
              :href="props.directionsHref"
              target="_blank"
              rel="noopener noreferrer"
            >
              {{ props.directionsLabel }}
            </a>
            <!-- <button type="button" class="map-section__action" disabled>
              {{ props.routeLabel }}
            </button> -->
          </div>

          <ol class="map-section__stops">
            <li v-for="(stop, index) in props.stops" :key="stop" class="map-section__stop">
              <span class="map-section__number">{{ index + 1 }}</span>
              <span>{{ stop }}</span>
            </li>
          </ol>
        </div>

        <Image
          class="map-section__image"
          :src="props.image"
          :alt="props.imageAlt"
          :width="1176"
          :height="1120"
        />
      </div>
    </Container>
  </section>
</template>

<style lang="scss">
.map-section {
  padding-bottom: 8.8rem;
  background: $lavender;

  @media (max-width: $tablet) {
    padding-bottom: 6rem;
  }

  @media (max-width: $mobile) {
    padding-bottom: 4.8rem;
  }

  &__layout {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    align-items: end;
    gap: 2.4rem;
    padding-top: 6.1rem;

    @media (max-width: $tablet) {
      grid-template-columns: minmax(0, 1fr);
      gap: 2.8rem;
      padding-top: 4.8rem;
    }

    @media (max-width: $mobile) {
      padding-top: 3.2rem;
    }
  }

  &__address {
    margin: 2.2rem 0 0;
    color: $festival-blue-900;
    font-family: $finlandica-text;
    font-size: 1.6rem;
    font-style: normal;
    font-weight: 600;
    line-height: 1.2;
  }

  &__address span {
    display: block;
  }

  &__actions {
    display: flex;
    flex-wrap: wrap;
    gap: 1.2rem;
    margin-top: 1.4rem;
  }

  &__action {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 1rem 2.2rem;
    border: 0;
    border-radius: 100px;
    background: $white;
    color: $festival-blue-500;
    font-family: $finlandica-text;
    font-size: 1.6rem;
    font-style: normal;
    font-weight: 600;
    line-height: 1.1;
    text-align: center;
    text-decoration: none;
    transition: background-color 150ms ease, color 150ms ease;
  }

  &__action:any-link:hover {
    background: $blue-800;
    color: $white;
  }

  &__action:focus-visible {
    outline: 0.2rem solid $blue-800;
    outline-offset: 0.3rem;
  }

  &__stops {
    display: flex;
    flex-direction: column;
    gap: 0.4rem;
    margin: 2.8rem 0 0;
    padding: 0;
    list-style: none;

    @media (max-width: $tablet) {
      display: block;
      column-count: 2;
      column-gap: 2.4rem;
    }

    @media (max-width: $mobile) {
      display: flex;
    }
  }

  &__stop {
    display: flex;
    align-items: center;
    gap: 1.6rem;
    color: $festival-blue-900;
    font-family: $finlandica-text;
    font-size: 1.6rem;
    font-style: normal;
    font-weight: 600;
    line-height: 1.1;

    @media (max-width: $tablet) {
      break-inside: avoid;
      margin-block-end: 0.4rem;
    }

    @media (max-width: $mobile) {
      margin-block-end: 0;
    }
  }

  &__number {
    display: flex;
    flex: none;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    width: 2.8rem;
    height: 2.8rem;
    aspect-ratio: 1 / 1;
    border-radius: 50%;
    background: $festival-blue-500;
    color: $white;
    font-family: $jost;
    font-size: 1.4rem;
    font-style: normal;
    font-weight: 700;
    line-height: 1;
    letter-spacing: -0.05rem;
    text-align: center;
    text-transform: uppercase;
  }

  &__image {
    display: block;
    width: 100%;
    height: auto;
    border-radius: 20px;
    object-fit: contain;

    @media (max-width: $tablet) {
      max-width: 72rem;
      margin-inline: auto;
    }
  }
}
</style>
