<script setup lang="ts">
import { computed } from 'vue'
import { locales } from '../i18n/messages'
import { useI18n } from '../i18n/useI18n'

/**
 * Two identical rows of labels: a muted base row, and an inverted row clipped to
 * the pill. The clip slides with the pill, so the active label's colour is always
 * correct mid-transition instead of flipping before the pill arrives.
 */
const { locale, setLocale, m } = useI18n()
const index = computed(() => Math.max(0, locales.findIndex((l) => l.id === locale.value)))
const n = locales.length
const clip = computed(
  () => `inset(0 ${((n - 1 - index.value) / n) * 100}% 0 ${(index.value / n) * 100}% round 999px)`,
)
</script>

<template>
  <div class="lang" role="radiogroup" :aria-label="m.nav.language">
    <div class="lang__row">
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
    <div class="lang__row lang__row--active" :style="{ clipPath: clip }" aria-hidden="true">
      <span v-for="l in locales" :key="l.id" class="lang__opt">{{ l.short }}</span>
    </div>
  </div>
</template>

<style scoped>
.lang {
  position: relative;
  display: inline-block;
  padding: 3px;
  border-radius: 999px;
  box-shadow: inset 0 0 0 1px var(--parchment);
}

.lang__row {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: 40px;
}

.lang__row--active {
  position: absolute;
  inset: 3px;
  border-radius: 999px;
  background: var(--ink);
  pointer-events: none;
  transition: clip-path 340ms var(--ease-out);
}

.lang__opt {
  display: grid;
  place-items: center;
  height: 32px;
  font-size: var(--fs-xs);
  font-weight: 600;
  letter-spacing: var(--track-label);
  color: var(--ink-soft);
  transition: color 200ms ease;
}

.lang__row--active .lang__opt {
  color: var(--wax);
}

@media (hover: hover) and (pointer: fine) {
  .lang__opt[aria-checked='false']:hover {
    color: var(--ink);
  }
}

@media (prefers-reduced-motion: reduce) {
  .lang__row--active {
    transition: none;
  }
}
</style>
