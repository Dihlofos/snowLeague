<script setup>
import { ref } from 'vue'
import Image from '~/components/ui/Image.vue'

const props = defineProps({
  title: { type: String, required: true },
  items: { type: Array, required: true },
  images: {
    type: Object,
    default: () => ({
      decorRight: '/images/faq/faq-decor.png',
      arrow: '/images/faq/arrow.svg',
    }),
  },
})

const openState = ref({ 0: true })

function toggle(index) {
  openState.value = { ...openState.value, [index]: !openState.value[index] }
}

function isOpen(index) {
  return !!openState.value[index]
}
</script>

<template>
  <section id="faq" class="faq" aria-labelledby="faq-title">
    <Container wide>
      <div class="faq__inner">
        <Image
          class="faq__decor"
          :src="props.images.decorRight"
          :width="1988"
          :height="2284"
          alt=""
          aria-hidden="true"
        />

        <div class="faq__content">
          <h2 id="faq-title" class="section-title faq__title">{{ props.title }}</h2>

          <div class="faq__accordion">
            <article
              v-for="(item, index) in props.items"
              :key="item.question"
              class="faq__item"
              :class="{ 'faq__item--open': isOpen(index) }"
              @click="toggle(index)"
            >
              <button
                :id="`faq-question-${index}`"
                class="faq__toggler"
                type="button"
                :aria-expanded="isOpen(index)"
                :aria-controls="`faq-content-${index}`"
              >
                <span class="faq__question">{{ item.question }}</span>
                <Image
                  class="faq__icon"
                  :src="props.images.arrow"
                  :width="38"
                  :height="38"
                  alt=""
                  aria-hidden="true"
                />
              </button>

              <div
                :id="`faq-content-${index}`"
                class="faq__answer"
                role="region"
                :aria-labelledby="`faq-question-${index}`"
                :inert="!isOpen(index)"
              >
                <p class="faq__answer-text">
                  <template v-if="typeof item.answer === 'string'">{{ item.answer }}</template>
                  <template v-else>
                    <template v-for="(part, partIndex) in item.answer" :key="partIndex">
                      <a
                        v-if="part.href"
                        class="faq__answer-link"
                        :href="part.href"
                        v-anchor
                        @click.stop
                        :target="part.href === '#map' ? null : '_blank'"
                        :rel="part.href === '#map' ? null : 'noopener noreferrer'"
                      >{{ part.text }}</a>
                      <template v-else>{{ part.text }}</template>
                    </template>
                  </template>
                </p>
              </div>
            </article>
          </div>
        </div>
      </div>
    </Container>
  </section>
</template>

<style lang="scss">
.faq {
  isolation: isolate;
  overflow: hidden;
  background-color: $lavender;

  &__inner {
    position: relative;
    padding-block: 6.8rem 12rem;

    @media (max-width: $tablet) {
      padding-block: 5.2rem 8rem;
    }

    @media (max-width: $mobile) {
      padding-block: 4.8rem 6rem;
    }
  }

  &__inner::before {
    position: absolute;
    top: 0;
    inset-inline: 0;
    height: 0.1rem;
    background-color: $festival-blue-500;
    content: '';
  }

  &__decor {
    position: absolute;
    z-index: -1;
    top: 1.8rem;
    right: -81.2rem;
    width: 99.4rem;
    height: auto;
    max-width: none;
    pointer-events: none;

    @media (max-width: $tablet) {
      right: -51rem;
      width: 64rem;
    }

    @media (max-width: $mobile) {
      right: -34rem;
      width: 44rem;
    }
  }

  &__content {
    max-width: 99.6rem;
    margin-inline: auto;
  }

  &__title.section-title {
    font-size: 4rem;
    letter-spacing: 0.124rem;

    @media (max-width: $mobile) {
      font-size: clamp(2.4rem, 7vw, 3.6rem);
    }
  }

  &__accordion {
    margin-top: 4rem;
    padding: 0.4rem 4rem;
    border-radius: 20px;
    background-color: $white;

    @media (max-width: $tablet) {
      padding: 0.4rem 2.8rem;
    }

    @media (max-width: $mobile) {
      margin-top: 2.4rem;
      padding: 0.4rem 1.6rem;
      border-radius: 16px;
    }
  }

  &__item {
    padding: 2.4rem 0;
    cursor: pointer;

    @media (max-width: $mobile) {
      padding-block: 1.8rem;
    }
  }

  &__item:not(:last-child) {
    border-bottom: 0.1rem solid $festival-blue-300;
  }

  &__toggler {
    display: flex;
    width: 100%;
    min-height: 3.8rem;
    align-items: center;
    justify-content: space-between;
    padding: 0;
    border: 0;
    background-color: transparent;
    cursor: inherit;
    text-align: left;
  }

  &__toggler:focus-visible {
    outline: 0.2rem solid $blue-800;
    outline-offset: 0.4rem;
  }

  &__question {
    width: 75%;
    color: $blue-800;
    font-family: $finlandica-text;
    font-size: 2.4rem;
    font-style: normal;
    font-weight: 600;
    line-height: 1.05;
    letter-spacing: -0.026rem;

    @media (max-width: $tablet) {
      width: 85%;
      font-size: 2rem;
      line-height: 1.15;
    }

    @media (max-width: $mobile) {
      width: 82%;
      font-size: 1.6rem;
      font-weight: 700;
    }
  }

  &__icon {
    flex-shrink: 0;
    width: 3.8rem;
    height: 3.8rem;
    aspect-ratio: 1;
    transform: rotate(-180deg);
    transition: transform 300ms ease-in-out;

    @media (prefers-reduced-motion: reduce) {
      transition: none;
    }
  }

  &__item--open &__icon {
    transform: rotate(0deg);
  }

  &__answer {
    display: grid;
    grid-template-rows: 0fr;
    width: 82%;
    margin-top: 0;
    opacity: 0;
    color: $festival-blue-900;
    font-family: $finlandica-text;
    font-size: 1.6rem;
    font-style: normal;
    font-weight: 500;
    line-height: 1.3;
    transition-property: grid-template-rows, margin-top, opacity;
    transition-duration: 300ms;
    transition-timing-function: ease-in-out;

    @media (max-width: $tablet) {
      font-size: 1.5rem;
    }

    @media (max-width: $mobile) {
      font-size: 1.4rem;
    }

    @media (prefers-reduced-motion: reduce) {
      transition: none;
    }
  }

  &__item--open &__answer {
    grid-template-rows: 1fr;
    margin-top: 0.4rem;
    opacity: 1;

    @media (max-width: $mobile) {
      margin-top: 1.2rem;
    }
  }

  &__answer-text {
    min-height: 0;
    margin: 0;
    overflow: hidden;
  }

  &__answer-link {
    color: inherit;
    text-decoration: underline;
    text-underline-offset: 0.2rem;
  }
}
</style>
