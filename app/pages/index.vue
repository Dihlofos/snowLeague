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
const organizersData = computed(() => localeData.value.pages.index.organizers)
const faqData = computed(() => localeData.value.pages.index.faq)
</script>
<template>
  <main>
    <!-- <HeroSection v-bind="heroData" />
    <AboutSection v-bind="aboutEventData" />
    <MapSection v-bind="mapData" />
    <ZonesSection v-bind="zonesData" />
    <ActivitiesSection v-bind="activitiesData" />
    <OrganizersSection v-bind="organizersData" />
    <FaqSection v-bind="faqData" /> -->
    <DummySection v-bind="dummyData" />
  </main>
</template>
