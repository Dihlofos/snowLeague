<script setup>
import Image from '~/components/ui/Image.vue'

defineProps({
  footerData: { type: Object, required: true },
})
</script>

<template>
  <footer id="contact" class="footer" aria-label="Контакты и документы">
    <Container wide>
      <div class="footer__layout">
        <div class="footer__contacts">
          <div v-for="contact in footerData.contacts" :key="contact.email" class="footer__contact">
            <span class="footer__contact-label">{{ contact.label }}</span>
            <a class="footer__contact-email" :href="`mailto:${contact.email}`">{{ contact.email }}</a>
          </div>

          <div v-if="footerData.accreditation" class="footer__accreditation">
            <p class="footer__accreditation-intro">{{ footerData.accreditation.intro }}</p>
            <ul class="footer__accreditation-list">
              <li v-for="requirement in footerData.accreditation.requirements" :key="requirement">
                {{ requirement }}
              </li>
            </ul>
          </div>

          <nav class="footer__socials" aria-label="Социальные сети">
            <a
              v-for="social in footerData.socials"
              :key="social.label"
              class="footer__social-link"
              :href="social.href"
              :aria-label="social.label"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Image :src="social.icon" alt="" :width="32" :height="32" />
            </a>
          </nav>
        </div>

        <div class="footer__documents">
          <h2 class="footer__documents-title">Документы</h2>
          <ul class="footer__document-list">
            <li v-for="doc in footerData.docs" :key="doc.href" class="footer__document-item">
              <a class="footer__document-link" :href="doc.href" target="_blank" rel="noopener noreferrer">
                <span class="footer__document-icon" aria-hidden="true">
                  <Image src="/images/doc.svg" alt="" :width="18" :height="18" />
                </span>
                <span class="footer__document-label">{{ doc.label }}</span>
                <Image
                  class="footer__document-arrow"
                  src="/images/arrow-down.svg"
                  alt=""
                  :width="12"
                  :height="14"
                  aria-hidden="true"
                />
              </a>
            </li>
          </ul>
        </div>
      </div>
    </Container>
  </footer>
</template>

<style lang="scss">
.footer {
  padding-block: 12rem 8rem;
  background-color: $blue-800;

  @media (max-width: $tablet) {
    padding-block: 8rem;
  }

  @media (max-width: $mobile) {
    padding-block: 6rem;
  }

  &__layout {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 40.5%;
    gap: 4.4rem;

    @media (max-width: $tablet) {
      grid-template-columns: minmax(0, 1fr);
      gap: 5rem;
    }

    @media (max-width: $mobile) {
      gap: 4rem;
    }
  }

  &__contacts {
    display: grid;
    grid-template-columns: max-content minmax(0, 1fr);
    align-content: start;
    column-gap: 2.8rem;
    row-gap: 2.8rem;

    @media (max-width: $mobile) {
      grid-template-columns: minmax(0, 1fr);
    }
  }

  &__contact {
    display: flex;
    min-width: 0;
    flex-direction: column;
    gap: 1.4rem;
  }

  &__contact-label,
  &__documents-title {
    margin: 0;
    color: $blue-50;
    font-family: $golos-text;
    font-size: 1.4rem;
    font-weight: 500;
    line-height: 1.3rem;
  }

  &__contact-email {
    color: $white;
    font-family: $finlandica-text;
    font-size: 2.8rem;
    font-weight: 600;
    line-height: 3rem;
    text-decoration: none;
    overflow-wrap: anywhere;

    @media (max-width: $mobile) {
      font-size: 2.4rem;
    }
  }

  &__contact-email:hover {
    text-decoration: underline;
  }

  &__accreditation {
    grid-column: 1 / -1;
    max-width: 58.4rem;
    color: $blue-50;
    font-family: $finlandica-text;
    font-size: 1.6rem;
    font-weight: 600;
    line-height: 1.2;
  }

  &__accreditation-intro {
    margin: 0;
  }

  &__accreditation-list {
    margin: 0.8rem 0 0;
    padding-inline-start: 2.4rem;
  }

  &__socials {
    display: flex;
    grid-column: 1 / -1;
    flex-wrap: wrap;
    align-items: center;
    gap: 4.4rem;
    margin-top: 1.9rem;

    @media (max-width: $mobile) {
      margin-top: 0;
    }
  }

  &__social-link {
    display: inline-flex;
    width: 3.2rem;
    height: 3.2rem;
    flex-shrink: 0;
    border-radius: 16px;
  }

  &__social-link:hover {
    opacity: 0.8;
  }

  &__documents {
    @media (max-width: $tablet) {
      max-width: 65rem;
    }
  }

  &__document-list {
    margin: 1rem 0 0;
    padding: 0;
    list-style: none;
  }

  &__document-item:not(:last-child) {
    border-bottom: 0.1rem solid rgba($white, 0.16);
  }

  &__document-link {
    display: flex;
    align-items: center;
    gap: 1.4rem;
    padding: 1.2rem 0;
    color: $white;
    text-decoration: none;
  }

  &__document-link:hover &__document-label {
    text-decoration: underline;
  }

  &__contact-email:focus-visible,
  &__social-link:focus-visible,
  &__document-link:focus-visible {
    outline: 0.2rem solid $white;
    outline-offset: 0.2rem;
  }

  &__document-icon {
    display: inline-flex;
    width: 4rem;
    height: 4rem;
    flex: 0 0 4rem;
    align-items: center;
    justify-content: center;
    border-radius: 20px;
    background: rgba($white, 0.16);
  }

  &__document-label {
    flex: 1 1 auto;
    color: $white;
    font-family: $finlandica-text;
    font-size: 1.4rem;
    font-weight: 600;
    line-height: 1.2;
  }

  &__document-arrow {
    display: block;
    width: 1.2rem;
    height: 1.4rem;
    flex: 0 0 1.2rem;
  }
}
</style>
