<script setup lang="ts">
import { computed } from 'vue'
import { locales } from '../i18n/messages'
import { useI18n } from '../i18n/useI18n'

const { locale, setLocale, m } = useI18n()
const index = computed(() => locales.findIndex((l) => l.id === locale.value))
</script>

<template>
  <div class="lang" role="radiogroup" :aria-label="m.nav.language" :style="{ '--idx': index }">
    <span class="lang__pill" aria-hidden="true" />
    <button
      v-for="l in locales"
      :key="l.id"
      type="button"
      role="radio"
      class="lang__opt"
      :aria-checked="locale === l.id"
      :lang="l.id"
      @click="setLocale(l.id)"
    >
      {{ l.short }}
    </button>
  </div>
</template>

<style scoped>
.lang {
  position: relative;
  display: inline-grid;
  grid-auto-flow: column;
  grid-auto-columns: 40px;
  padding: 3px;
  border-radius: 999px;
  box-shadow: inset 0 0 0 1px var(--parchment);
}

.lang__pill {
  position: absolute;
  top: 3px;
  bottom: 3px;
  left: 3px;
  width: 40px;
  border-radius: 999px;
  background: var(--ink);
  transform: translateX(calc(var(--idx) * 100%));
  transition: transform 340ms var(--ease-out);
}

.lang__opt {
  position: relative;
  height: 32px;
  font-size: 0.6875rem;
  font-weight: 500;
  letter-spacing: 0.12em;
  color: var(--ink-soft);
  transition: color 240ms ease;
}

.lang__opt[aria-checked='true'] {
  color: var(--wax);
}

@media (hover: hover) and (pointer: fine) {
  .lang__opt[aria-checked='false']:hover {
    color: var(--ink);
  }
}
</style>
