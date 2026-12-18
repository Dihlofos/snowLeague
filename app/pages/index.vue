<script setup>
import { computed } from 'vue'
import { useLocaleData } from '~/composables/useLocale'

const localeData = useLocaleData()
const dummyData = computed(() => localeData.value.pages.index.dummy)
const heroData = computed(() => localeData.value.pages.index.hero)
const aboutEventData = computed(() => localeData.value.pages.index.aboutEvent)
const mapData = computed(() => localeData.value.pages.index.map)
const zonesData = computed(() => localeData.value.pages.index.zones)
const activitiesData = computed(() => localeData.value.pages.index.activities)
const sceneData = computed(() => localeData.value.pages.index.scene)
const guestsData = computed(() => localeData.value.pages.index.guests)
const organizersData = computed(() => localeData.value.pages.index.organizers)
const partnersData = computed(() => localeData.value.pages.index.partners)
const faqData = computed(() => localeData.value.pages.index.faq)
</script>
<template>
  <main>
    <HeroSection v-bind="heroData" />
    <AboutSection v-bind="aboutEventData" />
    <MapSection v-bind="mapData" />
    <ZonesSection v-bind="zonesData" />
    <ActivitiesSection v-bind="activitiesData" />
    <SceneSection v-bind="sceneData" />
    <GuestsSection v-bind="guestsData" />
    <div class="festival-info">
      <LogoGridSection id="organizers" v-bind="organizersData" />
      <LogoGridSection id="partners" class="logo-grid-section--large-bottom-padding" v-bind="partnersData" />
      <FaqSection v-bind="faqData" />
    </div>
    <!-- <DummySection v-bind="dummyData" /> -->
  </main>
</template>
