<script setup lang="ts">
import { ref, onMounted } from 'vue'

defineProps({
  ui: { type: Object, required: true },
})
const STORAGE_KEY = 'cookie-modal-shown'

const isVisible = ref(false)

onMounted(() => {
  if (!localStorage.getItem(STORAGE_KEY)) {
    isVisible.value = true
  }
})

function accept() {
  isVisible.value = false
  localStorage.setItem(STORAGE_KEY, 'true')
}
</script>

<template>
  <div v-show="isVisible" class="cookie-modal">
    <Container wide>
      <div class="cookie-modal__panel">
        <p class="cookie-modal__text">
          {{ ui.cookieMessage.beforeLink }}
          <a
            class="cookie-modal__policy-link"
            :href="ui.cookieMessage.href"
            target="_blank"
            rel="noopener noreferrer"
          >{{ ui.cookieMessage.linkText }}</a>
          {{ ui.cookieMessage.afterLink }}
        </p>

        <button class="cookie-modal__close" @click="accept">
          {{ ui.cookieAccept }}
        </button>
      </div>
    </Container>
  </div>
</template>

<style lang="scss" scoped>
.cookie-modal {
  position: fixed;
  inset-inline: 0;
  bottom: 4.4rem;
  z-index: 1000;
  pointer-events: none;

  @media (max-width: $tablet) {
    bottom: 2rem;
  }

  &__panel {
    display: flex;
    align-items: flex-start;
    gap: 1.2rem;
    margin-inline-start: auto;
    max-width: 48.6rem;
    padding: 1.6rem 2rem;
    border-radius: 10px;
    background-color: $white;
    color: hsl(224.0625deg 17.8486% 27.3896%);
    box-shadow: 0 0.4rem 0.8rem rgba($black, 0.16);
    pointer-events: auto;

    @media (max-width: $mobile) {
      max-width: none;
    }
  }

  &__close {
    flex: none;
    display: flex;
    justify-content: center;
    align-items: center;
    height: 3.2rem;
    background: $festival-blue-500;
    font-family: $finlandica-text;
    font-size: 1.4rem;
    font-weight: 600;
    line-height: 1.1;
    color: $white;
    border-radius: 30px;
    padding: 0 1.6rem;
    border: none;
    cursor: pointer;
  }

  &__text {
    margin: 0;
    font-family: $finlandica-text;
    font-size: 1rem;
    font-style: normal;
    font-weight: 500;
    line-height: 1.27;
  }

  &__policy-link {
    color: inherit;
    text-decoration: underline;
  }
}
</style>
