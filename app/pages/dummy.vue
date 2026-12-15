<script setup>
import { computed } from 'vue'
import { useLocaleData } from '~/composables/useLocale'

const localeData = useLocaleData()
const pageData = computed(() => localeData.value.pages.index)
const dummyData = computed(() => pageData.value.dummy)
</script>

<template>
  <main>
    <DummySection v-bind="dummyData" />
  </main>
</template>
