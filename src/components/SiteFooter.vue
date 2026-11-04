<script setup lang="ts">
import BrandWordmark from './BrandWordmark.vue'
import LangSwitch from './LangSwitch.vue'
import { INSTAGRAM_URL, DIRECT_URL } from '../data/products'
import { useI18n } from '../i18n/useI18n'

const emit = defineEmits<{ (e: 'replay'): void }>()
const { m } = useI18n()
</script>

<template>
  <footer class="footer">
    <div class="shell">
      <div class="footer__mark">
        <BrandWordmark tagline />
      </div>

      <div class="footer__cols">
        <div class="footer__col">
          <p class="footer__label">{{ m.footer.city }}</p>
          <p class="footer__text">{{ m.footer.made }}</p>
        </div>
        <div class="footer__col">
          <p class="footer__label">Instagram</p>
          <a :href="INSTAGRAM_URL" target="_blank" rel="noopener" class="footer__link">@ishique.atelier</a>
          <a :href="DIRECT_URL" target="_blank" rel="noopener" class="footer__link">{{ m.nav.order }}</a>
        </div>
        <div class="footer__col">
          <p class="footer__label">{{ m.nav.language }}</p>
          <LangSwitch />
        </div>
      </div>

      <div class="footer__base">
        <span>{{ m.footer.rights }}</span>
        <span class="footer__base-actions">
          <button type="button" class="footer__mini" @click="emit('replay')">{{ m.footer.replay }}</button>
          <a href="#top" class="footer__mini">{{ m.footer.top }} ↑</a>
        </span>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  padding-block: clamp(72px, 10vw, 128px) calc(28px + env(safe-area-inset-bottom, 0px));
  border-top: 1px solid var(--parchment);
}

.footer__mark {
  display: grid;
  justify-items: center;
  font-size: clamp(64px, 15vw, 200px);
  padding-bottom: clamp(48px, 7vw, 88px);
}

.footer__cols {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 32px;
  padding-block: 32px;
  border-block: 1px solid var(--parchment);
}

.footer__col {
  display: grid;
  align-content: start;
  justify-items: start;
  gap: 10px;
}

.footer__label {
  font-size: 0.75rem;
  font-weight: 500;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--gold-text);
}

.footer__text {
  color: var(--ink-soft);
  max-width: 22rem;
}

.footer__link {
  font-family: var(--font-display);
  font-size: 1.35rem;
  text-decoration: none;
  background: linear-gradient(currentColor, currentColor) 0 100% / 0 1px no-repeat;
  transition: background-size 360ms var(--ease-out);
}

@media (hover: hover) and (pointer: fine) {
  .footer__link:hover {
    background-size: 100% 1px;
  }
  .footer__mini:hover {
    color: var(--ink);
  }
}

.footer__base {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 12px 24px;
  padding-top: 24px;
  font-size: 0.8125rem;
  color: var(--ink-soft);
}

.footer__base-actions {
  display: flex;
  gap: 24px;
}

.footer__mini {
  color: var(--ink-soft);
  text-decoration: none;
  font-size: 0.8125rem;
  transition: color 200ms ease;
}

@media (max-width: 720px) {
  .footer__cols {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
