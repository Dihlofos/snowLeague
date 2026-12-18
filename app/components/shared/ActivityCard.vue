<script setup>
const props = defineProps({
  title: { type: String, required: true },
  description: { type: String, required: true },
  hours: { type: String, required: true },
  registrationHref: { type: String, default: '' },
  registrationLabel: { type: String, required: true },
  accent: { type: Boolean, default: false },
  heading: { type: String, default: 'h3' },
})
</script>

<template>
  <li class="activity-card" :class="{ 'activity-card--accent': props.accent }">
    <p class="activity-card__hours">{{ props.hours }}</p>
    <component :is="props.heading" class="activity-card__title">{{ props.title }}</component>
    <p class="activity-card__description">{{ props.description }}</p>

    <div v-if="props.registrationHref" class="activity-card__action">
      <Button
        variant="registration"
        :class="{ 'button--registration-light': props.accent }"
        :to="props.registrationHref"
        target="_blank"
        rel="noopener noreferrer"
      >
        {{ props.registrationLabel }}
      </Button>
    </div>
  </li>
</template>

<style lang="scss">
.activity-card {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  min-height: 17.3rem;
  padding: 2rem;
  border-radius: 24px;
  background-color: $lavender;
  color: $blue-800;
  font-family: $finlandica-text;
  font-size: 1.8rem;
  font-style: normal;
  font-weight: 700;
  line-height: 1.1;

  @media (max-width: $mobile) {
    min-height: auto;
  }

  &--accent {
    min-height: 20.2rem;
    padding-block: 2.4rem;
    background-color: $festival-blue-500;
    color: $white;

    @media (max-width: $mobile) {
      min-height: auto;
    }
  }

  &__hours {
    margin: 0;
    color: $festival-blue-500;
  }

  &__title {
    margin: 0.8rem 0 0;
    color: $festival-blue-500;
    font-family: $tektur;
    font-size: 2.8rem;
    font-style: normal;
    font-weight: 700;
    line-height: 0.96;
    text-transform: uppercase;
  }

  &--accent &__hours {
    color: $lavender;
  }

  &--accent &__title {
    color: inherit;
  }

  &__description {
    margin: 1.2rem 0 0;
    font-size: 1.6rem;
    font-weight: 600;
    line-height: 1.2;
    white-space: pre-line;
  }

  &__action {
    margin-top: auto;
    padding-top: 1.9rem;
  }
}
</style>
